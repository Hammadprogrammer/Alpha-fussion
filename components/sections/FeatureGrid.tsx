import { Check, type LucideIcon } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

type Feature = { icon: LucideIcon; title: string; text?: string };

export function FeatureGrid({ items, cols = 4, light = false }: { items: Feature[]; cols?: 2 | 3 | 4; light?: boolean }) {
  const grid = cols === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : cols === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2";
  return (
    <Stagger className={`grid gap-4 ${grid}`} stagger={0.07}>
      {items.map(({ icon: Icon, title, text }) => (
        <StaggerItem key={title} className="h-full">
          <div className={`group h-full rounded-2xl border p-5 transition-all duration-300 ${light ? "border-white/10 bg-white/5 hover:bg-white/10" : "card hover:border-brand-300 hover:shadow-xl hover:shadow-brand-500/10"}`}>
            <span className={`grid size-10 place-items-center rounded-full transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 ${light ? "bg-white/10 text-brand-300" : "bg-paper-2 text-ink group-hover:bg-brand-500 group-hover:text-white"}`}>
              <Icon className="size-4.5" />
            </span>
            <h3 className={`mt-5 font-bold ${light ? "text-white" : "text-ink"}`}>{title}</h3>
            {text && <p className={`mt-1.5 text-sm leading-relaxed ${light ? "text-white/60" : "text-muted"}`}>{text}</p>}
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function CheckList({ items, cols = 1, boxed = false }: { items: string[]; cols?: 1 | 2; boxed?: boolean }) {
  return (
    <Stagger className={`grid gap-3 ${cols === 2 ? "sm:grid-cols-2" : ""}`} stagger={0.06}>
      {items.map((t) => (
        <StaggerItem key={t}>
          <p className={`group flex items-start gap-3 text-sm font-medium text-ink ${boxed ? "card px-4 py-3.5 transition-colors hover:border-brand-300" : ""}`}>
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-500 text-white transition-transform duration-300 group-hover:scale-125">
              <Check className="size-3" strokeWidth={3} />
            </span>
            {t}
          </p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function ValueCards({ items, light = false }: { items: Feature[]; light?: boolean }) {
  return (
    <Stagger className={`grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-0 ${light ? "divide-white/10" : "divide-line"} lg:divide-x`} stagger={0.08}>
      {items.map(({ icon: Icon, title, text }, i) => (
        <StaggerItem key={title} className={`group ${i > 0 ? "lg:pl-6" : ""} ${i < items.length - 1 ? "lg:pr-6" : ""}`}>
          <Icon className={`size-5 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-125 ${light ? "text-brand-300" : "text-brand-600"}`} />
          <h3 className={`mt-5 text-lg font-bold ${light ? "text-white" : "text-ink"}`}>{title}</h3>
          {text && <p className={`mt-2 text-sm leading-relaxed ${light ? "text-white/60" : "text-muted"}`}>{text}</p>}
        </StaggerItem>
      ))}
    </Stagger>
  );
}
