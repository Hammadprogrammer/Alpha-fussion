import type { LucideIcon } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

type Step = { icon: LucideIcon; title: string; text: string };

export function ProcessSteps({ steps, light = false }: { steps: Step[]; light?: boolean }) {
  const cols = steps.length > 4 ? "md:grid-cols-3 xl:grid-cols-6" : "sm:grid-cols-2 lg:grid-cols-4";
  return (
    <Stagger className={`grid gap-4 ${cols}`} stagger={0.1}>
      {steps.map(({ icon: Icon, title, text }, i) => (
        <StaggerItem key={title} className="h-full">
          <div className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border p-5 transition-all duration-300 ${light ? "border-white/10 bg-white/5 hover:border-brand-400/40 hover:bg-white/10" : "card hover:border-brand-300"}`}>
            <span className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-brand-500 transition-transform duration-500 group-hover:scale-x-100" />
            <div className="flex items-center justify-between">
              <span className={`font-mono text-xs ${light ? "text-brand-300" : "text-brand-600"}`}>{String(i + 1).padStart(2, "0")}</span>
              <span className={`grid size-9 place-items-center rounded-full ${light ? "bg-brand-500 text-white" : "bg-paper-2 text-ink group-hover:bg-navy-900 group-hover:text-white"} transition-all duration-300 group-hover:rotate-12 group-hover:scale-110`}>
                <Icon className="size-4" />
              </span>
            </div>
            <h3 className={`mt-6 text-lg font-bold ${light ? "text-white" : "text-ink"}`}>{title}</h3>
            <p className={`mt-1.5 text-sm leading-relaxed ${light ? "text-white/60" : "text-muted"}`}>{text}</p>
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
