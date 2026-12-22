import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award, Headphones, Rocket, ShieldCheck } from "lucide-react";
import { allTechs, posts, processSteps, site, whyUs } from "@/lib/data";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Marquee } from "@/components/ui/Marquee";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { HeroBadge, PageHero } from "@/components/sections/PageHero";
import { StatsBar } from "@/components/sections/StatsBar";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { TechMarquee } from "@/components/sections/TechStack";
import { BlogCard } from "@/components/blog/BlogCard";
import { CTABanner } from "@/components/sections/CTABanner";

const SeeAll = ({ href, label }: { href: string; label: string }) => (
  <Link href={href} className="group inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-brand-600">
    {label}
    <span className="grid size-7 place-items-center rounded-full border border-line transition-colors group-hover:border-brand-500 group-hover:bg-brand-500 group-hover:text-white">
      <ArrowUpRight className="size-3.5" />
    </span>
  </Link>
);

const teamFacts = [
  { icon: Rocket, value: "Agile", label: "Regular updates and weekly project reviews." },
  { icon: ShieldCheck, value: "Secure", label: "We follow safe and trusted methods to protect your project." },
  { icon: Award, value: "Quality", label: "Every project is checked, tested, and improved before delivery." },
  { icon: Headphones, value: "24/7 Support", label: "We're here to help whenever you need support after launch." },
];

const homeSteps = processSteps.map((s, i) => ({ ...s, text: ["Share Your Vision", "Build the Right Strategy", "Turn Ideas Into Reality", "Launch & Grow"][i] }));

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <PageHero
        large
        eyebrow="Full-stack IT solutions · Pakistan → Worldwide"
        title={<>Transforming Ideas into <Highlight>Powerful Digital Solutions</Highlight></>}
        description="Alpha Fusion delivers innovative digital solutions through web development, mobile apps, AI integrations, backend systems, cloud deployment, video editing, WordPress, and graphic design, helping businesses grow, streamline operations, and build stronger digital experiences."
        image="/alphafusion/Gemini_Generated_Image_7650307210f92917.jpeg"
        imageAlt="Alpha Fusion — What We Do: branding, website design, graphic design, videos and graphics, and logo"
        aspect="aspect-[16/9]"
        imageClassName="object-cover"
        badge={
          <div className="flex items-end justify-between gap-3">
            <HeroBadge>
              <span className="size-2 rounded-full bg-emerald-400" /> Accepting new projects
            </HeroBadge>
            <HeroBadge dark={false}>8 services · 35+ tools</HeroBadge>
          </div>
        }
        actions={
          <>
            <Button href="/services">Explore services</Button>
            <Button href="/portfolio" variant="outline">See our work</Button>
          </>
        }
        below={<StatsBar className="mt-4" />}
      />

      <Marquee dark />

      <Section>
        <SectionHeading
          index="01"
          eyebrow="Our services"
          title={<>Our Digital <Highlight>Services</Highlight></>}
          description="Explore our comprehensive range of digital services designed to build, grow, and elevate your business."
          aside={<SeeAll href="/services" label="All services" />}
        />
        <div className="mt-10"><ServicesGrid /></div>
      </Section>

      <section className="bg-dark relative overflow-hidden text-white">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeading
            light
            index="02"
            eyebrow="How we work"
            title={<>Your Vision. <Highlight className="text-brand-300">Our Expertise.</Highlight></>}
            description="Four simple stages take you from idea to launch with full transparency at every step."
            aside={<Button href="/approach" variant="ghost">Our approach</Button>}
          />
          <div className="mt-10"><ProcessSteps steps={homeSteps} light /></div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/60">
            <p>Typical website: 2–6 weeks · Typical app: 2–4 months</p>
            <Link href="/contact" className="inline-flex items-center gap-1.5 font-semibold text-brand-300 hover:text-white">Get a timeline for your project <ArrowUpRight className="size-4" /></Link>
          </div>
        </div>
      </section>

      <Section className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div>
          <SectionHeading
            index="03"
            eyebrow="Why Alpha Fusion"
            title={<>Your Growth. <Highlight>Our Commitment.</Highlight></>}
            description="We combine technical expertise, creative thinking, and a client-first approach to deliver digital solutions that help businesses perform better, grow faster, and stay ahead."
          />
          <Reveal delay={0.1} className="card-dark mt-8 p-6">
            <p className="font-display text-2xl leading-snug">&ldquo;They understood our business before writing a single line of code. The result was faster, cleaner and far more scalable than we expected.&rdquo;</p>
            <div className="mt-5 flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-brand-500 text-sm font-bold">AF</span>
              <div>
                <p className="text-sm font-semibold">Client partner</p>
                <p className="text-xs text-white/55">eCommerce · UK</p>
              </div>
            </div>
          </Reveal>
        </div>
        <div className="lg:pt-2"><FeatureGrid items={whyUs} cols={2} /></div>
      </Section>

      <Section className="pt-0">
        <SectionHeading
          index="04"
          eyebrow="Our technologies"
          title={<>Built with the Right <Highlight>Technologies.</Highlight></>}
          description="We leverage modern frameworks, powerful platforms, and trusted tools to build fast, secure, scalable, and future-ready digital solutions."
          aside={<SeeAll href="/about" label="Full stack" />}
        />
        <div className="mt-10"><TechMarquee /></div>
        <div className="mt-4"><TechMarquee names={[...allTechs].reverse()} reverse /></div>
      </Section>

      <Section className="pt-0">
        <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="group relative min-h-[360px] overflow-hidden rounded-[1.75rem]">
            <Image src="/images/team.jpg" alt="Our team collaborating" fill sizes="(min-width:1024px) 640px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-linear-to-t from-navy-950/80 via-navy-950/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-white">
              <p className="eyebrow text-white/60">Our team</p>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Creative Minds. <Highlight className="text-brand-300">Skilled Professionals.</Highlight></h2>
              <p className="mt-2 max-w-md text-sm text-white/75">Our team brings together developers, designers, and creative professionals who work together to build digital solutions and help businesses achieve their goals.</p>
            </div>
          </Reveal>
          <Stagger className="grid grid-cols-2 gap-4" stagger={0.08}>
            {teamFacts.map(({ icon: Icon, value, label }) => (
              <StaggerItem key={label} className="h-full">
                <div className="card flex h-full flex-col justify-between p-5">
                  <Icon className="size-5 text-brand-600" />
                  <div className="mt-8">
                    <p className="text-2xl font-bold text-ink">{value}</p>
                    <p className="mt-1 text-xs text-muted">{label}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
            <StaggerItem className="col-span-2">
              <Link href="/about" className="card-dark group flex items-center justify-between p-5 transition-colors hover:bg-navy-800">
                <div>
                  <p className="font-semibold">Meet the team behind the work</p>
                  <p className="text-xs text-white/55">Our story, values and the tools we trust</p>
                </div>
                <span className="grid size-9 place-items-center rounded-full bg-brand-500 transition-transform group-hover:rotate-45"><ArrowUpRight className="size-4" /></span>
              </Link>
            </StaggerItem>
          </Stagger>
        </div>
      </Section>

      <Section className="pt-0">
        <SectionHeading
          index="05"
          eyebrow="Our blog"
          title={<>Fresh Ideas. <Highlight>Smarter Solutions.</Highlight></>}
          aside={<SeeAll href="/blog" label="All articles" />}
        />
        <Stagger className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {posts.slice(0, 3).map((p, i) => (
            <StaggerItem key={p.slug} className="h-full"><BlogCard post={p} index={i} /></StaggerItem>
          ))}
        </Stagger>
      </Section>

      <CTABanner secondary={{ label: "Or email us directly", href: `mailto:${site.email}` }} />
    </>
  );
}
