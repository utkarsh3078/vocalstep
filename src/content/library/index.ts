import type { SampleMeta } from "@/content/samples";

/** Groups for the library page, in the order they are shown. */
export const libraryCategories = {
  study: "Study skills",
  growth: "Personal growth",
  everyday: "Everyday life",
  health: "Health and wellbeing",
  nature: "Nature and environment",
  science: "Science around us",
  education: "Education",
  space: "Space",
  ai: "Artificial intelligence",
  rag: "RAG and AI search",
} as const;

export type LibraryCategory = keyof typeof libraryCategories;

export interface LibraryMeta extends SampleMeta {
  category: LibraryCategory;
}

/**
 * The ready-made speeches signed-in users can practise, beyond the 3 public
 * samples. Written by hand (no AI request), about 5 minutes each.
 * To add one, write `<slug>.md` in this folder and add an entry here. A slug
 * must not match a public sample's: both are tracked as samples.
 */
export const librarySpeeches: readonly LibraryMeta[] = [
  {
    slug: "how-to-study-smarter",
    title: "How to Study Smarter, Not Longer",
    summary: "Why re-reading fools us, and how testing yourself and spacing your study make memories last.",
    category: "study",
    language: "en",
    minutes: 5,
  },
  {
    slug: "deep-focus-while-studying",
    title: "Finding Deep Focus While You Study",
    summary: "What constant switching costs you, and simple ways to protect your attention.",
    category: "study",
    language: "en",
    minutes: 5,
  },
  {
    slug: "technology-in-the-classroom",
    title: "How Technology Is Changing the Classroom",
    summary: "Learning without walls, at your own pace, and why teachers still matter most.",
    category: "education",
    language: "en",
    minutes: 5,
  },
  {
    slug: "ai-as-a-study-partner",
    title: "Using AI as a Study Partner, Not a Shortcut",
    summary: "How to ask AI to explain, quiz and review, so the learning stays yours.",
    category: "education",
    language: "en",
    minutes: 5,
  },
  {
    slug: "why-we-explore-space",
    title: "Why We Explore Space",
    summary: "Curiosity, everyday technology, a clearer view of Earth, and the dreams it inspires.",
    category: "space",
    language: "en",
    minutes: 5,
  },
  {
    slug: "life-on-the-space-station",
    title: "A Day on the International Space Station",
    summary: "Sixteen sunrises a day, floating meals, and how astronauts stay strong.",
    category: "space",
    language: "en",
    minutes: 5,
  },
  {
    slug: "how-ai-language-models-work",
    title: "How AI Language Models Work",
    summary: "Next-word prediction, training on huge amounts of text, and why AI still makes mistakes.",
    category: "ai",
    language: "en",
    minutes: 5,
  },
  {
    slug: "what-is-rag",
    title: "What Is RAG? An Open-Book Exam for AI",
    summary: "How retrieval-augmented generation lets AI answer from real, up-to-date documents.",
    category: "rag",
    language: "en",
    minutes: 5,
  },
  {
    slug: "building-a-rag-system",
    title: "Building a RAG System, Step by Step",
    summary: "From cleaning documents and chunking to embeddings, retrieval and testing.",
    category: "rag",
    language: "en",
    minutes: 5,
  },
  {
    slug: "embeddings-and-vector-search",
    title: "Embeddings and Vector Search, Simply Explained",
    summary: "How computers search by meaning, with text placed on a giant map.",
    category: "rag",
    language: "en",
    minutes: 5,
  },  {
    slug: "overcoming-the-fear-of-speaking",
    title: "Overcoming the Fear of Speaking",
    summary: "Why your heart races before you speak, and simple ways to calm it down.",
    category: "growth",
    language: "en",
    minutes: 5,
  },
  {
    slug: "learning-from-mistakes",
    title: "Why Mistakes Help You Learn",
    summary: "How being wrong makes memories stronger, and three questions to ask after any error.",
    category: "growth",
    language: "en",
    minutes: 5,
  },
  {
    slug: "simple-money-habits",
    title: "Simple Habits for Managing Your Money",
    summary: "Tracking spending, paying yourself first, and building a safety net.",
    category: "everyday",
    language: "en",
    minutes: 5,
  },
  {
    slug: "the-art-of-listening",
    title: "The Art of Really Listening",
    summary: "Why our minds wander in conversation, and how to make people feel heard.",
    category: "everyday",
    language: "en",
    minutes: 5,
  },
  {
    slug: "why-sleep-matters",
    title: "Why Sleep Matters More Than You Think",
    summary: "What your body and brain do at night, and small changes for better sleep.",
    category: "health",
    language: "en",
    minutes: 5,
  },
  {
    slug: "the-power-of-a-daily-walk",
    title: "The Simple Power of a Daily Walk",
    summary: "How walking helps your body and mind, and the truth about ten thousand steps.",
    category: "health",
    language: "en",
    minutes: 5,
  },
  {
    slug: "how-trees-help-our-cities",
    title: "How Trees Help Our Cities",
    summary: "Shade, cleaner air, fewer floods, and calmer people, all for free.",
    category: "nature",
    language: "en",
    minutes: 5,
  },
  {
    slug: "every-drop-counts",
    title: "Every Drop Counts: Saving Water at Home",
    summary: "How little fresh water the planet has, and easy ways to waste less of it.",
    category: "nature",
    language: "en",
    minutes: 5,
  },
  {
    slug: "why-the-sky-is-blue",
    title: "Why the Sky Is Blue",
    summary: "Sunlight, tiny air molecules, red sunsets, and the skies of other worlds.",
    category: "science",
    language: "en",
    minutes: 5,
  },
  {
    slug: "how-the-heart-works",
    title: "How Your Heart Works",
    summary: "Four chambers, one-way valves, a built-in spark, and how to look after it.",
    category: "science",
    language: "en",
    minutes: 5,
  },
];
