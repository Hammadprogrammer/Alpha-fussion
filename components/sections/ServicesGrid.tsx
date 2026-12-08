"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Plus } from "lucide-react";
import { services, type Service } from "@/lib/data";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

function ServiceCard({ slug, title, short, duration, image, icon: Icon, highlights, index }: Service & { index: number }) {
  const [flipped, setFlipped] = useState(false);
  const href = `/services/${slug}`;
  const face = "col-start-1 row-start-1 flex flex-col overflow-hidden rounded-[1.25rem] backface-hidden";

  return (
    <div
      className="grid h-full perspective-[1400px]"
      onPointerEnter={(e) => e.pointerType === "mouse" && setFlipped(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setFlipped(false)}
    >
      <div className={`col-start-1 row-start-1 grid transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] transform-3d ${flipped ? "rotate-y-180" : ""}`}>
        <div className={`card ${face}`} inert={flipped}>
          <span className="relative block aspect-[1672/941] overflow-hidden bg-paper-2">
            <Image src={image} alt={title} fill sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
            <span className="absolute inset-0 bg-linear-to-t from-navy-950/70 via-transparent to-transparent" />
            <span className="absolute left-3 top-3 rounded-md bg-white/90 px-2 py-0.5 font-mono text-[0.65rem] font-semibold text-ink">{String(index + 1).padStart(2, "0")}</span>
            <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-lg bg-brand-500 text-white shadow-lg shadow-brand-500/30">
              <Icon className="size-4" />
            </span>
            <span className="absolute bottom-3 left-3 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-white">{duration}</span>
          </span>
          <div className="flex flex-1 flex-col p-5">
            <h3 className="text-lg font-bold text-ink">{title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{short}</p>
            <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
              <button type="button" onClick={() => setFlipped(true)} className="eyebrow !text-[0.65rem] text-muted hover:text-ink">
                Explore service
                <span className="grid size-6 place-items-center rounded-full border border-line"><Plus className="size-3" /></span>
              </button>
              <Link href={href} aria-label={`View ${title}`} className="text-muted hover:text-brand-600"><ArrowUpRight className="size-4" /></Link>
            </div>
          </div>
        </div>

        <div className={`bg-dark relative rotate-y-180 p-5 text-white ${face}`} inert={!flipped}>
          <Image src={image} alt="" fill sizes="320px" className="object-cover opacity-10" />
          <span className="pointer-events-none absolute -bottom-16 -left-10 size-48 rounded-full bg-brand-500/30 blur-3xl" />
          <div className="relative flex items-start justify-between gap-3">
            <p className="eyebrow !text-[0.65rem] text-brand-300">What&apos;s included</p>
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-500 text-white"><Icon className="size-4" /></span>
          </div>
          <h3 className="relative mt-3 text-lg font-bold">{title}</h3>
          <ul className="relative mt-3 flex-1 space-y-2 text-sm text-white/75">
            {highlights.map((h) => (
              <li key={h} className="flex gap-2.5"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-400" />{h}</li>
            ))}
          </ul>
          <div className="relative mt-5 flex items-center justify-between gap-3">
            <Link href={href} className="group/v inline-flex items-center gap-1.5 rounded-full bg-brand-500 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-600">
              View service <ArrowUpRight className="size-3.5 transition-transform group-hover/v:rotate-45" />
            </Link>
            <button type="button" onClick={() => setFlipped(false)} className="inline-flex items-center gap-1 text-xs text-white/60 hover:text-white">
              <ArrowLeft className="size-3.5" /> Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ServicesGrid({ exclude, limit, compact = false, cols = 4 }: { exclude?: string; limit?: number; compact?: boolean; cols?: 2 | 4 }) {
  let list = exclude ? services.filter((s) => s.slug !== exclude) : services;
  if (limit) list = list.slice(0, limit);

  if (compact)
    return (
      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.06}>
        {list.map(({ slug, title, short, icon: Icon }) => (
          <StaggerItem key={slug} className="h-full">
            <Link href={`/services/${slug}`} className="card group flex h-full flex-col p-5 transition-colors hover:border-brand-300">
              <span className="grid size-10 place-items-center rounded-full bg-paper-2 text-ink transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-navy-900 group-hover:text-white">
                <Icon className="size-4.5" />
              </span>
              <h3 className="mt-4 font-bold text-ink">{title}</h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{short}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                Learn more <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    );

  return (
    <Stagger className={`grid gap-5 sm:grid-cols-2 ${cols === 4 ? "lg:grid-cols-4" : ""}`}>
      {list.map((s) => (
        <StaggerItem key={s.slug} className="h-full">
          <ServiceCard {...s} index={services.indexOf(s)} />
        </StaggerItem>
      ))}
    </Stagger>
  );
}
