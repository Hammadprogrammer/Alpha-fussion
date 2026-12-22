import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Highlight } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { NewsletterCard } from "@/components/sections/Newsletter";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: { absolute: "Blog | Engineering, Product & Growth Notes — Alpha Fusion" },
  description: "Practical notes on web development, mobile apps, AI and growth from the Alpha Fusion team. What we learn while shipping, written for people who build.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog · Notes from the team"
        title={<>Notes From the Build: <Highlight>Engineering, Product and Growth</Highlight></>}
        description="Lessons we pick up while shipping real projects, written down before we forget them. No recycled listicles, no theory borrowed from someone else's case study, just what worked, what didn't, and what we'd do differently next time. Written for people who build things."
        aside={<NewsletterCard />}
      />

      <Section id="articles" className="pt-4">
        <h2 className="sr-only">Articles</h2>
        <BlogExplorer />
      </Section>

      <Section className="pt-0">
        <Reveal className="card-soft flex flex-col gap-6 p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="eyebrow text-muted">Suggest a topic</p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">Have a Problem Worth <Highlight>Writing About?</Highlight></h2>
            <p className="mt-2 max-w-lg text-sm text-muted">Tell us what you&apos;re stuck on. If it&apos;s the kind of thing other teams run into as well, we&apos;ll research it properly and publish the answer.</p>
          </div>
          <Button href="/contact">Talk to our team</Button>
        </Reveal>
      </Section>

      <CTABanner />
    </>
  );
}
