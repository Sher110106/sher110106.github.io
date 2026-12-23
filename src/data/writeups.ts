export type WriteupSection =
  | { type: "text"; content: string }
  | { type: "heading"; content: string }
  | { type: "subheading"; content: string }
  | { type: "list"; items: string[] }
  | { type: "blockquote"; content: string }
  | { type: "callout"; content: string }
  | { type: "pipeline"; title: string; stages: { label: string; sublabel?: string }[] }
  | { type: "schema"; title: string; fields: { name: string; type: string; values: string; note?: string }[] }
  | { type: "table"; title: string; columns: { header: string; key: string }[]; rows: Record<string, string | number>[]; caption?: string }
  | { type: "trace"; title: string; lines: { text: string; status?: "pass" | "fail" | "neutral" | "highlight" }[] };

export interface WriteupContent {
  slug: string;
  sections: WriteupSection[];
}

export const writeups: Record<string, WriteupContent> = {
  "multi-agent-debugging": {
    slug: "multi-agent-debugging",
    sections: [
      {
        type: "heading",
        content: "Debugging websites by watching them fail",
      },
      {
        type: "text",
        content:
          "Bugzer is an independent build about a simple gap in web debugging: a bug report often arrives after the useful evidence has disappeared. The goal was to let an agent navigate a site like a user, preserve what happened in the browser, and turn that session into an engineering case file.",
      },
      {
        type: "subheading",
        content: "The thing that started it",
      },
      {
        type: "text",
        content:
          "A report that says \"the page is broken\" does not tell an engineer which action led to the failure, whether the browser logged an error, or what the network was doing at the time. Screenshots help, but a screenshot on its own cannot explain a slow request or a client-side exception. I wanted the observation to happen during the interaction, not as a reconstruction after the fact.",
      },
      {
        type: "subheading",
        content: "The awkward part",
      },
      {
        type: "text",
        content:
          "An agent that can click buttons is not automatically a debugging agent. It also needs a record of what it saw, a way to connect that record to the action that preceded it, and a report that an engineer can inspect. The language model is useful for turning those traces into hypotheses, but the trace itself has to remain available as the ground truth for the session.",
      },
      {
        type: "pipeline",
        title: "Bugzer Session Pipeline",
        stages: [
          { label: "Observe", sublabel: "page state" },
          { label: "Act", sublabel: "agent interaction" },
          { label: "Capture", sublabel: "browser telemetry" },
          { label: "Correlate", sublabel: "action + failure" },
          { label: "Diagnose", sublabel: "LLM-assisted review" },
          { label: "Report", sublabel: "case file" },
        ],
      },
      {
        type: "subheading",
        content: "The system shape",
      },
      {
        type: "text",
        content:
          "Bugzer combines a browser-automation layer with a small service surface. Agents navigate the application and generate testing sessions. During those sessions, the platform captures console logs, network requests, latency metrics, and screenshots. FastAPI coordinates the backend workflow, while the Next.js interface makes the resulting sessions and recommendations easier to inspect. Docker packages the services, and the deployment runs on Google Cloud Run with Steel.dev supporting the browser layer.",
      },
      {
        type: "trace",
        title: "A Useful Debugging Record",
        lines: [
          { text: "Session: agent navigates to the target flow", status: "neutral" },
          { text: "Action: submits the form", status: "highlight" },
          { text: "Console: browser error captured", status: "pass" },
          { text: "Network: request and latency recorded", status: "pass" },
          { text: "Screenshot: state at failure preserved", status: "pass" },
          { text: "Recommendation: generated from the collected trace", status: "neutral" },
        ],
      },
      {
        type: "subheading",
        content: "What held up",
      },
      {
        type: "text",
        content:
          "The most important choice was to treat telemetry as part of the product output rather than as hidden debugging infrastructure. A recommendation is more useful when an engineer can move from the explanation back to the console event, request, or screenshot that motivated it. That separation also keeps the model's diagnosis distinguishable from the evidence collected by the browser.",
      },
      {
        type: "text",
        content:
          "The multi-agent framing is useful because exploration and diagnosis are different jobs. One part of the system can focus on exercising the site, while another can examine the resulting record. Keeping those responsibilities explicit makes it easier to extend the workflow without making every agent responsible for every kind of reasoning.",
      },
      {
        type: "subheading",
        content: "What I would change",
      },
      {
        type: "text",
        content:
          "The next version should make replay and comparison first-class. A useful report should let an engineer rerun the same path, compare two sessions, and see which signals changed. I would also make uncertainty visible in the recommendation layer, so a plausible hypothesis does not read like a confirmed root cause.",
      },
      {
        type: "subheading",
        content: "Links",
      },
      {
        type: "list",
        items: [
          "Project: Bugzer, an independent multi-agent web QA platform.",
          "Stack: Python, FastAPI, Next.js, Docker, Google Cloud Run, and Steel.dev.",
          "Related: AI-Powered Website Exploration System.",
        ],
      },
    ],
  },
  "curriculum-gap-analyzer": {
    slug: "curriculum-gap-analyzer",
    sections: [
      {
        type: "heading",
        content: "Finding the missing concepts between two courses",
      },
      {
        type: "text",
        content:
          "A curriculum gap sounds administrative until you are the student moving between academic systems. Two courses may cover the same broad subject while using different names, ordering topics differently, or assuming different prerequisites. The Curriculum Gap Analyzer was built to turn that uncertainty into something a student or advisor could inspect.",
      },
      {
        type: "subheading",
        content: "The thing that started it",
      },
      {
        type: "text",
        content:
          "The inputs were ordinary academic documents: syllabi and curriculum PDFs that were not written for machine comparison. Some text was selectable, some needed OCR, and course descriptions often mixed topics, outcomes, readings, and logistics. Before comparing concepts, the system had to make those documents legible without pretending that their structure was already clean.",
      },
      {
        type: "subheading",
        content: "The awkward part",
      },
      {
        type: "text",
        content:
          "A keyword match is too brittle for this problem. Two syllabi can describe a similar idea with different vocabulary, while the same word can mean different levels of depth in different courses. Embeddings help find semantic relationships, but a useful result still needs an explanation of which source concepts were compared and why a gap was suggested.",
      },
      {
        type: "pipeline",
        title: "Curriculum Comparison Pipeline",
        stages: [
          { label: "Upload", sublabel: "course documents" },
          { label: "OCR", sublabel: "Tesseract.js" },
          { label: "Extract", sublabel: "concept candidates" },
          { label: "Embed", sublabel: "Azure OpenAI" },
          { label: "Compare", sublabel: "semantic overlap" },
          { label: "Explain", sublabel: "gap list" },
        ],
      },
      {
        type: "subheading",
        content: "The system shape",
      },
      {
        type: "text",
        content:
          "The tool uses a React interface and Tesseract.js OCR to parse curriculum documents, then uses Azure OpenAI embeddings to compare the concepts they contain. The output is a list of possible syllabus gaps rather than a single opaque similarity score. That distinction matters for lateral-entry students, who need to know what to learn next and where the recommendation came from.",
      },
      {
        type: "trace",
        title: "From Document to Gap",
        lines: [
          { text: "Source A: course topics extracted from a PDF", status: "neutral" },
          { text: "Source B: second curriculum parsed and normalized", status: "neutral" },
          { text: "Concepts: semantically related topics compared", status: "highlight" },
          { text: "Gap: candidate concept with weaker coverage", status: "pass" },
          { text: "Review: source context remains available to the reader", status: "pass" },
        ],
      },
      {
        type: "subheading",
        content: "What held up",
      },
      {
        type: "text",
        content:
          "The useful result was not automation for its own sake. It was reducing the first comparison from a manual document-by-document exercise to a reviewable shortlist. The project was reported as making that comparison about 10 times faster than manual review, while keeping the student or advisor in the loop for interpretation.",
      },
      {
        type: "text",
        content:
          "The split between OCR, semantic comparison, and explanation also made the limitations easier to see. An OCR mistake can affect the concepts downstream, and a semantic match can still be educationally misleading if course depth is ignored. Keeping those stages visible is more useful than presenting the final list as unquestionable truth.",
      },
      {
        type: "subheading",
        content: "What I would change",
      },
      {
        type: "text",
        content:
          "I would make document structure more explicit in the next version. Topics, prerequisites, learning outcomes, and assessment methods should not all be treated as the same kind of text. I would also add a correction workflow so an advisor can accept, reject, or rename a suggested concept and leave behind a better comparison for the next student.",
      },
      {
        type: "subheading",
        content: "Links",
      },
      {
        type: "list",
        items: [
          "Project: Curriculum Gap Analyzer, built during my student internship with Prof. Anish Chowdhury.",
          "Stack: React, Tesseract.js, Azure OpenAI, and embeddings.",
          "Audience: students transitioning between academic systems, especially lateral-entry students.",
        ],
      },
    ],
  },
  "autonomous-data-narrator": {
    slug: "autonomous-data-narrator",
    sections: [
      {
        type: "heading",
        content: "Teaching a spreadsheet to explain itself",
      },
      {
        type: "text",
        content:
          "A spreadsheet usually arrives before its story does. The columns are there, but the person opening the file still has to work out what the data contains, which comparisons are meaningful, and which question to ask first. The Streamlit Data Agent was a small attempt to make that first pass less intimidating while keeping the analysis visible.",
      },
      {
        type: "subheading",
        content: "The thing that started it",
      },
      {
        type: "text",
        content:
          "The starting point is often a CSV or Excel file with no accompanying narrative. A useful tool should profile the data, create visualizations, summarize the important patterns, and help the user decide what to inspect next. The order matters: a generated explanation should follow an analysis of the file, not replace it.",
      },
      {
        type: "subheading",
        content: "The awkward part",
      },
      {
        type: "text",
        content:
          "Natural-language output can sound convincing even when a column was parsed incorrectly or a chart hides an important caveat. That makes the interface responsible for more than producing prose. It has to expose enough of the underlying summaries and visualizations for a reader to check whether the explanation matches the data.",
      },
      {
        type: "pipeline",
        title: "Data Narration Flow",
        stages: [
          { label: "Load", sublabel: "CSV or Excel" },
          { label: "Profile", sublabel: "columns + types" },
          { label: "Analyze", sublabel: "statistics" },
          { label: "Visualize", sublabel: "interactive charts" },
          { label: "Summarize", sublabel: "plain language" },
          { label: "Explore", sublabel: "next questions" },
        ],
      },
      {
        type: "subheading",
        content: "The system shape",
      },
      {
        type: "text",
        content:
          "The agent is built with Python and Streamlit. It accepts spreadsheet data, performs data analysis, and presents interactive visualizations, statistical summaries, and natural-language insights in one place. The interface is deliberately close to the artifacts being analyzed: a chart or summary should be available beside the explanation that describes it.",
      },
      {
        type: "schema",
        title: "The First Pass Through a Dataset",
        fields: [
          { name: "source", type: "file", values: "CSV | Excel", note: "the user's existing data" },
          { name: "profile", type: "structure", values: "columns, types, missing values", note: "what the file contains" },
          { name: "analysis", type: "statistics", values: "summaries and comparisons", note: "what can be measured" },
          { name: "view", type: "visual", values: "interactive charts", note: "what can be inspected" },
          { name: "narrative", type: "language", values: "insights and follow-up questions", note: "what to explore next" },
        ],
      },
      {
        type: "subheading",
        content: "What held up",
      },
      {
        type: "text",
        content:
          "Putting profiling, statistics, charts, and language in the same workflow made the agent feel more like a guided analysis surface than a chatbot attached to a file. A user can start with a broad question, inspect the generated view, and use the result to choose a more specific question. That progression is the useful part of the automation.",
      },
      {
        type: "text",
        content:
          "The project also reinforced a practical rule for data agents: every sentence should have a nearby artifact. If the agent says a group is unusual, the reader should be able to find the comparison or chart that supports that observation.",
      },
      {
        type: "subheading",
        content: "What I would change",
      },
      {
        type: "text",
        content:
          "The next version should make assumptions and provenance easier to inspect. It should show how a column was typed, which rows were excluded, and which calculation produced each insight. I would also add stronger handling for messy headers and mixed-type columns, since those are common reasons a seemingly simple spreadsheet needs human judgment.",
      },
      {
        type: "subheading",
        content: "Links",
      },
      {
        type: "list",
        items: [
          "Project: Streamlit Data Agent, developed during my student internship with Prof. Anish Chowdhury.",
          "Stack: Python, Streamlit, data analysis, and machine learning.",
          "Output: visualizations, statistical summaries, and natural-language insights from CSV and Excel data.",
        ],
      },
    ],
  },
  "experimental-design-assistant": {
    slug: "experimental-design-assistant",
    sections: [
      {
        type: "heading",
        content: "A research plan is easier to inspect in stages",
      },
      {
        type: "text",
        content:
          "The Experimental Design Assistant is a goal-driven LLM agent for planning machine-learning research. It breaks a broad request into a five-step pipeline and keeps the intermediate decisions visible. The project treats planning as a sequence of inspectable choices rather than a single prompt that returns a polished experiment plan.",
      },
      {
        type: "subheading",
        content: "The thing that started it",
      },
      {
        type: "text",
        content:
          "A research idea is rarely ready to implement when it first appears. Someone has to identify the problem type, find a suitable dataset, choose candidate models, decide how to evaluate them, and turn those decisions into an experiment plan. If all of that happens inside one opaque response, it is hard to tell which assumption needs correcting.",
      },
      {
        type: "subheading",
        content: "The awkward part",
      },
      {
        type: "text",
        content:
          "The system needs to be helpful without making an unsupported plan look settled. A dataset suggestion can constrain the model choice, and the evaluation strategy can expose a weakness in the original problem framing. Isolating the stages gives each decision somewhere to be inspected and gives a failure a smaller surface area.",
      },
      {
        type: "pipeline",
        title: "Experimental Design Assistant",
        stages: [
          { label: "Problem", sublabel: "identify task type" },
          { label: "Dataset", sublabel: "search candidates" },
          { label: "Models", sublabel: "suggest approaches" },
          { label: "Evaluation", sublabel: "choose measures" },
          { label: "Experiment", sublabel: "assemble plan" },
        ],
      },
      {
        type: "subheading",
        content: "The system shape",
      },
      {
        type: "text",
        content:
          "The agent follows five explicit steps: problem type, dataset search, model suggestions, evaluation strategy, and experiment plan. Each stage produces an intermediate output that can be read before the next stage proceeds. That makes the workflow useful as a planning aid while preserving a place for a researcher to reject a dataset, revise a task definition, or question a proposed metric.",
      },
      {
        type: "trace",
        title: "Inspectable Planning Trace",
        lines: [
          { text: "Goal: research question supplied", status: "neutral" },
          { text: "Step 1: problem type identified", status: "highlight" },
          { text: "Step 2: dataset candidates returned", status: "neutral" },
          { text: "Step 3: model suggestions attached to the task", status: "neutral" },
          { text: "Step 4: evaluation strategy made explicit", status: "pass" },
          { text: "Step 5: experiment plan assembled for review", status: "pass" },
        ],
      },
      {
        type: "subheading",
        content: "What held up",
      },
      {
        type: "text",
        content:
          "The intermediate outputs are the main design decision. They make it possible to inspect a plan while it is forming instead of only after the final answer. They also support isolated failure: a weak dataset search can be corrected without treating the entire agent run as a mystery.",
      },
      {
        type: "text",
        content:
          "That structure connects the project to a broader interest in monitored multi-step agents. Planning systems need room for human judgment, especially when the cost of an attractive but poorly supported experiment is measured in weeks of work.",
      },
      {
        type: "subheading",
        content: "What I would change",
      },
      {
        type: "text",
        content:
          "The next version should attach evidence and uncertainty to each recommendation. Dataset candidates should show why they match the problem, model suggestions should state their assumptions, and evaluation choices should identify what they cannot measure. I would also add a way to edit an intermediate decision and regenerate only the downstream stages.",
      },
      {
        type: "subheading",
        content: "Status and links",
      },
      {
        type: "list",
        items: [
          "Project: Experimental Design Assistant, a goal-driven multi-step LLM agent for ML research planning.",
          "Status: project, not presented here as a publication or accepted paper.",
          "Focus: inspectable intermediate outputs, isolated failure, and agent monitoring.",
        ],
      },
    ],
  },
};
