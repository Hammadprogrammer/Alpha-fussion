import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { processSteps, services } from "@/lib/data";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { MediaCard } from "@/components/sections/MediaCard";
import { CheckList, FeatureGrid } from "@/components/sections/FeatureGrid";
import { TechPills } from "@/components/sections/TechStack";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { CTABanner } from "@/components/sections/CTABanner";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

const getService = (slug: string) => services.find((s) => s.slug === slug);

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  const alternates = { canonical: `/services/${slug}` };
  return s.meta
    ? { title: { absolute: s.meta.title }, description: s.meta.description, alternates }
    : { title: s.title, description: s.short, alternates };
}

export default function ServiceDetailPage({ params }: PageProps<"/services/[slug]">) {
  return (
    <Suspense fallback={<section className="min-h-[560px]" />}>
      <ServiceDetail params={params} />
    </Suspense>
  );
}

const facts = [
  ["Engagement", "Fixed scope or retainer"],
  ["Kick-off", "Within 1 week"],
  ["Updates", "Weekly demos"],
  ["Ownership", "100% yours"],
];

async function ServiceDetail({ params }: Pick<PageProps<"/services/[slug]">, "params">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const words = service.title.split(" ");
  const last = words.pop();
  const steps = service.steps?.map((s, i) => ({ ...s, icon: processSteps[i % processSteps.length].icon })) ?? processSteps;
  const split = ([plain, hl]: [string, string], light = false) => <>{plain} <Highlight className={light ? "text-brand-300" : ""}>{hl}</Highlight></>;

  return (
    <>
      <PageHero
        eyebrow={<Link href="/services" className="inline-flex items-center gap-1.5 hover:text-ink"><ArrowLeft className="size-3.5" /> Services · {service.title}</Link>}
        title={service.heroTitle ? split(service.heroTitle) : <>{words.join(" ")} <Highlight>{last},</Highlight> done properly.</>}
        description={service.heroText ?? service.short}
        actions={
          <>
            <Button href="/contact">Start your project</Button>
            <Button href="#details" variant="outline">See details</Button>
          </>
        }
        aside={
          <div className="card-dark relative overflow-hidden p-7">
            <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-brand-500/30 blur-3xl" />
            <div className="flex items-center justify-between">
              <span className="grid size-11 place-items-center rounded-full bg-brand-500"><service.icon className="size-5" /></span>
              <span className="eyebrow text-white/50">Engagement details</span>
            </div>
            <dl className="mt-6 divide-y divide-white/10">
              {(service.facts ?? facts).map(([k, v]) => (
                <div key={k} className="flex items-center justify-between py-3 text-sm">
                  <dt className="text-white/55">{k}</dt>
                  <dd className="font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {service.highlights.map((h) => (
                <span key={h} className="rounded-full border border-white/15 px-2.5 py-1 text-[0.7rem] text-white/80">{h}</span>
              ))}
            </div>
          </div>
        }
      />

      <Section id="details" className="grid items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <div>
          <SectionHeading
            index="01"
            eyebrow={service.whatEyebrow ?? "What you get"}
            title={service.whatTitle ? split(service.whatTitle) : <>The full <Highlight>picture.</Highlight></>}
            description={service.description}
          />
          <div className="mt-6"><CheckList items={service.highlights} boxed /></div>
          <div className="mt-6">
            <p className="eyebrow text-muted">Built with</p>
            <div className="mt-3"><TechPills names={service.techs} /></div>
          </div>
        </div>
        <div className="grid gap-4">
          <MediaCard src={service.aboutImage ?? service.image} alt={`${service.title} illustration`} direction="right" aspect="aspect-[16/9]" />
          <Reveal direction="right" delay={0.1} className="grid gap-4 sm:grid-cols-2">
            <div className="card-dark p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-500/20">
              <p className="eyebrow text-white/50">Built by engineers.</p>
              <h3 className="mt-2 text-xl font-bold">Owned by <Highlight className="text-brand-300">you.</Highlight></h3>
              <p className="mt-2 text-sm text-white/65">Clean, documented code and full repository access. No lock-in, ever.</p>
            </div>
            <div className="card-accent p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-500/20">
              <p className="eyebrow text-white/70">Not sure where to start?</p>
              <p className="mt-2 text-sm text-white/90">Book a free 30-minute consultation and we will map out the right approach for your goals.</p>
              <Link href="/contact" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold hover:underline">Book a call <ArrowUpRight className="size-4" /></Link>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="pt-0">
        <SectionHeading
          index="02"
          eyebrow="Key features"
          title={service.featuresTitle ? split(service.featuresTitle) : <>Why choose our <Highlight>{service.title.toLowerCase()}?</Highlight></>}
          description={service.featuresDescription}
        />
        <div className="mt-10"><FeatureGrid items={service.features} /></div>
      </Section>

      <section className="bg-dark relative overflow-hidden text-white">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeading
            light
            index="03"
            eyebrow={service.processEyebrow ?? "How it works"}
            title={split(service.processTitle ?? ["A Simple, Transparent", "Route to Launch"], true)}
            description={service.processDescription ?? "Nothing hidden, nothing rushed, and no guessing where your project stands."}
            aside={<Button href="/approach" variant="ghost">Our approach</Button>}
          />
          <div className="mt-10"><ProcessSteps steps={steps} light /></div>
          <div className="mt-8 grid gap-3 border-t border-white/10 pt-6 text-sm text-white/65 sm:grid-cols-3">
            {["Fixed-scope quote before we start", "Staging environment from week one", "Support plan after launch"].map((t) => (
              <p key={t} className="flex items-center gap-2"><Check className="size-4 text-brand-300" strokeWidth={3} /> {t}</p>
            ))}
          </div>
        </div>
      </section>

      <Section>
        <SectionHeading
          index="04"
          eyebrow={service.relatedEyebrow ?? "Related services"}
          title={split(service.relatedTitle ?? ["Other Ways We", "Help"])}
          description={service.relatedDescription}
          aside={<Button href="/services" variant="link">All services</Button>}
        />
        <div className="mt-10"><ServicesGrid compact exclude={service.slug} limit={4} /></div>
      </Section>

      <CTABanner title={service.cta ? split(service.cta) : <>Let&apos;s build your {service.title.toLowerCase()} <Highlight>properly.</Highlight></>} cta="Start a project" />
    </>
  );
}
