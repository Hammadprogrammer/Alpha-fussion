"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { approachSteps } from "@/lib/data";

export function StepExplorer({ steps = approachSteps }: { steps?: typeof approachSteps }) {
  const [active, setActive] = useState(0);
  const step = steps[active];
  const Icon = step.icon;

  return (
    <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="card-dark p-3">
        <div className="flex items-center justify-between px-3 pb-3 pt-2">
          <p className="eyebrow text-white/50">The process</p>
          <p className="font-mono text-xs text-white/50">{String(active + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}</p>
        </div>
        <ul className="space-y-1">
          {steps.map((s, i) => {
            const on = i === active;
            return (
              <li key={s.title}>
                <button
                  onClick={() => setActive(i)}
                  className={`flex w-full items-center gap-4 rounded-xl px-3 py-3 text-left transition-colors ${on ? "bg-white/10" : "hover:bg-white/5"}`}
                >
                  <span className={`grid size-8 shrink-0 place-items-center rounded-full font-mono text-xs ${on ? "bg-brand-500 text-white" : "border border-white/15 text-white/60"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block text-sm font-semibold ${on ? "text-white" : "text-white/80"}`}>{s.title}</span>
                    <span className="block truncate text-xs text-white/50">{s.text}</span>
                  </span>
                  <span className={`h-px w-6 transition-all ${on ? "bg-brand-400 w-8" : "bg-white/15"}`} />
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="relative min-h-[320px] overflow-hidden rounded-[1.25rem] bg-navy-950 p-7 text-white sm:p-9">
        <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-brand-500/30 blur-3xl" />
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
        <AnimatePresence mode="wait">
          <motion.div key={step.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }} className="relative">
            <div className="flex items-center justify-between">
              <span className="font-display text-5xl text-brand-300">{String(active + 1).padStart(2, "0")}</span>
              <span className="grid size-11 place-items-center rounded-full bg-white/10"><Icon className="size-5" /></span>
            </div>
            <h3 className="mt-4 text-3xl font-bold">{step.title}.</h3>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/70 sm:text-base">{step.detail}</p>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {step.deliverables.map((d) => (
                <p key={d} className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2 text-sm">
                  <Check className="size-3.5 text-brand-300" strokeWidth={3} /> {d}
                </p>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
