import Image from "next/image";
import Link from "next/link";
import copy from "@/data/site.json";
import { EMAIL, ME, papers, profile, software, studies, type Work } from "@/data/links";
import { notes, research } from "@/data/notes";
import { Figure } from "@/components/Figure";
import { curl } from "@/lib/text";

function A({ href, children }: { href: string; children: React.ReactNode }) {
  return href.startsWith("/writing") ? <Link href={href}>{children}</Link> : <a href={href}>{children}</a>;
}

function Entry({ work, title, meta, text }: { work: Work; title: string; meta: React.ReactNode; text: string }) {
  return (
    <li className="work">
      <Figure kind={work.figure} />
      <div>
        <h3>{work.href ? <A href={work.href}>{title}</A> : title}</h3>
        <p className="meta">{meta}</p>
        <p>{curl(text)}</p>
        <p className="links">
          {work.links.map(([k, href]) => (
            <A key={k} href={href}>{copy.link_labels[k]}</A>
          ))}
        </p>
      </div>
    </li>
  );
}

export default function Home() {
  return (
    <main className="page">
      <header className="intro">
        <div>
          <h1>{ME}</h1>
          {copy.bio.map((p) => <p key={p}>{curl(p)}</p>)}
          <p className="links">
            <a href={`mailto:${EMAIL}`}>{copy.links.email}</a>
            <a href={profile.cv}>{copy.links.cv}</a>
            <a href={profile.github}>{copy.links.github}</a>
            <a href={profile.linkedin}>{copy.links.linkedin}</a>
          </p>
        </div>
        <Image src="/portrait.png" alt={ME} width={470} height={580} priority />
      </header>

      <aside className="looking" id="looking">
        <h2>{curl(copy.looking.title)}</h2>
        <p>{curl(copy.looking.text)}</p>
        <p className="mail"><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
      </aside>

      <section id="research">
        <h2>{copy.research.heading}</h2>
        <p className="lede">{curl(copy.research.intro)}</p>
        <ol className="works">
          {papers.map((w, i) => (
            <Entry
              key={w.title}
              work={w}
              title={w.title!}
              text={copy.papers[i].text}
              meta={<>{w.authors!.map((a, j) => <span key={a}>{j > 0 && ", "}{a === ME ? <b>{a}</b> : a}</span>)}<br /><i>{curl(copy.papers[i].venue)}</i></>}
            />
          ))}
        </ol>
      </section>

      <section id="studies">
        <h2>{copy.studies.heading}</h2>
        <p className="lede">{curl(copy.studies.intro)}</p>
        <ol className="works">
          {studies.map((w, i) => (
            <Entry key={w.figure} work={w} title={curl(copy.studies.items[i].title)} text={copy.studies.items[i].text} meta={curl(copy.studies.items[i].credit)} />
          ))}
        </ol>
      </section>

      <section id="notes">
        <h2>{copy.notes.heading}</h2>
        <ul className="rows">
          {research.map((n) => (
            <li key={n.slug}><Link href={`/writing/${n.slug}`}>{curl(n.title)}</Link><span>{curl(n.summary)}</span></li>
          ))}
        </ul>
        <p className="links"><Link href="/writing">All {notes.length} notes</Link></p>
      </section>

      <section id="software">
        <h2>{copy.software.heading}</h2>
        <ul className="rows">
          {software.map((s, i) => (
            <li key={s.name}>{s.href ? <A href={s.href}>{s.name}</A> : <b>{s.name}</b>}<span>{curl(copy.software.items[i].text)}</span></li>
          ))}
        </ul>
      </section>

      <section id="experience">
        <h2>{copy.experience.heading}</h2>
        <ul className="jobs">
          {copy.experience.items.map((e) => (
            <li key={e.when}><span className="when">{e.when}</span><div><b>{curl(e.role)}</b><br />{curl(e.text)}</div></li>
          ))}
        </ul>
        <p className="also">{curl(copy.experience.also)}</p>
      </section>
    </main>
  );
}
