import { notFound } from "next/navigation";
import PageHeader from "../../../components/PageHeader";
import Footer from "../../../components/Footer";
import { notes, getNote } from "../../../data/notes";

export function generateStaticParams() {
  return notes.map((n) => ({ slug: n.slug }));
}

export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const n = getNote(slug);
  if (!n) notFound();
  return (
    <>
      <main>
        <PageHeader label={`${n.tag} · ${n.date}`} title={n.title} />
        <article className="mx-auto max-w-3xl space-y-6 px-6 pb-24 text-lg leading-relaxed text-ink/85 lg:px-10">
          {n.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <a href="/notes" className="inline-block border-b border-ink pb-1 text-[0.72rem] font-medium uppercase tracking-[0.2em] hover:border-dusk hover:text-dusk">All notes</a>
        </article>
      </main>
      <Footer />
    </>
  );
}