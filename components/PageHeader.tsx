export default function PageHeader({ label, title, intro }: { label: string; title: string; intro?: string }) {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-16 pt-16 lg:px-10 lg:pt-24">
      <p className="rise text-[0.72rem] font-medium uppercase tracking-[0.22em] text-dusk">{label}</p>
      <h1 className="rise rise-2 mt-6 max-w-4xl font-serif text-[clamp(2.6rem,7vw,5.5rem)] leading-[1] tracking-tight">
        {title}
      </h1>
      {intro && (
        <p className="rise rise-3 mt-8 max-w-xl border-t border-sand pt-6 text-lg leading-relaxed text-ink/80">{intro}</p>
      )}
    </div>
  );
}