import PageHeader from "../../components/PageHeader";
import Footer from "../../components/Footer";
import { projects } from "../../data/projects";

export const metadata = { title: "Projects | Sachi Gupta" };

export default function Projects() {
  return (
    <>
      <main>
        <PageHeader label="Projects" title="Things I have built." intro="Each project is a small story: the problem, the thinking and what I learned." />
        <div className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
          {projects.map((p) => (
            <a key={p.slug} href={`/projects/${p.slug}`} className="group grid gap-4 border-t border-sand py-10 md:grid-cols-12 md:gap-8">
              <h2 className="font-serif text-3xl transition-colors group-hover:text-dusk md:col-span-5 md:text-4xl">{p.title}</h2>
              <p className="max-w-xl text-lg leading-relaxed text-ink/80 md:col-span-5">{p.overview}</p>
              <span className="text-[0.72rem] font-medium uppercase tracking-[0.2em] md:col-span-2 md:text-right">Read case study</span>
            </a>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}