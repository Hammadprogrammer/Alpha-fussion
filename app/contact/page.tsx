import type { Metadata } from "next";
import Image from "next/image";
import { Check, Headphones, Phone } from "lucide-react";
import { site } from "@/lib/data";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { HeroBadge, PageHero } from "@/components/sections/PageHero";
import { ContactInfo } from "@/components/sections/ContactInfo";
import { ContactForm } from "@/components/sections/ContactForm";
import { FAQ } from "@/components/sections/FAQ";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact · Let's talk"
        title={<>Let&apos;s start the <Highlight>conversation.</Highlight></>}
        description="Have a project in mind, a question, or just want to say hello? Whether you're planning a new website, a mobile app, a custom backend or an AI-powered solution, our team is ready to help you turn your idea into reality."
        actions={
          <>
            <Button href={`mailto:${site.email}`}>Email us</Button>
            <Button href={`tel:${site.phone.replace(/\s/g, "")}`} variant="outline" icon={<Phone className="size-3.5" />}>{site.phone}</Button>
          </>
        }
        aside={
          <div className="card-dark relative overflow-hidden p-7">
            <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-brand-500/30 blur-3xl" />
            <div className="flex items-center justify-between">
              <span className="grid size-11 place-items-center rounded-full bg-brand-500"><Headphones className="size-5" /></span>
              <span className="eyebrow text-white/50">Support</span>
            </div>
            <h3 className="mt-5 text-2xl font-bold">24/7 support, <Highlight className="text-brand-300">human replies.</Highlight></h3>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {["Reply within 24 hours", "Free 30-minute consultation", "Clients in 10+ countries"].map((t) => (
                <li key={t} className="flex items-center gap-2"><Check className="size-3.5 text-brand-300" strokeWidth={3} /> {t}</li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl bg-brand-500 px-4 py-3 text-sm font-semibold">Message us, we usually respond the same day.</div>
          </div>
        }
      />

      <Section className="grid items-start gap-8 pt-4 lg:grid-cols-[0.9fr_1.3fr]">
        <div>
          <SectionHeading index="01" eyebrow="Get in touch" title={<>Reach out the way that <Highlight>suits you.</Highlight></>} description="We connect with clients all around the world and make every conversation clear, friendly and focused on your goals." />
          <div className="mt-8"><ContactInfo /></div>
          <Reveal delay={0.15} className="group relative mt-4 aspect-[16/10] overflow-hidden rounded-[1.75rem]">
            <Image src="/images/team.jpg" alt="Our team at work" fill sizes="(min-width:1024px) 480px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-linear-to-t from-navy-950/70 to-transparent" />
            <div className="absolute bottom-4 left-4"><HeroBadge>We&apos;re a friendly bunch. Say hello.</HeroBadge></div>
          </Reveal>
        </div>
        <Reveal direction="right" id="form" className="card p-6 sm:p-9">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="eyebrow text-muted">Project brief</p>
              <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">Tell us about your <Highlight>project.</Highlight></h2>
            </div>
            <span className="rounded-full border border-line px-3 py-1 text-xs text-muted">Takes about 2 minutes</span>
          </div>
          <div className="mt-7"><ContactForm /></div>
        </Reveal>
      </Section>

      <Section id="map" className="grid items-start gap-10 pt-0 lg:grid-cols-[0.9fr_1.3fr]">
        <div>
          <SectionHeading index="02" eyebrow="FAQ" title={<>Good questions, <Highlight>clear answers.</Highlight></>} description="Here are some common questions. If you need more help, feel free to contact us." />
          <Reveal delay={0.1} className="card mt-8 overflow-hidden p-2">
            <iframe
              title={`${site.name} location`}
              src="https://www.google.com/maps?q=Lahore,Pakistan&output=embed"
              className="h-56 w-full rounded-xl"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
        <FAQ />
      </Section>

      <CTABanner title={<>Let&apos;s build something <Highlight>amazing together.</Highlight></>} cta="Book a consultation" secondary={{ label: "Email us", href: `mailto:${site.email}` }} />
    </>
  );
}
