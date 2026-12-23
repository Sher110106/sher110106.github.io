import type { Metadata } from "next";
import copy from "@/data/site.json";

export const metadata: Metadata = {
  title: `${copy.notes.heading} | Sher Partap Singh`,
  description: copy.notes.intro,
};

export default function WritingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
