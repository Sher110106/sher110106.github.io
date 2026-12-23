import Link from "next/link";
import copy from "@/data/site.json";
import { builds, research, type Note } from "@/data/notes";
import { curl } from "@/lib/text";

function List({ notes }: { notes: Note[] }) {
  return (
    <ul className="notelist">
      {notes.map((n) => (
        <li key={n.slug}>
          <h3><Link href={`/writing/${n.slug}`}>{curl(n.title)}</Link></h3>
          <p>{curl(n.summary)}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Notes() {
  return (
    <main className="page">
      <header className="intro plain"><div><h1>{copy.notes.heading}</h1><p>{curl(copy.notes.intro)}</p></div></header>
      <section><h2>{copy.notes.research_heading}</h2><List notes={research} /></section>
      <section><h2>{copy.notes.builds_heading}</h2><List notes={builds} /></section>
    </main>
  );
}
