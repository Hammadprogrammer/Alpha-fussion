"use client";

import Image from "next/image";
import { useState } from "react";
import { allTechs, services, techIcons } from "@/lib/data";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

const tabs = [{ slug: "all", title: "All", techs: allTechs }, ...services];

export function TechTabs() {
  const [active, setActive] = useState("all");
  const current = tabs.find((t) => t.slug === active) ?? tabs[0];

  return (
    <div>
      <div role="tablist" aria-label="Filter tools by service" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {tabs.map(({ slug, title, techs }) => (
          <button
            key={slug}
            type="button"
            role="tab"
            aria-selected={active === slug}
            onClick={() => setActive(slug)}
            className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 ${
              active === slug ? "border-navy-900 bg-navy-900 text-white" : "border-line bg-white text-ink hover:border-brand-400"
            }`}
          >
            {title}
            <span className={`rounded-full px-1.5 text-[0.65rem] font-semibold ${active === slug ? "bg-brand-500 text-white" : "bg-paper-2 text-muted"}`}>{techs.length}</span>
          </button>
        ))}
      </div>

      <Stagger key={active} className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5" stagger={0.03}>
        {current.techs.map((n) => (
          <StaggerItem key={n}>
            <div className="card flex items-center gap-3 px-4 py-3 transition-colors hover:border-brand-300">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-paper-2">
                {techIcons[n] ? (
                  <Image src={techIcons[n]} alt="" width={18} height={18} className="size-[18px] object-contain" />
                ) : (
                  <span className="size-2 rounded-full bg-brand-500" />
                )}
              </span>
              <span className="truncate text-sm font-semibold text-ink">{n}</span>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}
