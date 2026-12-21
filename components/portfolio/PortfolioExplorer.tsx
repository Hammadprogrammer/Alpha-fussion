"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Clock } from "lucide-react";
import { portfolioCategories, projects, type PortfolioCategory, type Project } from "@/lib/portfolio";

function ProjectCard({ p }: { p: Project }) {
  const Wrapper = p.link ? "a" : "div";
  const linkProps = p.link ? { href: p.link, target: "_blank", rel: "noreferrer" } : {};
  return (
    <Wrapper {...linkProps} className="card group flex h-full flex-col overflow-hidden p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-500/15">
      <div className={`relative aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-line/60 ${p.tone ?? "bg-paper-2"}`}>
        <Image src={p.image} alt={p.title} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full bg-navy-900 px-3 py-1 text-[0.7rem] font-semibold text-white">{p.year}</span>
        <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-white text-ink opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:rotate-45">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{p.client}</p>
        <h3 className="mt-1 text-lg font-bold text-ink">{p.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.summary}</p>
        {p.result && <p className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700">{p.result}</p>}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <span key={t} className="rounded-full border border-line px-2.5 py-1 text-[0.7rem] font-medium text-muted">{t}</span>
          ))}
        </div>
      </div>
    </Wrapper>
  );
}

function ComingSoon({ category }: { category: (typeof portfolioCategories)[number] }) {
  const Icon = category.icon;
  return (
    <div className="card-dark relative overflow-hidden p-8 sm:p-12">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-brand-500/30 blur-3xl" />
      <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <span className="grid size-12 place-items-center rounded-full bg-brand-500"><Icon className="size-5" /></span>
          <p className="eyebrow mt-6 text-white/50">{category.label} portfolio</p>
          <h3 className="mt-3 text-3xl font-bold">Case studies <span className="font-display text-brand-300">on their way.</span></h3>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/65">{category.blurb} Our {category.owner.toLowerCase()} is currently curating this section. In the meantime, ask us for samples and we will send relevant work directly.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="group inline-flex items-center gap-3 rounded-full bg-white py-2.5 pl-5 pr-2.5 text-sm font-semibold text-ink">
              Request samples
              <span className="grid size-7 place-items-center rounded-full bg-navy-900 text-white transition-transform group-hover:rotate-45"><ArrowUpRight className="size-3.5" /></span>
            </Link>
            <Link href={category.key === "seo" ? "/services/web-development" : "/services/graphic-design"} className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white">
              About this service <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-white/70">
          <Clock className="size-4 text-brand-300" /> Updating soon
        </div>
      </div>
    </div>
  );
}

export function PortfolioExplorer() {
  const [active, setActive] = useState<PortfolioCategory | "all">("all");
  const visible = active === "all" ? projects : projects.filter((p) => p.category === active);
  const emptyCategory = active !== "all" && visible.length === 0 ? portfolioCategories.find((c) => c.key === active) : null;

  const chip = (on: boolean) =>
    `inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${on ? "border-navy-900 bg-navy-900 text-white" : "border-line bg-white text-ink hover:border-brand-400"}`;

  return (
    <div>
      <div className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        <button onClick={() => setActive("all")} className={chip(active === "all")}>
          All work <span className={`rounded-full px-1.5 text-[0.65rem] ${active === "all" ? "bg-white/15" : "bg-paper-2"}`}>{projects.length}</span>
        </button>
        {portfolioCategories.map((c) => {
          const count = projects.filter((p) => p.category === c.key).length;
          return (
            <button key={c.key} onClick={() => setActive(c.key)} className={chip(active === c.key)}>
              <c.icon className="size-3.5" /> {c.label}
              <span className={`rounded-full px-1.5 text-[0.65rem] ${active === c.key ? "bg-white/15" : "bg-paper-2"}`}>{count || "soon"}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8">
        <AnimatePresence mode="wait">
          {emptyCategory ? (
            <motion.div key={emptyCategory.key} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}>
              <ComingSoon category={emptyCategory} />
            </motion.div>
          ) : (
            <motion.div key={active} layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((p, i) => (
                <motion.div key={p.slug} layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0, transition: { delay: i * 0.05 } }} exit={{ opacity: 0, scale: 0.95 }}>
                  <ProjectCard p={p} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
