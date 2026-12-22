"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Search } from "lucide-react";
import { blogCategories, posts } from "@/lib/data";
import { BlogCard } from "./BlogCard";

const PER_PAGE = 6;

export function BlogExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => (!category || p.category === category) && (!q || `${p.title} ${p.excerpt}`.toLowerCase().includes(q)));
  }, [query, category]);

  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, pages);
  const start = (current - 1) * PER_PAGE;

  const chip = (active: boolean) =>
    `shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 hover:-translate-y-0.5 ${active ? "border-navy-900 bg-navy-900 text-white" : "border-line bg-white text-ink hover:border-brand-400"}`;

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          <button onClick={() => { setCategory(null); setPage(1); }} className={chip(!category)}>All</button>
          {blogCategories.map(({ name }) => (
            <button key={name} onClick={() => { setCategory(category === name ? null : name); setPage(1); }} className={chip(category === name)}>
              {name}
            </button>
          ))}
        </div>
        <label className="flex w-full shrink-0 items-center gap-2 rounded-full border border-line bg-white px-4 py-2 transition-all focus-within:border-brand-400 focus-within:ring-4 focus-within:ring-brand-100 lg:w-64">
          <Search className="size-4 text-muted" />
          <input
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            placeholder="Search articles"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted/70"
          />
        </label>
      </div>

      <p className="mt-6 text-xs text-muted">{filtered.length} article{filtered.length === 1 ? "" : "s"}</p>

      <motion.div layout className="mt-4 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {/* Every post stays in the HTML so crawlers can reach those beyond page 1. */}
          {filtered.map((p, i) => {
            const onPage = i >= start && i < start + PER_PAGE;
            return (
              <motion.div key={p.slug} layout className={onPage ? undefined : "hidden"} initial={{ opacity: 0, y: 24 }} animate={onPage ? { opacity: 1, y: 0, transition: { delay: (i - start) * 0.05 } } : { opacity: 0, y: 24 }} exit={{ opacity: 0, scale: 0.95 }}>
                <BlogCard post={p} index={posts.indexOf(p)} />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
      {filtered.length === 0 && <p className="card mt-8 p-10 text-center text-muted">No articles found.</p>}

      {pages > 1 && (
        <div className="mt-12 flex justify-center gap-2">
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button key={n} onClick={() => setPage(n)} className={`grid size-10 place-items-center rounded-full text-sm font-semibold transition-all ${n === current ? "bg-navy-900 text-white" : "border border-line bg-white text-ink hover:border-brand-400"}`}>
              {n}
            </button>
          ))}
          <button onClick={() => setPage(Math.min(pages, current + 1))} className="grid size-10 place-items-center rounded-full border border-line bg-white text-ink hover:border-brand-400" aria-label="Next page">
            <ArrowRight className="size-4" />
          </button>
        </div>
      )}
    </div>
  );
}
