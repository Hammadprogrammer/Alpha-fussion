import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";

type Props = {
  eyebrow: ReactNode;
  title: ReactNode;
  description: string;
  actions?: ReactNode;
  /** Right-hand visual: an image (photo or illustration) or any custom node (e.g. a dark info card). */
  image?: string;
  imageAlt?: string;
  illustration?: boolean;
  aspect?: string;
  imageClassName?: string;
  aside?: ReactNode;
  badge?: ReactNode;
  below?: ReactNode;
  large?: boolean;
};

export function PageHero({ eyebrow, title, description, actions, image, imageAlt = "", illustration, aspect, imageClassName, aside, badge, below, large }: Props) {
  const visual = aside ?? image;
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-24 -top-24 size-[520px] rounded-full bg-brand-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 top-1/2 size-[420px] rounded-full bg-cyan-glow/10 blur-3xl" />
      <div className="bg-grid-light pointer-events-none absolute inset-0 mask-[radial-gradient(ellipse_at_top,black,transparent_70%)]" />

      <div className={`relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:gap-14 lg:px-8 ${visual ? "lg:grid-cols-[1.15fr_1fr]" : ""} ${large ? "pb-10 pt-6 sm:pt-12 lg:pt-16" : "pb-10 pt-6 sm:pt-10 lg:pt-12"}`}>
        <div className={visual ? "" : "max-w-4xl"}>
          <Reveal direction="down" duration={0.5}>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className={`mt-5 font-bold leading-[1.02] tracking-tight text-ink ${large ? "text-[2.6rem] sm:text-6xl lg:text-[4.5rem]" : "text-[2.4rem] sm:text-5xl lg:text-[3.75rem]"}`}>
              {title}
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-[0.95rem] leading-relaxed text-muted sm:text-lg">{description}</p>
          </Reveal>
          {actions && (
            <Reveal delay={0.3} className="mt-8 flex flex-wrap items-center gap-3">
              {actions}
            </Reveal>
          )}
        </div>

        {visual && <Reveal direction="right" delay={0.2} scale className="relative mx-auto w-full max-w-xl lg:max-w-none">
          {aside ?? (
            image && (
              <div className={`group relative overflow-hidden rounded-[1.75rem] transition-shadow duration-500 hover:shadow-2xl hover:shadow-brand-500/15 ${illustration ? `bg-white ring-1 ring-line ${aspect ?? "aspect-[4/3]"}` : `${aspect ?? "aspect-[4/3]"}`}`}>
                <Image src={image} alt={imageAlt} fill priority sizes="(min-width: 1024px) 560px, 100vw" className={`transition-transform duration-700 group-hover:scale-[1.04] ${imageClassName ?? (illustration ? "object-contain p-4" : "object-cover")}`} />
                {!illustration && <div className="absolute inset-0 bg-linear-to-t from-navy-950/60 via-transparent to-transparent" />}
                {badge && <div className="absolute bottom-4 left-4 right-4">{badge}</div>}
              </div>
            )
          )}
        </Reveal>}
      </div>

      {below && <div className="relative mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">{below}</div>}
    </section>
  );
}

export function HeroBadge({ children, dark = true }: { children: ReactNode; dark?: boolean }) {
  return (
    <div className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold backdrop-blur-md ${dark ? "bg-navy-900/85 text-white" : "bg-white/90 text-ink"}`}>
      {children}
    </div>
  );
}
