import { stats } from "@/lib/data";
import { Counter } from "@/components/motion/Counter";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

export function StatsBar({ dark = false, items = stats, className = "" }: { dark?: boolean; items?: typeof stats; className?: string }) {
  return (
    <Stagger className={`grid grid-cols-2 overflow-hidden rounded-2xl border sm:grid-cols-4 ${dark ? "border-white/10 bg-white/5" : "border-line bg-white"} ${className}`} stagger={0.08}>
      {items.map(({ value, suffix, label }, i) => (
        <StaggerItem
          key={label}
          className={`px-5 py-5 transition-colors sm:py-6 ${dark ? "border-white/10 hover:bg-white/5" : "border-line hover:bg-brand-50/60"} ${i % 2 ? "border-l" : ""} ${i >= 2 ? "border-t sm:border-t-0" : ""} ${i === 2 ? "sm:border-l" : ""}`}
        >
          <p className={`text-3xl font-bold tracking-tight sm:text-4xl ${dark ? "text-white" : "text-ink"}`}>
            <Counter value={value} suffix={suffix} />
          </p>
          <p className={`mt-1 text-xs font-medium uppercase tracking-[0.14em] ${dark ? "text-white/50" : "text-muted"}`}>{label}</p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
