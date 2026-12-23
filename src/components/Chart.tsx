import figures from "@/data/figures.json";

// Charts for the notes. Every number comes from src/data/figures.json, which names its source.
type Row = { label: string; values: number[]; show?: string[]; tone?: number };
type Bars = { type: "bars"; max: number; min?: number; digits?: number; unit?: string; legend?: string[]; groups: { name?: string; rows: Row[] }[] };
type Dots = { type: "dots"; rows: { label: string; n: number; of: number }[] };
type Lines = {
  type: "lines"; x: number[]; xTicks: [number, string][]; yTicks: [number, string][]; yRange: [number, number];
  xLabel: string; yLabel: string; legend?: [string, string][]; refs?: [number, string][];
  series: { name: string; tone: "blue" | "red" | "grey" | "orange"; y: number[]; thin?: boolean }[];
};
type Points = {
  type: "points"; xRange: [number, number]; yRange: [number, number]; xTicks: [number, string][]; yTicks: [number, string][];
  xLabel: string; yLabel: string; points: { x: number; y: number; label: string; tone?: string; side?: "l" | "r" }[]; path?: boolean;
};
export type FigureSpec = (Bars | Dots | Lines | Points) & { title: string; source: string };

// One hue for single series; the three series colours pass a colour-blind check together.
const TONE: Record<string, string> = { blue: "#1d5fae", orange: "#d1711f", green: "#2b9c86", grey: "#b3b3b3", red: "#b4432f" };
const SERIES = ["blue", "orange", "green"];

function BarChart({ f }: { f: Bars }) {
  const min = f.min ?? 0;
  const pct = (v: number) => ((v - min) / (f.max - min)) * 100;
  const zero = pct(0);
  return (
    <div className="bars">
      {f.legend && <Legend items={f.legend.map((l, i) => [SERIES[i], l])} />}
      {f.groups.map((g, gi) => (
        <div key={g.name ?? gi} className="bar-group">
          {g.name && <p className="bar-name">{g.name}</p>}
          <table>
            <tbody>
              {g.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row">{r.label}</th>
                  <td>
                    {r.values.map((v, i) => (
                      <div key={i} className="bar">
                        <span className="track">
                          <i style={{ left: `${Math.min(pct(v), zero)}%`, width: `${Math.max(Math.abs(pct(v) - zero), 0.4)}%`, background: TONE[r.tone === 2 ? "grey" : SERIES[r.tone ?? i]] }} />
                        </span>
                        <b>{r.show?.[i] ?? `${v.toFixed(f.digits ?? 0)}${f.unit ?? ""}`}</b>
                      </div>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

function Legend({ items }: { items: string[][] }) {
  return <ul className="legend">{items.map(([tone, l]) => <li key={l}><i style={{ background: TONE[tone] }} />{l}</li>)}</ul>;
}

function DotChart({ f }: { f: Dots }) {
  return (
    <ul className="dots">
      {f.rows.map((r) => (
        <li key={r.label}>
          <span>{r.label}</span>
          <span className="dot-row" aria-hidden="true">{Array.from({ length: r.of }, (_, i) => <i key={i} className={i < r.n ? "on" : ""} />)}</span>
          <b>{r.n} of {r.of}</b>
        </li>
      ))}
    </ul>
  );
}

const W = 620, H = 330, L = 58, R = 14, T = 14, B = 46;

function Axes({ f, x, y }: { f: Lines | Points; x: (v: number) => number; y: (v: number) => number }) {
  return (
    <>
      {f.yTicks.map(([v, l]) => (
        <g key={l}><line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="#e8e8e8" /><text x={L - 8} y={y(v) + 5} textAnchor="end">{l}</text></g>
      ))}
      {f.xTicks.map(([v, l]) => <text key={l} x={x(v)} y={H - B + 20} textAnchor="middle">{l}</text>)}
      <text x={(L + W - R) / 2} y={H - 6} textAnchor="middle">{f.xLabel}</text>
    </>
  );
}

function LineChart({ f }: { f: Lines & { title: string } }) {
  const x0 = f.x[0], x1 = f.x[f.x.length - 1];
  const x = (v: number) => L + ((v - x0) / (x1 - x0)) * (W - L - R);
  const y = (v: number) => T + ((f.yRange[1] - v) / (f.yRange[1] - f.yRange[0])) * (H - T - B);
  return (
    <>
      {f.legend && <Legend items={f.legend} />}
      <p className="ylab">{f.yLabel}</p>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={f.title}>
        <Axes f={f} x={x} y={y} />
        {f.refs?.map(([v, l]) => (
          <g key={l}><line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="#8a8a8a" strokeDasharray="4 4" /><text x={W - R} y={y(v) - 5} textAnchor="end">{l}</text></g>
        ))}
        {f.series.map((s) => (
          <polyline key={s.name} fill="none" stroke={TONE[s.tone]} strokeWidth={s.thin ? 1.3 : 2.2} strokeOpacity={s.thin ? 0.6 : 1}
            points={s.y.map((v, i) => `${x(f.x[i]).toFixed(1)},${y(v).toFixed(1)}`).join(" ")}><title>{s.name}</title></polyline>
        ))}
      </svg>
    </>
  );
}

function PointChart({ f }: { f: Points & { title: string } }) {
  const x = (v: number) => L + ((v - f.xRange[0]) / (f.xRange[1] - f.xRange[0])) * (W - L - R);
  const y = (v: number) => T + ((f.yRange[1] - v) / (f.yRange[1] - f.yRange[0])) * (H - T - B);
  return (
    <>
      <p className="ylab">{f.yLabel}</p>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={f.title}>
        <Axes f={f} x={x} y={y} />
        {f.path && <polyline fill="none" stroke="#c9d6e8" strokeWidth={2} points={f.points.map((p) => `${x(p.x)},${y(p.y)}`).join(" ")} />}
        {f.points.map((p) => (
          <g key={p.label}>
            <circle cx={x(p.x)} cy={y(p.y)} r={6} fill={TONE[p.tone ?? "blue"]} stroke="#fff" strokeWidth={2} />
            {p.label && <text className="pl" x={x(p.x) + (p.side === "l" ? -11 : 11)} y={y(p.y) + 5} textAnchor={p.side === "l" ? "end" : "start"}>{p.label}</text>}
          </g>
        ))}
      </svg>
    </>
  );
}

export function Chart({ id }: { id: string }) {
  const f = (figures as unknown as Record<string, FigureSpec>)[id];
  if (!f) throw new Error(`No figure "${id}" in figures.json`);
  return (
    <div className="chart">
      <p className="chart-title">{f.title}</p>
      {f.type === "bars" && <BarChart f={f} />}
      {f.type === "dots" && <DotChart f={f} />}
      {f.type === "lines" && <LineChart f={f} />}
      {f.type === "points" && <PointChart f={f} />}
    </div>
  );
}
