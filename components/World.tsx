const blocks = [
  { label: "The way I think", text: "Ideas, questions, perspectives and the way I approach problems.", href: "/about", cta: "Read more" },
  { label: "The things I build", text: "AI/ML projects, software applications, technical experiments and solutions.", href: "/projects", cta: "See projects" },
  { label: "The journey so far", text: "Academics, learning, internships and professional growth.", href: "/academics", cta: "See the journey" },
  { label: "What's next", text: "The technologies I want to explore and the possibilities ahead.", href: "/about", cta: "See what's next" },
];

export default function World() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
      <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-dusk">A little about my world</p>
      <h2 className="mt-6 max-w-2xl font-serif text-4xl leading-[1.05] tracking-tight md:text-6xl">
        Four ways to get to know me.
      </h2>

      <div className="mt-16 grid gap-x-12 gap-y-16 md:grid-cols-2">
        {blocks.map((b, i) => (
          <article key={b.label} className={i % 2 === 1 ? "md:mt-20" : ""}>
            {/* IMAGE PLACEHOLDER: replace with your own photo for this block */}
            <div className="flex aspect-[4/3] items-end bg-sand p-5">
              <span className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-ink/60">Image placeholder</span>
            </div>
            <p className="mt-6 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-dusk">{b.label}</p>
            <p className="mt-3 max-w-sm text-base leading-relaxed text-ink/80">{b.text}</p>
            <a
              href={b.href}
              className="mt-5 inline-block border-b border-ink pb-1 text-[0.72rem] font-medium uppercase tracking-[0.2em] transition-colors hover:border-dusk hover:text-dusk"
            >
              {b.cta}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}