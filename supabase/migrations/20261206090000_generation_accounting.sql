-- Keep the existing quota history, including soft-deleted and failed speeches.
-- Only the generation service may create an attempt or write its outcome/usage.
drop policy "Users can create their own speeches" on public.speeches;
revoke insert, update on public.speeches from public, anon, authenticated;
grant update (title, content, word_count, version, deleted_at)
  on public.speeches to authenticated;

drop trigger speeches_enforce_limits on public.speeches;
drop function public.speeches_enforce_limits();

-- Each deployment gets its own credential. The app uses it together with the
-- caller's session, so it never needs a Supabase service-role key.
create table private.generation_credential (
  singleton boolean primary key default true check (singleton),
  secret uuid not null default gen_random_uuid()
);
revoke all on private.generation_credential from public, anon, authenticated;
insert into private.generation_credential default values;

create function private.lock_generation_quota(server_key uuid)
returns void
language plpgsql
set search_path = ''
as $$
begin
  if auth.uid() is null or not exists (
    select 1 from private.generation_credential where secret = server_key
  ) then
    raise insufficient_privilege using message = 'Generation authorization required';
  end if;

  -- Held only for this short database transaction, never during an AI call.
  perform pg_advisory_xact_lock(hashtextextended('vocalstep:generation-quota', 0));
end;
$$;
revoke all on function private.lock_generation_quota(uuid) from public, anon, authenticated;

create function public.reserve_speech_generation(
  server_key uuid, reservation_id uuid, speech_topic text, minutes integer,
  speech_language text, speech_difficulty text, writer_model text
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  owner_id uuid := auth.uid();
  counts record;
begin
  perform private.lock_generation_quota(server_key);
  -- A retry of the same server request keeps its original reservation.
  if exists (
    select 1 from public.speeches where id = reservation_id and user_id = owner_id
  ) then
    return reservation_id;
  end if;

  select * into counts from private.speech_counts(owner_id);
  if counts.free_used >= 2 then
    raise exception 'free_limit_reached' using hint = 'free_used';
  elsif counts.attempts_24h >= 6 then
    raise exception 'daily_limit_reached' using hint = 'daily_limit';
  elsif counts.global_24h >= 80 then
    raise exception 'global_limit_reached' using hint = 'busy';
  end if;

  insert into public.speeches (id, user_id, topic, target_minutes, language, difficulty, model)
    values (reservation_id, owner_id, speech_topic, minutes, speech_language, speech_difficulty, writer_model);
  return reservation_id;
end;
$$;

-- Omitting the finished text records a failure. Replaying either outcome
-- preserves the original usage and any subsequent user edits.
create function public.finish_speech_generation(
  server_key uuid, reservation_id uuid, input_tokens integer, output_tokens integer,
  finished_text text default null, spoken_words integer default 0
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  speech public.speeches%rowtype;
  outcome text := case when finished_text is null then 'failed' else 'ready' end;
begin
  perform private.lock_generation_quota(server_key);
  select * into speech from public.speeches
    where id = reservation_id and user_id = auth.uid() for update;
  if not found then return false; end if;
  if speech.status <> 'generating' then return speech.status = outcome; end if;

  -- An expired slot may already have been reused by another request.
  if outcome = 'ready' and speech.created_at <= clock_timestamp() - interval '15 minutes' then
    return false;
  end if;

  update public.speeches set status = outcome,
    content = coalesce(finished_text, content), word_count = spoken_words,
    tokens_in = input_tokens, tokens_out = output_tokens
    where id = reservation_id;
  return true;
end;
$$;

revoke all on function public.reserve_speech_generation(uuid, uuid, text, integer, text, text, text)
  from public, anon, authenticated;
revoke all on function public.finish_speech_generation(uuid, uuid, integer, integer, text, integer)
  from public, anon, authenticated;
grant execute on function public.reserve_speech_generation(uuid, uuid, text, integer, text, text, text),
  public.finish_speech_generation(uuid, uuid, integer, integer, text, integer)
  to authenticated;
