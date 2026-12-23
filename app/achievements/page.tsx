import PageHeader from "../../components/PageHeader";
import Footer from "../../components/Footer";

export const metadata = { title: "Achievements | Sachi Gupta" };

// PLACEHOLDERS: certifications, awards, competitions, publications, workshops. Only real ones.
const items = [
  { type: "Certification", title: "PLACEHOLDER: title", detail: "Issuer and year" },
  { type: "Competition", title: "PLACEHOLDER: title", detail: "Event and year" },
  { type: "Workshop", title: "PLACEHOLDER: title", detail: "Organiser and year" },
];

export default function Achievements() {
  return (
    <>
      <main>
        <PageHeader label="Achievements" title="Milestones along the way." />
        <div className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
          {items.map((a, i) => (
            <section key={i} className="grid gap-3 border-t border-sand py-8 md:grid-cols-12 md:gap-8">
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-dusk md:col-span-3">{a.type}</p>
              <div className="md:col-span-9">
                <h2 className="font-serif text-2xl">{a.title}</h2>
                <p className="mt-1 text-sm text-ink/70">{a.detail}</p>
              </div>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}