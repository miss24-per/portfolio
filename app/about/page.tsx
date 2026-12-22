import PageHeader from "../../components/PageHeader";
import Footer from "../../components/Footer";

export const metadata = { title: "About | Sachi Gupta" };

// PLACEHOLDERS: write each section in your own words.
const sections = [
  { label: "My story", text: "PLACEHOLDER: write your personal story here." },
  { label: "Academic background", text: "PLACEHOLDER: your degree, institution and what you are studying." },
  { label: "Interests and mindset", text: "PLACEHOLDER: what you are curious about and how you think." },
  { label: "How I learn", text: "PLACEHOLDER: your approach to learning and problem-solving." },
  { label: "Where I am heading", text: "PLACEHOLDER: your professional aspirations." },
];

export default function About() {
  return (
    <>
      <main>
        <PageHeader label="About me" title="The person behind the questions." intro="A little about who I am, how I think and where I am going." />
        <div className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
          {sections.map((s) => (
            <section key={s.label} className="grid gap-4 border-t border-sand py-10 md:grid-cols-12 md:gap-8">
              <h2 className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-dusk md:col-span-4">{s.label}</h2>
              <p className="max-w-2xl text-lg leading-relaxed text-ink/80 md:col-span-8">{s.text}</p>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}