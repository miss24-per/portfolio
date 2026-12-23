import PageHeader from "../../components/PageHeader";
import Footer from "../../components/Footer";

export const metadata = { title: "Experience | Sachi Gupta" };

// PLACEHOLDERS: add only real internships, work and activities. Delete rows you do not need.
const items = [
  { period: "Period", role: "Role title", org: "Organisation", note: "PLACEHOLDER: responsibilities and what you worked on." },
  { period: "Period", role: "Role title", org: "Organisation", note: "PLACEHOLDER: responsibilities and what you worked on." },
];

export default function Experience() {
  return (
    <>
      <main>
        <PageHeader label="Experience" title="Learning by doing." intro="Internships, technical work and activities." />
        <div className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
          {items.map((e, i) => (
            <section key={i} className="grid gap-3 border-t border-sand py-10 md:grid-cols-12 md:gap-8">
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-dusk md:col-span-3">{e.period}</p>
              <div className="md:col-span-9">
                <h2 className="font-serif text-3xl">{e.role}</h2>
                <p className="mt-1 text-sm font-medium text-ink/70">{e.org}</p>
                <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink/80">{e.note}</p>
              </div>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}