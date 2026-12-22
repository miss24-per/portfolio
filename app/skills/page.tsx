import PageHeader from "../../components/PageHeader";
import Footer from "../../components/Footer";

export const metadata = { title: "Skills | Sachi Gupta" };

// Add only skills you have actually used and can stand behind. Empty categories show a note.
const categories = [
  { name: "Programming languages", items: [] as string[] },
  { name: "Artificial intelligence", items: [] as string[] },
  { name: "Machine learning", items: [] as string[] },
  { name: "Deep learning", items: [] as string[] },
  { name: "Generative AI", items: [] as string[] },
  { name: "AI agents", items: [] as string[] },
  { name: "Frameworks and libraries", items: [] as string[] },
  { name: "Databases", items: [] as string[] },
  { name: "Cloud technologies", items: [] as string[] },
  { name: "Developer tools", items: [] as string[] },
];

export default function Skills() {
  return (
    <>
      <main>
        <PageHeader label="Technical skills" title="What I work with." intro="Only tools and technologies I have actually used." />
        <div className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
          {categories.map((c) => (
            <section key={c.name} className="grid gap-4 border-t border-sand py-8 md:grid-cols-12 md:gap-8">
              <h2 className="font-serif text-2xl md:col-span-4">{c.name}</h2>
              {c.items.length > 0 ? (
                <ul className="flex flex-wrap gap-2 md:col-span-8">
                  {c.items.map((s) => (
                    <li key={s} className="border border-fog px-3 py-1 text-sm">{s}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-ink/50 md:col-span-8">PLACEHOLDER: add your skills here, for example ["Skill one", "Skill two"]</p>
              )}
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}