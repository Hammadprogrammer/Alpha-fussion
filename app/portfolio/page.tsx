import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolioCategories, projects } from "@/lib/portfolio";
import { processSteps } from "@/lib/data";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { PortfolioExplorer } from "@/components/portfolio/PortfolioExplorer";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Selected development, SEO and graphic design work by the Alpha Fusion team.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio · Selected work"
        title={<>Work that ships, <Highlight>and keeps working.</Highlight></>}
        description="A selection of projects across development, SEO and graphic design. Every piece here was scoped, built and launched by the Alpha Fusion team with the same standard: fast, secure, and genuinely useful."
        actions={
          <>
            <Button href="#work">Browse projects</Button>
            <Button href="/contact" variant="outline">Start yours</Button>
          </>
        }
        aside={
          <Stagger className="grid gap-3" stagger={0.08}>
            {portfolioCategories.map((c) => {
              const count = projects.filter((p) => p.category === c.key).length;
              return (
                <StaggerItem key={c.key}>
                  <div className={`flex items-center gap-4 p-5 ${count ? "card" : "card-dark"}`}>
                    <span className={`grid size-11 shrink-0 place-items-center rounded-full ${count ? "bg-navy-900 text-white" : "bg-brand-500 text-white"}`}><c.icon className="size-4.5" /></span>
                    <div className="min-w-0 flex-1">
                      <p className={`font-bold ${count ? "text-ink" : "text-white"}`}>{c.label}</p>
                      <p className={`truncate text-xs ${count ? "text-muted" : "text-white/55"}`}>{c.blurb}</p>
                    </div>
                    <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${count ? "bg-brand-50 text-brand-700" : "bg-white/10 text-white/80"}`}>{count ? `${count} projects` : "Coming soon"}</span>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        }
      />

      <Section id="work" className="pt-4">
        <SectionHeading
          index="01"
          eyebrow="The work"
          title={<>Selected <Highlight>projects.</Highlight></>}
          description="Filter by discipline. Development case studies are live; SEO and graphic design portfolios are being curated by their teams."
        />
        <div className="mt-10"><PortfolioExplorer /></div>
      </Section>

      <section className="bg-dark relative overflow-hidden text-white">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeading
            light
            index="02"
            eyebrow="Behind every project"
            title={<>Same process, <Highlight className="text-brand-300">every time.</Highlight></>}
            description="Each project above went through the same four stages, so results are repeatable, not lucky."
            aside={<Button href="/approach" variant="ghost">Our approach</Button>}
          />
          <div className="mt-10"><ProcessSteps steps={processSteps} light /></div>
        </div>
      </section>

      <Section>
        <Reveal className="card-soft flex flex-col gap-6 p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="eyebrow text-muted">Want to see more?</p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">Ask for samples relevant to <Highlight>your industry.</Highlight></h2>
            <p className="mt-2 max-w-lg text-sm text-muted">Some of our best work is under NDA. Tell us what you are building and we will share the closest matches privately.</p>
          </div>
          <Link href="/contact" className="group inline-flex items-center gap-3 rounded-full bg-navy-900 py-2.5 pl-5 pr-2.5 text-sm font-semibold text-white">
            Request samples
            <span className="grid size-7 place-items-center rounded-full bg-brand-500 transition-transform group-hover:rotate-45"><ArrowUpRight className="size-3.5" /></span>
          </Link>
        </Reveal>
      </Section>

      <CTABanner title={<>Have a project in mind? <Highlight>Let&apos;s make it the next one.</Highlight></>} cta="Start a project" />
    </>
  );
}
