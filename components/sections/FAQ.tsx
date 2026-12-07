"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { faqs } from "@/lib/data";

export function FAQ({ items = faqs }: { items?: typeof faqs }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-white">
      {items.map((f, i) => {
        const active = open === i;
        return (
          <div key={f.q}>
            <button
              onClick={() => setOpen(active ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-ink sm:px-6 sm:py-5 sm:text-[0.95rem]"
              aria-expanded={active}
            >
              <span className="flex items-center gap-3">
                <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                {f.q}
              </span>
              <span className={`grid size-7 shrink-0 place-items-center rounded-full transition-colors ${active ? "bg-navy-900 text-white" : "bg-paper-2 text-ink"}`}>
                {active ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {active && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <p className="px-5 pb-5 pl-[3.4rem] text-sm leading-relaxed text-muted sm:px-6 sm:pl-[3.65rem]">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
