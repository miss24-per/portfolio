import PageHeader from "../../components/PageHeader";
import Footer from "../../components/Footer";
import { notes } from "../../data/notes";

export const metadata = { title: "Notes | Sachi Gupta" };

export default function Notes() {
  return (
    <>
      <main>
        <PageHeader label="Notes and thoughts" title="From my notebook." intro="Observations, experiments and lessons, written as I learn." />
        <div className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
          {notes.map((n) => (
            <a key={n.slug} href={`/notes/${n.slug}`} className="group grid gap-3 border-t border-sand py-9 md:grid-cols-12 md:gap-8">
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-dusk md:col-span-3">{n.tag} · {n.date}</p>
              <div className="md:col-span-9">
                <h2 className="font-serif text-3xl transition-colors group-hover:text-dusk">{n.title}</h2>
                <p className="mt-2 max-w-2xl text-lg text-ink/75">{n.excerpt}</p>
              </div>
            </a>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}