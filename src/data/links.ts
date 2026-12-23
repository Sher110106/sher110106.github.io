// Fixed names, authors and links. The sentences live in site.json.
export const ME = "Sher Partap Singh";
export const EMAIL = "sher.singh.ug23@plaksha.edu.in";
export const profile = {
  cv: "/resume.pdf",
  github: "https://github.com/Sher110106",
  linkedin: "https://linkedin.com/in/sher-partap-singh-43070B26B",
};

type LinkKey = "paper" | "poster" | "project" | "code" | "chapter" | "site" | "note";
export interface Work {
  title?: string;
  authors?: string[];
  href?: string;
  figure: "timeline" | "pair" | "alpha" | "h1" | "restarts" | "router";
  links: [LinkKey, string][];
}

const PROJECT = "https://tmc-pi-ten.vercel.app/";

export const papers: Work[] = [
  {
    title: "FindingFrame: Auditable Longitudinal Memory from Radiology Reports",
    authors: [ME, "Saksham Bali", "Sunita Chauhan", "Anish Roychowdhury"],
    href: PROJECT,
    figure: "timeline",
    links: [
      ["project", PROJECT],
      ["paper", `${PROJECT}findingframe-genai4health-2026.pdf`],
      ["poster", "https://neurips.cc/virtual/2026/177245"],
      ["note", "/writing/finding-frame"],
    ],
  },
  {
    title: "Paired-Report Temporal Classification for Longitudinal Oncology Tracking",
    authors: [ME, "Anish Roychowdhury", "Sunita Chauhan"],
    href: "https://doi.org/10.1007/978-3-032-35078-7_16",
    figure: "pair",
    links: [["chapter", "https://doi.org/10.1007/978-3-032-35078-7_16"]],
  },
  {
    title: "SAC’s Entropy Coefficient as an Implicit Success Signal in Robotic Manipulation",
    authors: [ME],
    href: "https://openreview.net/forum?id=cylPMo1CeZ",
    figure: "alpha",
    links: [
      ["paper", "https://openreview.net/forum?id=cylPMo1CeZ"],
      ["code", "https://github.com/Sher110106/sac-alpha-success-signal"],
      ["note", "/writing/sac-entropy-coefficient"],
    ],
  },
];

export const studies: Work[] = [
  {
    figure: "h1",
    href: "https://sher110106.github.io/findingframe-h1/",
    links: [
      ["site", "https://sher110106.github.io/findingframe-h1/"],
      ["code", "https://github.com/Sher110106/findingframe-h1"],
      ["note", "/writing/h1-benchmark"],
    ],
  },
  {
    figure: "restarts",
    href: "https://github.com/Sher110106/rl-project",
    links: [
      ["code", "https://github.com/Sher110106/rl-project"],
      ["note", "/writing/sac-failure-regimes"],
    ],
  },
  {
    figure: "router",
    href: "/writing/adapt-rag",
    links: [
      ["code", "https://github.com/Sher110106/adv_nlp"],
      ["note", "/writing/adapt-rag"],
    ],
  },
];

export const software: { name: string; href?: string }[] = [
  { name: "Bugzer", href: "/writing/multi-agent-debugging" },
  { name: "Quad" },
  { name: "Migration Parachute", href: "/writing/migration-parachute" },
  { name: "Flagsmith flag cleanup", href: "/writing/flagsmith-flag-cleanup" },
  { name: "Namma Space", href: "/writing/namma-space" },
];
