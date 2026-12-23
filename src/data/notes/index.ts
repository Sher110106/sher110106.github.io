import type { Block } from "@/components/Blocks";
import findingFrame from "./finding-frame.json";
import h1 from "./h1-benchmark.json";
import sacEntropy from "./sac-entropy-coefficient.json";
import failedRuns from "./sac-failure-regimes.json";
import adaptRag from "./adapt-rag.json";
import migration from "./migration-parachute.json";
import flags from "./flagsmith-flag-cleanup.json";
import namma from "./namma-space.json";
import bugzer from "./multi-agent-debugging.json";
import planner from "./experimental-design-assistant.json";
import curriculum from "./curriculum-gap-analyzer.json";

export interface Note { slug: string; title: string; summary: string; date: string; body: Block[] }

export const research = [findingFrame, h1, sacEntropy, failedRuns, adaptRag] as Note[];
export const builds = [migration, flags, namma, bugzer, planner, curriculum] as Note[];
export const notes = [...research, ...builds];
