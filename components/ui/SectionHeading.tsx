import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";

type Props = {
  eyebrow: string;
  index?: string;
  title: ReactNode;
  description?: string;
  align?: "center" | "left";
  light?: boolean;
  aside?: ReactNode;
  className?: string;
  size?: "md" | "lg";
};

export function Eyebrow({ children, index, light, className = "" }: { children: ReactNode; index?: string; light?: boolean; className?: string }) {
  return (
    <p className={`eyebrow ${light ? "text-white/60" : "text-muted"} ${className}`}>
      {index ? (
        <span className={`grid h-5 min-w-5 place-items-center rounded px-1 text-[0.6rem] font-bold tracking-normal ${light ? "bg-brand-500 text-white" : "bg-brand-500 text-white"}`}>{index}</span>
      ) : (
        <span className="size-1.5 rounded-full bg-brand-500" />
      )}
      {children}
    </p>
  );
}

export function SectionHeading({ eyebrow, index, title, description, align = "left", light, aside, className = "", size = "md" }: Props) {
  const center = align === "center";
  return (
    <Reveal className={`${center ? "mx-auto max-w-2xl text-center" : "flex flex-col gap-6 md:flex-row md:items-end md:justify-between"} ${className}`}>
      <div className={center ? "" : "max-w-2xl"}>
        <Eyebrow index={index} light={light} className={center ? "justify-center" : ""}>{eyebrow}</Eyebrow>
        <h2 className={`mt-4 font-bold leading-[1.05] tracking-tight ${size === "lg" ? "text-4xl sm:text-5xl lg:text-6xl" : "text-3xl sm:text-4xl lg:text-[2.75rem]"} ${light ? "text-white" : "text-ink"}`}>{title}</h2>
        {description && <p className={`mt-4 max-w-xl text-[0.95rem] leading-relaxed sm:text-base ${light ? "text-white/65" : "text-muted"}`}>{description}</p>}
      </div>
      {aside && !center && <div className="shrink-0">{aside}</div>}
    </Reveal>
  );
}

export function Highlight({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`font-display font-normal ${className}`}>{children}</span>;
}
