export default function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 pt-14 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pt-24">
      <div className="lg:col-span-7 lg:pr-10">
        <p className="rise text-[0.72rem] font-medium uppercase tracking-[0.22em] text-dusk">
          AI/ML Engineer · Thinker · Problem Solver
        </p>
        <h1 className="rise rise-2 mt-8 font-serif text-[clamp(3.2rem,9vw,7.5rem)] font-medium uppercase leading-[0.92] tracking-tight">
          A mind that questions.
        </h1>
        <p className="rise rise-3 mt-8 font-serif text-3xl italic text-dusk md:text-4xl">
          Curiosity is where everything begins.
        </p>
        <div className="rise rise-4 mt-10 max-w-md border-t border-sand pt-6">
          <p className="text-base leading-relaxed text-ink/80">
            I explore ideas, question assumptions and build technology by understanding the problems behind it.
          </p>
          <a
            href="#philosophy"
            className="mt-8 inline-block border border-ink px-7 py-3 text-[0.72rem] font-medium uppercase tracking-[0.2em] transition-colors hover:bg-ink hover:text-ivory"
          >
            Explore my world
          </a>
        </div>
      </div>

      {/* PORTRAIT PLACEHOLDER: replace this block with your photo.
          Put the file at /public/portrait.jpg, then use next/image here. */}
      <div className="rise rise-3 lg:col-span-5 lg:pt-10">
        <div className="relative mx-auto max-w-md">
          <div className="absolute -bottom-4 -right-4 h-full w-full border border-fog" aria-hidden="true" />
          <div className="relative flex aspect-[4/5] items-end bg-sand p-6">
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-ink/60">
              Portrait placeholder
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}