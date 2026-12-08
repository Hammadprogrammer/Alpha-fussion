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

export const metadata: Metadata = { title: "Our Approach" };

export default function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="Our approach"
        title={<>A smart, structured approach to <Highlight>real impact.</Highlight></>}
        description="A collaborative process that turns your ideas into powerful digital solutions. We begin by understanding your needs, plan a tailored roadmap, design and develop with clean code, test everything, then launch and help it grow."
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
          title={<>Six steps. <Highlight>One clear direction.</Highlight></>}
          description="Click through each stage to see what happens and what you receive."
        />
        <div className="mt-10"><StepExplorer /></div>
      </Section>

      <Section className="grid items-start gap-10 pt-0 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div>
          <SectionHeading
            index="02"
            eyebrow="Working with us"
            title={<>What you can <Highlight>expect from us.</Highlight></>}
            description="Every project starts with goal-focused design, because your goals are our priority."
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
          <SectionHeading light index="03" eyebrow="Our values" title={<>Built on values that <Highlight className="text-brand-300">do not move.</Highlight></>} description="Our approach is built on strong values that drive everything we do." />
          <div className="mt-12"><ValueCards items={values} light /></div>
        </div>
      </section>

      <Section className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <SectionHeading index="04" eyebrow="Why it works" title={<>Smarter approach, <Highlight>greater impact.</Highlight></>} description="We don't just design, we create solutions that help you grow, stand out and succeed." />
          <p className="mt-5 text-[0.95rem] leading-relaxed text-muted sm:text-base">
            Every feature is tested and optimized to ensure top performance, security and quality. After launch we stay close, with ongoing support and a roadmap for what comes next, because your success is always our priority.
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
