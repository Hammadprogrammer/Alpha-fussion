import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { approachPoints, processSteps, services, whyUs } from "@/lib/data";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Marquee } from "@/components/ui/Marquee";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { CheckList, FeatureGrid } from "@/components/sections/FeatureGrid";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Services",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        large
        eyebrow="Services · What we do"
        title={<>Everything you need to launch, scale and <Highlight>stand out.</Highlight></>}
        description="From web and mobile apps to AI-powered solutions, cloud infrastructure, video and design, we provide end-to-end IT services to turn your ideas into scalable digital products."
        image="/alphafusion/Gemini_Generated_Image_c094ec7b4c624645.jpeg"
        imageAlt="Take what your business needs: SEO optimization, website design, website maintenance and custom development"
        aspect="aspect-[16/9]"
        imageClassName="object-cover"
        actions={
          <>
            <Button href="#offer">Browse services</Button>
            <Button href="/contact" variant="outline">Get a quote</Button>
          </>
        }
      />

      <Section id="offer" className="grid items-start gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
        <div className="lg:sticky lg:top-28">
          <SectionHeading
            index="01"
            eyebrow="What we offer"
            title={<>Eight ways we can <Highlight>help.</Highlight></>}
            description="Innovative, reliable and scalable IT services, delivered under one roof by one accountable team."
          />
          <Reveal delay={0.1} className="card mt-8 p-2">
            <ul className="divide-y divide-line">
              {services.map((s, i) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="group flex items-center justify-between rounded-xl px-3 py-3 text-sm transition-colors hover:bg-paper">
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-semibold text-ink">{s.title}</span>
                    </span>
                    <ArrowUpRight className="size-4 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-600" />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <ServicesGrid cols={2} />
      </Section>

      <Marquee />

      <Section className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal className="group relative min-h-[360px] overflow-hidden rounded-[1.75rem] lg:min-h-[440px]">
          <Image src="/images/team.jpg" alt="Alpha Fusion team at work" fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-linear-to-t from-navy-950/70 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-xl bg-navy-900/85 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md">
            <span className="size-2 rounded-full bg-emerald-400" /> 100+ projects delivered
          </div>
        </Reveal>
        <div>
          <SectionHeading
            index="02"
            eyebrow="How we deliver"
            title={<>No hidden extras. <Highlight>Just good work.</Highlight></>}
            description="Every engagement comes with the same standards: clear communication, quality code and support that continues long after launch."
          />
          <div className="mt-8"><CheckList items={approachPoints} cols={2} boxed /></div>
        </div>
      </Section>

      <Section className="pt-0">
        <Reveal className="bg-dark relative overflow-hidden rounded-[1.75rem] px-6 py-10 text-white sm:px-10 lg:px-12 lg:py-14">
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
          <div className="relative">
            <SectionHeading
              light
              index="03"
              eyebrow="Our process"
              title={<>From idea to launch in <Highlight className="text-brand-300">four clear steps.</Highlight></>}
              aside={<Button href="/approach" variant="ghost">Full approach</Button>}
            />
            <div className="mt-10"><ProcessSteps steps={processSteps} light /></div>
          </div>
        </Reveal>
      </Section>

      <Section className="pt-0">
        <SectionHeading
          index="04"
          eyebrow="Why choose Alpha Fusion"
          title={<>Your trusted IT partner, <Highlight>not another vendor.</Highlight></>}
          description="We are committed to delivering high-quality solutions with innovation, professionalism and dedicated support."
          aside={<Button href="/contact">Start your project</Button>}
        />
        <div className="mt-10"><FeatureGrid items={whyUs.map((w, i) => ({ ...w, text: ["Clear milestones and committed deadlines.", "Industry best practices in every project.", "A responsive team before and after launch.", "Transparent quotes, no hidden fees."][i] }))} /></div>
      </Section>

      <CTABanner />
    </>
  );
}
