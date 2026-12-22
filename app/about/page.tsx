import type { Metadata } from "next";
import Image from "next/image";
import { Eye, Target } from "lucide-react";
import { allTechs, values } from "@/lib/data";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { CheckList, FeatureGrid } from "@/components/sections/FeatureGrid";
import { TechTabs } from "@/components/sections/TechTabs";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "About Us",
  alternates: { canonical: "/about" },
};

const highlights = ["End-to-end project ownership", "Transparent communication", "Agile & structured delivery", "Scalable, future-ready code"];

export default function AboutPage() {
  return (
    <>
      <PageHero
        large
        eyebrow="About Alpha Fusion"
        title={<>A full-service technology company, built on <Highlight>craft.</Highlight></>}
        description="Alpha Fusion helps startups, growing businesses and established enterprises succeed in the digital world. We combine strategy, design and engineering to deliver websites, mobile applications, backend systems, AI integrations, cloud infrastructure and creative media that are built to perform."
        actions={
          <>
            <Button href="/services">Our services</Button>
            <Button href="/contact" variant="outline">Talk to our team</Button>
          </>
        }
        image="/alphafusion/Gemini_Generated_Image_303708ad4ac74dac.jpeg"
        imageAlt="Alpha Fusion — You can trust us"
        aspect="aspect-[16/9]"
        imageClassName="object-cover"
      />

      <Section className="pt-4">
        <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <Reveal className="group relative min-h-[340px] overflow-hidden rounded-[1.75rem] lg:min-h-[460px]">
            <Image src="/images/team.jpg" alt="Team collaborating in the studio" fill sizes="(min-width:1024px) 760px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-linear-to-t from-navy-950/80 via-navy-950/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-white">
              <p className="eyebrow text-white/60">Our studio</p>
              <p className="mt-2 max-w-md text-lg font-semibold leading-snug">Developers, designers and strategists working as one team, from Pakistan to the world.</p>
            </div>
          </Reveal>
          <div className="grid gap-4">
            <Reveal delay={0.1} className="card-accent flex flex-col justify-between p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-500/20">
              <p className="eyebrow text-white/70">Your technology partner, not a vendor</p>
              <p className="mt-6 text-lg font-semibold leading-snug">We take full ownership of every project, from the first consultation to deployment and ongoing support, and measure our success by the results we deliver for you.</p>
            </Reveal>
            <Reveal delay={0.15} className="group relative min-h-[220px] overflow-hidden rounded-[1.75rem]">
              <Image src="/images/tech-desk.jpg" alt="Developer workspace" fill sizes="(min-width:1024px) 460px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </Reveal>
          </div>
        </div>
      </Section>

      <Section className="grid items-start gap-10 pt-0 lg:grid-cols-2 lg:gap-14">
        <SectionHeading
          index="01"
          eyebrow="Who we are"
          title={<>Complex requirements, <Highlight>clean products.</Highlight></>}
        />
        <Reveal direction="right">
          <div className="relative mb-6 aspect-[890/320] overflow-hidden rounded-2xl bg-white ring-1 ring-line">
            <Image src="/alphafusion/Gemini_Generated_Image_a6d8eef7795fcdba.jpeg" alt="Who we are: We build brands that feel intentional, from identity to execution" fill sizes="(min-width:1024px) 580px, 100vw" className="object-cover" />
          </div>
          <p className="text-[0.95rem] leading-relaxed text-muted sm:text-base">
            Alpha Fusion is a Pakistan-based IT solutions company serving clients across the globe. Our multidisciplinary team of developers, designers and strategists works as an extension of your business, translating complex requirements into clean, intuitive and high-performing digital products.
          </p>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-muted sm:text-base">
            We follow proven engineering standards, communicate openly at every stage and keep every decision anchored to your goals.
          </p>
          <div className="mt-6"><CheckList items={highlights} cols={2} /></div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="/approach">How we work</Button>
            <Button href="/portfolio" variant="outline">See our work</Button>
          </div>
        </Reveal>
      </Section>

      <Section className="pt-0">
        <div className="grid gap-4 lg:grid-cols-2">
          <Reveal className="card-dark relative overflow-hidden p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-500/20">
            <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full border-[14px] border-white/5" />
            <span className="grid size-10 place-items-center rounded-full bg-white/10"><Target className="size-4.5 text-brand-300" /></span>
            <p className="eyebrow mt-6 text-white/50">Our mission</p>
            <p className="mt-3 text-xl font-semibold leading-snug sm:text-2xl">To empower businesses of every size with reliable, secure and innovative digital solutions that streamline operations, strengthen their brand and accelerate sustainable growth.</p>
          </Reveal>
          <Reveal delay={0.1} className="card-accent relative overflow-hidden p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-500/20">
            <div className="pointer-events-none absolute -right-10 -bottom-10 size-40 rounded-full border-[14px] border-white/10" />
            <span className="grid size-10 place-items-center rounded-full bg-white/15"><Eye className="size-4.5" /></span>
            <p className="eyebrow mt-6 text-white/70">Our vision</p>
            <p className="mt-3 text-xl font-semibold leading-snug sm:text-2xl">To be a globally trusted technology partner, recognised for engineering excellence, transparent collaboration and solutions that create measurable, long-term value.</p>
          </Reveal>
        </div>
      </Section>

      <Section className="pt-0">
        <SectionHeading index="02" eyebrow="Our values" title={<>What we stand for, <Highlight>in every engagement.</Highlight></>} description="Strong values drive everything we do, from how we write code to how we communicate." />
        <div className="mt-10"><FeatureGrid items={values} /></div>
      </Section>

      <Section className="pt-0">
        <SectionHeading index="03" eyebrow="Our stack" title={<>{allTechs.length} tools. <Highlight>One standard.</Highlight></>} description="We select proven, industry-leading tools and frameworks for every project. Pick a service to see the skills behind it." />
        <div className="mt-10"><TechTabs /></div>
      </Section>

      <Section className="pt-0">
        <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
          <Reveal className="card-dark relative flex min-h-[320px] items-center justify-center overflow-hidden p-8">
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
            <div className="relative grid place-items-center">
              {[280, 200, 120].map((s) => (
                <span key={s} className="absolute rounded-full border border-dashed border-brand-400/30" style={{ width: s, height: s }} />
              ))}
              <span className="animate-pulse-ring absolute size-16 rounded-full bg-brand-500/40" />
              <span className="relative grid size-16 place-items-center rounded-full bg-brand-500 text-xs font-bold">PK</span>
              {[["UK", "-120px", "-80px"], ["EU", "110px", "-60px"], ["UAE", "90px", "90px"], ["US", "-110px", "80px"]].map(([l, x, y]) => (
                <span key={l} className="absolute rounded-full border border-white/15 bg-navy-900 px-2 py-0.5 text-[0.65rem] font-semibold text-white/80" style={{ transform: `translate(${x}, ${y})` }}>{l}</span>
              ))}
            </div>
          </Reveal>
          <Reveal direction="right" className="card p-7 sm:p-9 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-500/20">
            <p className="eyebrow text-muted">Office</p>
            <h2 className="mt-3 text-3xl font-bold text-ink">Local roots, <Highlight>global reach.</Highlight></h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">We work with clients worldwide and adapt to your time zone for meetings and communication. Our studio is in Pakistan; our work is everywhere.</p>
            <Button href="/contact" className="mt-7">Get in touch</Button>
          </Reveal>
        </div>
      </Section>

      <CTABanner secondary={{ label: "See how we work", href: "/approach" }} />
    </>
  );
}
