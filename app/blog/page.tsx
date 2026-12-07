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
  title: "Blog",
  description: "Expert insights on web development, mobile apps, backend engineering, AI, cloud, video editing and graphic design from the Alpha Fusion team.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog · Notes from the team"
        title={<>Thinking out loud, <Highlight>building in public.</Highlight></>}
        description="Practical notes on engineering, product and growth from the Alpha Fusion team. What we learn while shipping, written for people who build."
        aside={<NewsletterCard />}
      />

      <Section id="articles" className="pt-4">
        <BlogExplorer />
      </Section>

      <Section className="pt-0">
        <Reveal className="card-soft flex flex-col gap-6 p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="eyebrow text-muted">Suggest a topic</p>
            <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">Have a problem worth <Highlight>writing about?</Highlight></h2>
            <p className="mt-2 max-w-lg text-sm text-muted">Tell us what you are wrestling with. If it is useful to others we will write it up.</p>
          </div>
          <Button href="/contact">Talk to our team</Button>
        </Reveal>
      </Section>

      <CTABanner />
    </>
  );
}
