import type { Metadata } from "next";
import Image from "next/image";
import { approachPoints, values } from "@/lib/data";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { HeroBadge, PageHero } from "@/components/sections/PageHero";
import { StepExplorer } from "@/components/sections/StepExplorer";
import { CheckList, ValueCards } from "@/components/sections/FeatureGrid";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: { absolute: "Our Approach | How We Deliver Projects — Alpha Fusion" },
  description: "A six-stage process from discovery to launch: understand, plan, design, develop, test and launch. See what happens at each stage and what you receive.",
  alternates: { canonical: "/approach" },
};

export default function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="Our approach"
        title={<>How We Work: A Process Built to <Highlight>Remove Surprises</Highlight></>}
        description="Most projects fail in the gaps: the assumption nobody checked, the requirement nobody wrote down. Our process is designed to close those gaps early. We listen properly, map the work before anyone writes code, build it in the open, test it hard, and stay with you after launch."
        image="/images/tech-desk.jpg"
        imageAlt="Planning a project at the desk"
        aspect="aspect-[4/3]"
        badge={<HeroBadge>Six steps · Everything in the open</HeroBadge>}
        actions={
          <>
            <Button href="/contact">Start a project</Button>
            <Button href="#steps" variant="outline">See the steps</Button>
          </>
        }
      />

      <Section id="steps">
        <SectionHeading
          index="01"
          eyebrow="The process"
          title={<>Six Steps, <Highlight>One Clear Direction</Highlight></>}
          description="Click through each stage to see what happens and what lands in your hands at the end of it."
        />
        <div className="mt-10"><StepExplorer /></div>
      </Section>

      <Section className="grid items-start gap-10 pt-0 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div>
          <SectionHeading
            index="02"
            eyebrow="Working with us"
            title={<>What You Can <Highlight>Expect From Us</Highlight></>}
            description="Every project begins with goal-focused design, because your objectives set the brief, not our preferences."
          />
          <Reveal delay={0.1} className="card-soft mt-8 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-500/20">
            <p className="text-sm leading-relaxed text-muted">Our team brings fresh, creative ideas and a strategic approach where every decision has a purpose. With proven results, a collaborative process and a commitment to delivering on schedule, we give you a smarter approach with greater impact.</p>
          </Reveal>
        </div>
        <div className="lg:pt-2"><CheckList items={approachPoints} cols={2} boxed /></div>
      </Section>

      <section className="bg-dark relative overflow-hidden text-white">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeading light index="03" eyebrow="Our values" title={<>Values That Don&apos;t Shift <Highlight className="text-brand-300">With the Project</Highlight></>} description="Our approach rests on four commitments that apply regardless of budget, client or deadline." />
          <div className="mt-12"><ValueCards items={values} light /></div>
        </div>
      </section>

      <Section className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <SectionHeading index="04" eyebrow="Why it works" title={<>Smarter Approach, <Highlight>Greater Impact</Highlight></>} description="We don't stop at making things look good. We build solutions that help you grow, stand apart and win work." />
          <p className="mt-5 text-[0.95rem] leading-relaxed text-muted sm:text-base">
            Every feature is tested and tuned for speed, security and reliability. After launch we stay close, with ongoing support and a clear roadmap for what comes next, because your success is what we&apos;re measured on.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact">Book a consultation</Button>
            <Button href="/portfolio" variant="outline">See our work</Button>
          </div>
        </div>
        <Reveal direction="right" className="group relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
          <Image src="/images/team.jpg" alt="Team reviewing a project" fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        </Reveal>
      </Section>

      <CTABanner />
    </>
  );
}
