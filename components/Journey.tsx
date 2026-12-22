// PLACEHOLDERS: replace with your real education, internships and milestones.
// Only add things that are true. Add or remove entries as needed.
const entries = [
  { period: "Year to Year", title: "Education milestone", place: "Institution name", note: "Add a short description of this stage." },
  { period: "Year", title: "Technical learning milestone", place: "Course, platform or workshop", note: "Add what you learned and why it mattered." },
  { period: "Year", title: "Internship or experience", place: "Organisation name", note: "Add your role and what you worked on." },
  { period: "Year", title: "Achievement", place: "Event, award or certification", note: "Add a short description." },
];

export default function Journey() {
  return (
    <section id="journey" className="border-y border-sand bg-sand/40">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-dusk">My journey</p>
        <h2 className="mt-6 max-w-2xl font-serif text-4xl leading-[1.05] tracking-tight md:text-6xl">
          One question at a time.
        </h2>

        <ol className="mt-16 border-l border-fog">
          {entries.map((e) => (
            <li key={e.title} className="relative grid gap-2 py-8 pl-8 md:grid-cols-12 md:gap-8 md:pl-12">
              <span className="absolute -left-[5px] top-11 h-[9px] w-[9px] rounded-full bg-dusk" aria-hidden="true" />
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-dusk md:col-span-3 md:pt-2">{e.period}</p>
              <div className="md:col-span-9">
                <h3 className="font-serif text-2xl md:text-3xl">{e.title}</h3>
                <p className="mt-1 text-sm font-medium text-ink/70">{e.place}</p>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-ink/80">{e.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}