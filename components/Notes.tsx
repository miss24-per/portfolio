// PLACEHOLDERS: replace with your real notes later (these will come from the database in Phase 3).
const notes = [
  { date: "Date", tag: "Learning", title: "Note title one", excerpt: "A short opening line from a note about something you learned." },
  { date: "Date", tag: "AI/ML", title: "Note title two", excerpt: "A short opening line from a note about an idea or an experiment." },
  { date: "Date", tag: "Lessons", title: "Note title three", excerpt: "A short opening line from a note about a lesson from a project." },
];

export default function Notes() {
  return (
    <section id="notes" className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-dusk">Notes and thoughts</p>
          <h2 className="mt-6 max-w-xl font-serif text-4xl leading-[1.05] tracking-tight md:text-6xl">
            From my notebook.
          </h2>
        </div>
        <a href="/notes" className="border-b border-ink pb-1 text-[0.72rem] font-medium uppercase tracking-[0.2em] hover:border-dusk hover:text-dusk">
          All notes
        </a>
      </div>

      <div className="mt-14 grid gap-10 md:grid-cols-3">
        {notes.map((n) => (
          <article key={n.title} className="border-t border-ink pt-6">
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-dusk">{n.tag} · {n.date}</p>
            <h3 className="mt-4 font-serif text-2xl leading-snug">{n.title}</h3>
            <p className="mt-3 text-base leading-relaxed text-ink/75">{n.excerpt}</p>
            <a href="/notes" className="mt-5 inline-block text-[0.72rem] font-medium uppercase tracking-[0.2em] hover:text-dusk">Read note</a>
          </article>
        ))}
      </div>
    </section>
  );
}