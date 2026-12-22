export default function Philosophy() {
  return (
    <section id="philosophy" className="border-y border-sand bg-sand/40">
      <div className="mx-auto max-w-5xl px-6 py-28 lg:px-10 lg:py-40">
        <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-dusk">
          How I think
        </p>
        <blockquote className="mt-10 font-serif text-[clamp(2rem,5vw,4.2rem)] leading-[1.12] tracking-tight">
          I&apos;m more interested in understanding <em className="text-dusk">why</em> something works than simply knowing how to use it.
        </blockquote>
        <p className="mt-12 max-w-md border-t border-fog pt-6 text-base leading-relaxed text-ink/75">
          A thought that shapes how I approach engineering, learning and problem-solving.
        </p>
      </div>
    </section>
  );
}