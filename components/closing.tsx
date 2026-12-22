export default function Closing() {
  const links = [
    { label: "Resume", href: "/resume" },
    { label: "LinkedIn", href: "#" }, // TODO: put your LinkedIn profile link here
    { label: "GitHub", href: "https://github.com/miss24-per" },
    { label: "Contact", href: "/contact" },
  ];
  return (
    <>
      <section className="bg-ink text-ivory">
        <div className="mx-auto max-w-5xl px-6 py-28 lg:px-10 lg:py-40">
          <h2 className="font-serif text-[clamp(2.4rem,6vw,5.5rem)] leading-[1.05] tracking-tight">
            Still learning.<br />Always questioning.<br />
            <em className="text-fog">Constantly building.</em>
          </h2>
          <ul className="mt-16 flex flex-wrap gap-x-10 gap-y-4 border-t border-fog/40 pt-8">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="border-b border-ivory/60 pb-1 text-[0.72rem] font-medium uppercase tracking-[0.2em] transition-colors hover:border-fog hover:text-fog">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <footer className="bg-ink px-6 pb-10 text-center text-xs text-fog lg:px-10">
        © 2026 Sachi Gupta
      </footer>
    </>
  );
}