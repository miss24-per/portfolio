"use client";
import { useState } from "react";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Notes", href: "/notes" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 border-b border-sand bg-ivory/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <a href="/" className="font-serif text-2xl font-semibold tracking-tight">Sachi Gupta</a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-7">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-ink/80 transition-colors hover:text-dusk">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          className="text-[0.72rem] font-medium uppercase tracking-[0.18em] lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-sand bg-ivory lg:hidden">
          <ul className="mx-auto max-w-7xl px-6 py-3">
            {links.map((l) => (
              <li key={l.label} className="border-b border-sand/70 last:border-0">
                <a href={l.href} onClick={() => setOpen(false)} className="block py-3 font-serif text-xl">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}