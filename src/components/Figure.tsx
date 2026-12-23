import alpha from "@/data/alpha.json";
import type { Work } from "@/data/links";

// Small figures drawn from published numbers. alpha.json holds the entropy coefficient of the 12
// pick-and-place runs in the public sac-alpha-success-signal repository (median per 20k steps, log10).
const BLUE = "#1d4f91";
const RED = "#b4432f";
const GREY = "#b8b8b8";
const INK = "#565656";
const W = 200;
const H = 150;

function Bars({ rows, max, digits = 3 }: { rows: [string, number, boolean][]; max: number; digits?: number }) {
  const step = (H - 14) / rows.length;
  return (
    <>
      {rows.map(([label, v, on], i) => (
        <g key={label} transform={`translate(8 ${10 + i * step})`}>
          <text y={9} className="fl">{label}</text>
          <text x={W - 16} y={9} className="fv" textAnchor="end">{v.toFixed(digits)}</text>
          <rect y={14} width={((W - 16) * v) / max} height={Math.min(10, step - 20)} fill={on ? BLUE : GREY} />
        </g>
      ))}
    </>
  );
}

function Alpha() {
  const x = (s: number) => 26 + (s / 1000) * (W - 34);
  const y = (l: number) => 12 + ((1.2 - l) / 4.7) * (H - 34);
  return (
    <>
      {[1, 0, -1, -2, -3].map((t) => (
        <g key={t}>
          <line x1={26} x2={W - 8} y1={y(t)} y2={y(t)} stroke="#ececec" />
          <text x={22} y={y(t) + 3} className="fa" textAnchor="end">{t === 1 ? "10" : t === 0 ? "1" : `.${"0".repeat(-t - 1)}1`}</text>
        </g>
      ))}
      {[...alpha].sort((a, b) => Number(b.solved) - Number(a.solved)).map((r) => (
        <polyline
          key={r.seed}
          points={r.pts.map(([s, l]) => `${x(Math.min(s, 1000)).toFixed(1)},${y(l).toFixed(1)}`).join(" ")}
          fill="none"
          stroke={r.solved ? BLUE : RED}
          strokeOpacity={r.solved ? 0.55 : 1}
          strokeWidth={r.solved ? 1.1 : 1.7}
        />
      ))}
      <text x={26} y={H - 5} className="fa">0</text>
      <text x={W - 8} y={H - 5} className="fa" textAnchor="end">1M steps</text>
      <text x={W - 10} y={34} className="fk" fill={RED} textAnchor="end">failed</text>
      <text x={W - 10} y={y(-1) - 11} className="fk" fill={BLUE} textAnchor="end">solved</text>
    </>
  );
}

function Pair() {
  const page = (px: number, py: number, hi: number, k: string) => (
    <g key={k} transform={`translate(${px} ${py})`}>
      <rect width={52} height={66} fill="#fff" stroke="#8a8a8a" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={7} y={9 + i * 9} width={i === hi ? 38 : 38 - ((i * 7) % 15)} height={3.5} fill={i === hi ? BLUE : "#d6d6d6"} />
      ))}
    </g>
  );
  return (
    <>
      {page(18, 18, 2, "a")}
      {page(84, 18, 3, "b")}
      <path d="M44 88 V102 H110 V88" fill="none" stroke={BLUE} strokeWidth={1.6} />
      <path d="M77 102 V116" stroke={BLUE} strokeWidth={1.6} />
      <text x={77} y={132} className="fk" textAnchor="middle" fill={BLUE}>read together</text>
      <text x={150} y={48} className="fl">visit 1,</text>
      <text x={150} y={62} className="fl">visit 2</text>
    </>
  );
}

function Dots() {
  const rows: [string, number][] = [["own experience", 0], ["cleared", 4], ["another run’s", 9]];
  return (
    <>
      {rows.map(([label, n], r) => (
        <g key={label} transform={`translate(8 ${12 + r * 45})`}>
          <text y={9} className="fl">{label}</text>
          <text x={W - 16} y={9} className="fv" textAnchor="end">{n}/10</text>
          {Array.from({ length: 10 }, (_, i) => (
            <circle key={i} cx={7 + i * 18.8} cy={25} r={6.4} fill={i < n ? BLUE : "#fff"} stroke={i < n ? BLUE : GREY} strokeWidth={1.3} />
          ))}
        </g>
      ))}
    </>
  );
}

function Router() {
  return (
    <>
      <text x={8} y={20} className="fl">questions checked by</text>
      <rect x={8} y={28} width={(W - 16) * 0.768} height={14} fill={GREY} />
      <rect x={8 + (W - 16) * 0.768} y={28} width={(W - 16) * 0.232} height={14} fill={BLUE} />
      <text x={8} y={56} className="fa">sentence</text>
      <text x={W - 8} y={56} className="fa" textAnchor="end">claim, 23%</text>
      <text x={8} y={84} className="fl">answers flagged</text>
      <rect x={8} y={92} width={(W - 60) * (24.8 / 24.8)} height={10} fill={GREY} />
      <text x={W - 8} y={101} className="fv" textAnchor="end">24.8%</text>
      <rect x={8} y={110} width={(W - 60) * (19.4 / 24.8)} height={10} fill={BLUE} />
      <text x={W - 8} y={119} className="fv" textAnchor="end">19.4%</text>
    </>
  );
}

const ALT: Record<Work["figure"], string> = {
  rules: "The same output scored under four place-matching rules: 0.322, 0.487, 0.563 and 0.645.",
  pair: "Two consecutive reports read together.",
  alpha: "Entropy coefficient over one million steps for 12 pick-and-place runs. Nine solved runs stay in a middle band; three failed runs go to very low or very high values.",
  h1: "Scores on H1: hand-written rule 0.955, two language models 0.888 and 0.817.",
  restarts: "Restarts that solved the task: 0 of 10 with the run’s own experience, 4 of 10 with it cleared, 9 of 10 with another run’s.",
  router: "The router sends 23 percent of questions to the claim-level check. Flagged answers fall from 24.8 to 19.4 percent.",
};

export function Figure({ kind }: { kind: Work["figure"] }) {
  return (
    <svg className="fig" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ALT[kind]}>
      {kind === "rules" && (
        <Bars max={0.8} rows={[["exact words", 0.322, true], ["known names", 0.487, false], ["organ family", 0.563, false], ["most lenient", 0.645, true]]} />
      )}
      {kind === "h1" && <Bars max={1} rows={[["hand-written rule", 0.955, true], ["language model 1", 0.888, false], ["language model 2", 0.817, false]]} />}
      {kind === "alpha" && <Alpha />}
      {kind === "pair" && <Pair />}
      {kind === "restarts" && <Dots />}
      {kind === "router" && <Router />}
      <title>{ALT[kind]}</title>
      <g fill={INK} />
    </svg>
  );
}
