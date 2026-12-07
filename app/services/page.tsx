import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { processSteps, services, whyUs } from "@/lib/data";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services · What we do"
        title={<>Everything you need to <Highlight>ship digital.</Highlight></>}
        description="From web and mobile apps to AI-powered solutions and cloud infrastructure, we provide end-to-end IT services to turn your ideas into scalable digital products."
        actions={
          <>
            <Button href="#offer">Browse services</Button>
            <Button href="/contact" variant="outline">Get a quote</Button>
          </>
        }
        aside={
          <div className="card-dark relative overflow-hidden p-7">
            <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-brand-500/30 blur-3xl" />
            <p className="eyebrow text-white/50">Service index</p>
            <ul className="mt-4 divide-y divide-white/10">
              {services.map((s, i) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="group flex items-center justify-between py-3 text-sm">
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs text-white/40">{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-semibold">{s.title}</span>
                    </span>
                    <ArrowUpRight className="size-4 text-white/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <Section id="offer">
        <SectionHeading
          index="01"
          eyebrow="What we offer"
          title={<>Eight disciplines. <Highlight>One accountable team.</Highlight></>}
          description="Innovative, reliable and scalable IT services to meet your business needs, delivered under one roof."
        />
        <div className="mt-10"><ServicesGrid /></div>
      </Section>

      <section className="bg-dark relative overflow-hidden text-white">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeading
            light
            index="02"
            eyebrow="Our process"
            title={<>How we <Highlight className="text-brand-300">work.</Highlight></>}
            description="A simple and transparent process to bring your ideas to life."
            aside={<Button href="/approach" variant="ghost">Full approach</Button>}
          />
          <div className="mt-10"><ProcessSteps steps={processSteps} light /></div>
        </div>
      </section>

      <Section className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <SectionHeading
            index="03"
            eyebrow="Why choose Alpha Fusion"
            title={<>Your trusted <Highlight>IT partner.</Highlight></>}
            description="We are committed to delivering high-quality solutions with innovation, professionalism and dedicated support."
          />
          <Reveal delay={0.1}><Button href="/contact" className="mt-8">Start your project</Button></Reveal>
        </div>
        <FeatureGrid items={whyUs.map((w, i) => ({ ...w, text: ["Clear milestones and committed deadlines.", "Industry best practices in every project.", "A responsive team before and after launch.", "Transparent quotes, no hidden fees."][i] }))} cols={2} />
      </Section>

      <CTABanner title={<>Ready to build something <Highlight>amazing?</Highlight></>} />
    </>
  );
}
