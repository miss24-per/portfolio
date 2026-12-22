// PLACEHOLDERS: replace each project with your real one. Do not leave invented claims here.
const projects = [
  {
    title: "Project title one",
    overview: "Add a short overview of the project here.",
    problem: "Add the problem you were trying to solve.",
    approach: "Add how you approached it.",
    tech: ["Technology one", "Technology two"],
    github: "#",
    demo: "#",
    slug: "/projects/project-one",
  },
  {
    title: "Project title two",
    overview: "Add a short overview of the project here.",
    problem: "Add the problem you were trying to solve.",
    approach: "Add how you approached it.",
    tech: ["Technology one", "Technology two"],
    github: "#",
    demo: "#",
    slug: "/projects/project-two",
  },
];

export default function FeaturedProjects() {
  return (
    <section id="projects" className="mx-auto max-w-7xl px-6 pb-24 lg:px-10 lg:pb-32">
      <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-dusk">Featured projects</p>
      <h2 className="mt-6 font-serif text-4xl leading-[1.05] tracking-tight md:text-6xl">Selected work.</h2>

      <div className="mt-16">
        {projects.map((p, i) => (
          <article key={p.title} className="grid items-center gap-10 border-t border-sand py-16 lg:grid-cols-12 lg:gap-14">
            {/* COVER IMAGE PLACEHOLDER */}
            <div className={`lg:col-span-7 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
              <div className="flex aspect-[16/10] items-end bg-sand p-5">
                <span className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-ink/60">Cover image placeholder</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <h3 className="font-serif text-3xl leading-tight md:text-4xl">{p.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-ink/80">{p.overview}</p>

              <dl className="mt-6 space-y-4 border-t border-sand pt-6 text-sm leading-relaxed">
                <div>
                  <dt className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-dusk">The problem</dt>
                  <dd className="mt-1 text-ink/80">{p.problem}</dd>
                </div>
                <div>
                  <dt className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-dusk">My approach</dt>
                  <dd className="mt-1 text-ink/80">{p.approach}</dd>
                </div>
              </dl>

              <ul className="mt-6 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <li key={t} className="border border-fog px-3 py-1 text-xs text-ink/80">{t}</li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-6 text-[0.72rem] font-medium uppercase tracking-[0.2em]">
                <a href={p.slug} className="border-b border-ink pb-1 hover:border-dusk hover:text-dusk">Read case study</a>
                <a href={p.github} className="border-b border-transparent pb-1 hover:border-dusk hover:text-dusk">GitHub</a>
                <a href={p.demo} className="border-b border-transparent pb-1 hover:border-dusk hover:text-dusk">Live demo</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}