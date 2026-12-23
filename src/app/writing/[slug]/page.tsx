import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import copy from "@/data/site.json";
import { essays } from "@/data/essays";
import { figureCaption, noteFigure, noteSlugs, olderSlugs } from "@/data/links";
import { writeups, type WriteupSection } from "@/data/writeups";
import { Figure } from "@/components/Figure";
import { curl } from "@/lib/text";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return [...noteSlugs, ...olderSlugs].map((slug) => ({ slug }));
}

function find(slug: string) {
  const i = (noteSlugs as readonly string[]).indexOf(slug);
  if (i >= 0) return { title: copy.notes.items[i].title, summary: copy.notes.items[i].summary, note: copy.notes.items[i] };
  const e = essays.find((x) => x.slug === slug);
  return e && { title: e.title, summary: e.summary, date: e.date };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const f = find((await params).slug);
  return f ? { title: `${f.title} | Sher Partap Singh`, description: f.summary } : {};
}

function section(s: WriteupSection, i: number) {
  switch (s.type) {
    case "heading":
      return null;
    case "subheading":
      return <h2 key={i}>{s.content}</h2>;
    case "text":
    case "blockquote":
    case "callout":
      return <p key={i}>{s.content}</p>;
    case "list":
      return <ul key={i}>{s.items.map((x) => <li key={x}>{x}</li>)}</ul>;
    case "pipeline":
      return <ol key={i} className="flow" aria-label={s.title}>{s.stages.map((x) => <li key={x.label}><b>{x.label}</b>{x.sublabel && <span>{x.sublabel}</span>}</li>)}</ol>;
    case "schema":
      return (
        <div key={i} className="tw"><table><thead><tr><th>Field</th><th>Values</th></tr></thead><tbody>
          {s.fields.map((f) => <tr key={f.name}><th scope="row">{f.name}</th><td>{f.values}</td></tr>)}
        </tbody></table></div>
      );
    case "table":
      return (
        <div key={i} className="tw"><table><thead><tr>{s.columns.map((c) => <th key={c.key}>{c.header}</th>)}</tr></thead><tbody>
          {s.rows.map((r, j) => <tr key={j}>{s.columns.map((c) => <td key={c.key}>{r[c.key]}</td>)}</tr>)}
        </tbody></table></div>
      );
    case "trace":
      return <ul key={i}>{s.lines.filter((l) => l.text).map((l) => <li key={l.text}>{l.text}</li>)}</ul>;
  }
}

export default async function Note({ params }: PageProps) {
  const { slug } = await params;
  const f = find(slug);
  if (!f) notFound();
  return (
    <main className="page note">
      <article>
        <h1>{curl(f.title)}</h1>
        <p className="sub">{curl(f.summary)}</p>
        {f.note ? (
          <>
            <figure><Figure kind={noteFigure[slug]} /><figcaption>{figureCaption[slug]}</figcaption></figure>
            {f.note.body.map((b, i) => ("h" in b && b.h ? <h2 key={i}>{curl(b.h)}</h2> : <p key={i}>{curl((b as { p: string }).p)}</p>))}
          </>
        ) : (
          <>
            <p className="meta">{f.date}</p>
            {writeups[slug].sections.map(section)}
          </>
        )}
      </article>
      <p className="back"><Link href="/writing">{copy.notes.heading}</Link></p>
    </main>
  );
}
