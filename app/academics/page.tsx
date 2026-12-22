import PageHeader from "../../components/PageHeader";
import Footer from "../../components/Footer";

export const metadata = { title: "Academics | Sachi Gupta" };

// PLACEHOLDERS: add your real education. Remove any row you do not need.
const items = [
  { label: "Degree", text: "PLACEHOLDER: degree and field of study" },
  { label: "Institution", text: "PLACEHOLDER: college or university name" },
  { label: "Timeline", text: "PLACEHOLDER: start year to expected or end year" },
  { label: "Coursework", text: "PLACEHOLDER: courses that shaped your thinking" },
  { label: "Academic projects and research", text: "PLACEHOLDER: only what you have actually done" },
  { label: "Workshops and learning milestones", text: "PLACEHOLDER: workshops, certifications, courses" },
];

export default function Academics() {
  return (
    <>
      <main>
        <PageHeader label="Academics" title="Where the questions were sharpened." intro="My education, coursework and learning milestones." />
        <dl className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
          {items.map((i) => (
            <div key={i.label} className="grid gap-3 border-t border-sand py-8 md:grid-cols-12 md:gap-8">
              <dt className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-dusk md:col-span-4">{i.label}</dt>
              <dd className="max-w-2xl text-lg leading-relaxed text-ink/80 md:col-span-8">{i.text}</dd>
            </div>
          ))}
        </dl>
      </main>
      <Footer />
    </>
  );
}