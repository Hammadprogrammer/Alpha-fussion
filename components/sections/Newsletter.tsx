"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export function NewsletterInline({ className = "", light = true }: { className?: string; light?: boolean }) {
  const [done, setDone] = useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
        e.currentTarget.reset();
      }}
      className={`flex overflow-hidden rounded-full p-1.5 ${light ? "border border-white/15 bg-white/5" : "border border-line bg-white"} ${className}`}
    >
      <input
        type="email"
        required
        placeholder="your@email.com"
        className={`min-w-0 flex-1 bg-transparent px-4 text-sm outline-none ${light ? "text-white placeholder:text-white/40" : "text-ink placeholder:text-muted"}`}
      />
      <button
        aria-label="Subscribe"
        className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-500 text-white transition-transform hover:scale-105"
      >
        {done ? <Check className="size-4" /> : <ArrowRight className="size-4" />}
      </button>
    </form>
  );
}

export function NewsletterCard() {
  return (
    <div className="card-dark relative overflow-hidden p-7">
      <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-brand-500/30 blur-3xl" />
      <p className="eyebrow text-white/50">Monthly notes</p>
      <h3 className="mt-3 text-2xl font-bold leading-tight">
        Useful Ideas, Once a Month. <span className="font-display text-brand-300">No Spam.</span>
      </h3>
      <p className="mt-2 text-sm text-white/60">Engineering, product and growth notes straight from the team. One email a month, unsubscribe in a click.</p>
      <NewsletterInline className="mt-5" />
    </div>
  );
}
