# VocalStep

## Speech generation setup

Apply the Supabase migrations, including `20261206090000_generation_accounting.sql`. In the project's SQL Editor, run:

```sql
select secret from private.generation_credential;
```

Set the result as the server environment variable `SPEECH_GENERATION_KEY` for that same project, alongside the AI provider settings in `.env.example`, then deploy the updated app. The migration disables generation from older app versions as soon as it takes effect. Existing speeches, practice and quota counts carry forward. A fresh database reset generates a new credential.

The database enforces two successful speeches per account, six reserved attempts per account in a rolling 24 hours, and 80 reserved attempts across the site in that window. An active generation holds a free slot for up to 15 minutes. A failed or expired generation releases the free slot and still counts as an attempt. Deleting a successful speech keeps its lifetime charge.
