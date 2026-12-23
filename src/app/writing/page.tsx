import Link from "next/link";
import copy from "@/data/site.json";
import { essays } from "@/data/essays";
import { noteSlugs, olderSlugs } from "@/data/links";
import { curl } from "@/lib/text";

export default function Notes() {
  return (
    <main className="page">
      <header className="intro plain"><div><h1>{copy.notes.heading}</h1><p>{curl(copy.notes.intro)}</p></div></header>
      <ul className="rows big">
        {copy.notes.items.map((n, i) => (
          <li key={n.title}><Link href={`/writing/${noteSlugs[i]}`}>{curl(n.title)}</Link><span>{curl(n.summary)}</span></li>
        ))}
      </ul>
      <section>
        <h2>{copy.older.heading}</h2>
        <p className="lede">{curl(copy.older.intro)}</p>
        <ul className="rows">
          {olderSlugs.map((slug) => {
            const e = essays.find((x) => x.slug === slug)!;
            return <li key={slug}><Link href={`/writing/${slug}`}>{e.title}</Link><span>{e.date}</span></li>;
          })}
        </ul>
      </section>
    </main>
  );
}
