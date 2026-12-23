import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import copy from "@/data/site.json";
import { notes } from "@/data/notes";
import { Blocks } from "@/components/Blocks";
import { curl } from "@/lib/text";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return notes.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const n = notes.find((x) => x.slug === slug);
  return n ? { title: `${n.title} | Sher Partap Singh`, description: n.summary } : {};
}

export default async function NotePage({ params }: PageProps) {
  const { slug } = await params;
  const n = notes.find((x) => x.slug === slug);
  if (!n) notFound();
  return (
    <main className="page note">
      <article>
        <h1>{curl(n.title)}</h1>
        <p className="sub">{curl(n.summary)}</p>
        <p className="meta">{n.date}</p>
        <Blocks body={n.body} />
      </article>
      <p className="back"><Link href="/writing">{copy.notes.heading}</Link></p>
    </main>
  );
}
