export interface Essay {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  summary: string;
  type: "project-essay" | "reflection" | "research-note";
  tags: string[];
}

export const essays: Essay[] = [
  {
    slug: "multi-agent-debugging",
    title: "Debugging websites by watching them fail",
    subtitle: "Turning autonomous browser sessions into engineering case files",
    date: "January 2025",
    summary:
      "What Bugzer captures while an agent navigates a website, and why useful debugging starts with preserving the evidence around a failure.",
    type: "project-essay",
    tags: ["Multi-Agent Systems", "Browser Automation", "Developer Tools"],
  },
  {
    slug: "curriculum-gap-analyzer",
    title: "Finding the missing concepts between two courses",
    subtitle: "Using imperfect academic documents to make transfer learning less opaque",
    date: "Summer 2025",
    summary:
      "How OCR and embeddings turned inconsistent curriculum documents into an explorable list of concepts that may need attention.",
    type: "project-essay",
    tags: ["AI for Education", "OCR", "Embeddings"],
  },
  {
    slug: "autonomous-data-narrator",
    title: "Teaching a spreadsheet to explain itself",
    subtitle: "From CSV and Excel files to charts, summaries, and useful questions",
    date: "Summer 2025",
    summary:
      "A build note on making the first pass through a dataset more accessible without hiding the analysis behind a single generated answer.",
    type: "project-essay",
    tags: ["Data Analysis", "Streamlit", "ML"],
  },
  {
    slug: "experimental-design-assistant",
    title: "A research plan is easier to inspect in stages",
    subtitle: "A goal-driven agent for planning machine-learning experiments",
    date: "2026",
    summary:
      "How a five-step LLM workflow makes research planning legible by keeping intermediate decisions visible and failures isolated.",
    type: "project-essay",
    tags: ["LLM Agents", "Research Tools", "Evaluation"],
  },
];
