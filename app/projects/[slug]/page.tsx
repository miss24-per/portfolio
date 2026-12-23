import { notFound } from "next/navigation";
import PageHeader from "../../../components/PageHeader";
import Footer from "../../../components/Footer";
import { projects, getProject } from "../../../data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  return { title: p ? `${p.title} | Sachi Gupta` : "Project" };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const sections = [
    { label: "The problem", text: p.problem },
    { label: "Why it was interesting", text: p.whyInteresting },
    { label: "My thought process", text: p.thoughtProcess },
    { label: "The solution", text: p.solution },
    { label: "Results", text: p.results },
    { label: "What I learned", text: p.learned },
    { label: "What I would improve", text: p.improve },
  ];

  return (
    <>
      <main>
        <PageHeader label="Case study" title={p.title} intro={p.overview} />
        <div className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
          <ul className="mb-12 flex flex-wrap gap-2">
            {p.tech.map((t) => (
              <li key={t} className="border border-fog px-3 py-1 text-sm">{t}</li>
            ))}
          </ul>
          {sections.map((s) => (
            <section key={s.label} className="grid gap-4 border-t border-sand py-10 md:grid-cols-12 md:gap-8">
              <h2 className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-dusk md:col-span-4">{s.label}</h2>
              <p className="max-w-2xl text-lg leading-relaxed text-ink/80 md:col-span-8">{s.text}</p>
            </section>
          ))}
          <div className="flex gap-8 border-t border-sand pt-10 text-[0.72rem] font-medium uppercase tracking-[0.2em]">
            <a href={p.github} className="border-b border-ink pb-1 hover:border-dusk hover:text-dusk">GitHub</a>
            <a href={p.demo} className="border-b border-ink pb-1 hover:border-dusk hover:text-dusk">Live demo</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}