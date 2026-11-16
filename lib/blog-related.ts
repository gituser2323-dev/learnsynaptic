import type { BlogPost } from "@/lib/blog-posts";

export interface RelatedProgram {
  href: string;
  name: string;
  blurb: string;
}

interface Rule extends RelatedProgram {
  /** Matched against the post's title, slug, category and keywords (lowercased). */
  terms: RegExp[];
}

// Order matters only as a tie-break: the program with the most matching terms wins.
const RULES: Rule[] = [
  {
    href: "/programs/genai-builder",
    name: "GenAI Builder → Freelancer Program",
    blurb: "3 months of LangChain, RAG and agentic AI projects, built in Pune live batches.",
    terms: [/\brag\b/, /genai/, /generative ai/, /agentic/, /langchain/, /\bllms?\b/],
  },
  {
    href: "/programs/full-stack-devops",
    name: "AI Full Stack + DevOps Program",
    blurb: "6 months of React, Node.js, Docker and AWS, with AI features in production-style apps.",
    terms: [/\bmern\b/, /devops/, /full[- ]stack/, /\breact\b/, /\bnode/],
  },
  {
    href: "/programs/data-science",
    name: "Data Science AI/ML Specialisation",
    blurb: "5 months of Python, machine learning, deep learning and NLP on real datasets.",
    terms: [/data[- ]science/, /machine learning/, /\bml\b/],
  },
  {
    href: "/programs/bootcamp",
    name: "AI Beginner Bootcamp",
    blurb: "8 weeks from zero coding experience to your first AI projects.",
    terms: [/beginner/, /how to start/, /from scratch/, /bootcamp/],
  },
];

const FALLBACK: RelatedProgram = {
  href: "/programs",
  name: "LearnSynaptic Programs",
  blurb: "Compare the bootcamp, GenAI, full-stack and data science tracks.",
};

/** Picks the program whose keywords best match the post's tags/category. */
export function relatedProgramFor(post: BlogPost): RelatedProgram {
  const haystack = [post.title, post.slug.replace(/-/g, " "), post.category, ...(post.keywords ?? [])]
    .join(" ")
    .toLowerCase();
  let best: Rule | undefined;
  let bestScore = 0;
  for (const rule of RULES) {
    const score = rule.terms.filter((t) => t.test(haystack)).length;
    if (score > bestScore) {
      best = rule;
      bestScore = score;
    }
  }
  return best ?? FALLBACK;
}
