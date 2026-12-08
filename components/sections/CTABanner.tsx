import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Highlight } from "@/components/ui/SectionHeading";
import { site } from "@/lib/data";

type Props = {
  eyebrow?: string;
  title?: React.ReactNode;
  cta?: string;
  href?: string;
  secondary?: { label: string; href: string };
};

export function CTABanner({
  eyebrow = "Ready when you are",
  title = <>Let&apos;s turn your ideas into reality with <Highlight>Alpha Fusion.</Highlight></>,
  cta = "Get in touch",
  href = "/contact",
  secondary = { label: "Talk to our team", href: `mailto:${site.email}` },
}: Props) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Reveal scale>
        <div className="card-accent group relative flex flex-col gap-8 overflow-hidden px-6 py-10 transition-shadow duration-500 hover:shadow-2xl hover:shadow-brand-500/30 sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:justify-between lg:px-14">
          <div className="animate-float pointer-events-none absolute -right-20 -top-24 size-72 rounded-full border-[28px] border-white/10 transition-transform duration-700 group-hover:scale-110" />
          <div className="animate-float pointer-events-none absolute -bottom-32 right-24 size-72 rounded-full border-[20px] border-white/10 [animation-delay:-3s]" />
          <div className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-white/15 to-transparent transition-transform duration-1000 group-hover:translate-x-[400%]" />
          <div className="relative max-w-2xl">
            <p className="eyebrow text-white/60">{eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold leading-[1.05] sm:text-4xl lg:text-5xl">{title}</h2>
          </div>
          <div className="relative flex flex-wrap items-center gap-4">
            <Button href={href} variant="light">{cta}</Button>
            {secondary && (
              <Link href={secondary.href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/85 hover:text-white">
                {secondary.label} <ArrowUpRight className="size-4" />
              </Link>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
