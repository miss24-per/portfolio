"use client";
import { useState } from "react";
import { site } from "../data/site";

export default function ContactForm() {
  const [done, setDone] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `Name: ${f.get("name")}\nEmail: ${f.get("email")}\n\n${f.get("message")}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Message from your portfolio")}&body=${encodeURIComponent(body)}`;
    setDone(true);
  }

  const field = "mt-2 w-full border border-fog bg-transparent px-4 py-3 text-base focus:border-dusk";
  const label = "text-[0.72rem] font-medium uppercase tracking-[0.2em] text-dusk";

  return (
    <form onSubmit={onSubmit} className="grid max-w-xl gap-6">
      <div><label htmlFor="name" className={label}>Name</label><input id="name" name="name" required className={field} /></div>
      <div><label htmlFor="email" className={label}>Email</label><input id="email" name="email" type="email" required className={field} /></div>
      <div><label htmlFor="message" className={label}>Message</label><textarea id="message" name="message" required rows={6} className={field} /></div>
      <button type="submit" className="justify-self-start border border-ink px-7 py-3 text-[0.72rem] font-medium uppercase tracking-[0.2em] transition-colors hover:bg-ink hover:text-ivory">
        Send message
      </button>
      {done && <p role="status" className="text-sm text-ink/70">Your email app should open with the message ready to send.</p>}
    </form>
  );
}