import type { ReactNode } from "react";
import { Chart } from "@/components/Chart";
import { curl } from "@/lib/text";

export type Block = {
  h?: string; p?: string; list?: string[]; code?: string; fig?: string; caption?: string;
  table?: { head: string[]; rows: string[][]; caption?: string }; links?: string[][];
};

/** Inline [text](url) links and `code`, nothing else. */
export function inline(s: string): ReactNode[] {
  return s.split(/(\[[^\]]+\]\([^)\s]+\)|`[^`]+`)/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) return <a key={i} href={link[2]}>{curl(link[1])}</a>;
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) return <code key={i}>{part.slice(1, -1)}</code>;
    return curl(part);
  });
}

export function Blocks({ body }: { body: Block[] }) {
  return body.map((b, i) => {
    if (b.h) return <h2 key={i}>{curl(b.h)}</h2>;
    if (b.p) return <p key={i}>{inline(b.p)}</p>;
    if (b.list) return <ul key={i}>{b.list.map((x) => <li key={x}>{inline(x)}</li>)}</ul>;
    if (b.code) return <pre key={i} tabIndex={0}><code>{b.code}</code></pre>;
    if (b.fig) return <figure key={i}><Chart id={b.fig} />{b.caption && <figcaption>{inline(b.caption)}</figcaption>}</figure>;
    if (b.table)
      return (
        <figure key={i} className="tw">
          <table>
            <thead><tr>{b.table.head.map((h, j) => <th key={j} scope="col">{inline(h)}</th>)}</tr></thead>
            <tbody>{b.table.rows.map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k}>{inline(c)}</td>)}</tr>)}</tbody>
          </table>
          {b.table.caption && <figcaption>{inline(b.table.caption)}</figcaption>}
        </figure>
      );
    if (b.links) return <p key={i} className="links">{b.links.map(([l, u]) => <a key={u} href={u}>{l}</a>)}</p>;
    throw new Error(`Unknown block ${JSON.stringify(b).slice(0, 80)}`);
  });
}
