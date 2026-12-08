import Image from "next/image";
import { allTechs, techIcons } from "@/lib/data";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

export function TechPills({ names, light = false }: { names: string[]; light?: boolean }) {
  return (
    <Stagger className="flex flex-wrap gap-2.5" stagger={0.04}>
      {names.map((n) => (
        <StaggerItem key={n}>
          <span className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors ${light ? "border-white/15 bg-white/5 text-white hover:border-brand-400" : "border-line bg-white text-ink hover:border-brand-400"}`}>
            {techIcons[n] ? (
              <Image src={techIcons[n]} alt="" width={16} height={16} className="size-4 object-contain" />
            ) : (
              <span className="size-1.5 rounded-full bg-brand-500" />
            )}
            {n}
          </span>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function TechMarquee({ names = allTechs, reverse = false }: { names?: string[]; reverse?: boolean }) {
  const list = [...names, ...names];
  return (
    <div className="group relative overflow-hidden mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className={`animate-marquee flex w-max gap-3 group-hover:[animation-play-state:paused] ${reverse ? "[animation-direction:reverse]" : ""}`}>
        {list.map((n, i) => (
          <span key={`${n}-${i}`} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 text-sm font-medium text-ink">
            <Image src={techIcons[n]} alt="" width={18} height={18} className="size-[18px] object-contain" />
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}
