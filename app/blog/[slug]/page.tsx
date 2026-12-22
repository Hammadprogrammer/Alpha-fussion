import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Calendar, Check, Clock } from "lucide-react";
import { posts } from "@/lib/data";
import { Section } from "@/components/ui/Section";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { BlogCard } from "@/components/blog/BlogCard";
import { NewsletterCard } from "@/components/sections/Newsletter";
import { CTABanner } from "@/components/sections/CTABanner";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  return p ? { title: p.title, description: p.excerpt, alternates: { canonical: `/blog/${slug}` } } : {};
}

export default function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={<section className="min-h-[420px]" />}>
      <BlogPost params={params} />
    </Suspense>
  );
}

async function BlogPost({ params }: Pick<PageProps<"/blog/[slug]">, "params">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = posts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .concat(posts.filter((p) => p.slug !== post.slug && p.category !== post.category))
    .slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-24 -top-24 size-[520px] rounded-full bg-brand-500/15 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-4 pt-6 sm:px-6 sm:pt-10">
          <Reveal direction="down">
            <Link href="/blog" className="eyebrow text-muted hover:text-ink">
              <ArrowLeft className="size-3.5" /> Blog · {post.category}
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-5 text-[2.1rem] font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">{post.title}</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{post.excerpt}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
              <span className="flex items-center gap-1.5"><Calendar className="size-4" /> {post.date}</span>
              <span className="flex items-center gap-1.5"><Clock className="size-4" /> {post.readTime}</span>
              <span className="flex items-center gap-2"><span className="grid size-6 place-items-center rounded-full bg-navy-900 text-[0.6rem] font-bold text-white">AF</span> Alpha Fusion Team</span>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto mt-10 max-w-5xl px-4 sm:px-6">
        <Reveal scale className="group relative aspect-[16/10] overflow-hidden sm:aspect-[16/9] rounded-[1.75rem] bg-white ring-1 ring-line">
          <Image src={post.image} alt={post.title} fill priority sizes="(min-width: 1024px) 1000px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        </Reveal>
      </div>

      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_300px] lg:py-16">
        <article className="text-base leading-relaxed text-ink/80">
          {post.body.map(({ heading, text }, i) => (
            <Reveal key={heading} delay={i * 0.04} className={i > 0 ? "mt-10" : ""}>
              <h2 className="flex items-start gap-3 text-2xl font-bold text-ink">
                <span className="mt-1 font-mono text-sm text-brand-600">{String(i + 1).padStart(2, "0")}</span>{" "}
                {heading}
              </h2>
              <p className="mt-3 sm:text-lg">{text}</p>
            </Reveal>
          ))}
          <Reveal className="card-dark mt-12 p-7">
            <p className="eyebrow text-white/50">Key takeaways</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {post.takeaways.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-sm font-medium">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-500"><Check className="size-3" strokeWidth={3} /></span>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </article>

        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <NewsletterCard />
          <div className="card p-6">
            <p className="eyebrow text-muted">Need this done?</p>
            <p className="mt-2 text-sm text-muted">Our team can plan, design and build it for you.</p>
            <Link href="/contact" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-brand-600">Discuss your project <ArrowUpRight className="size-4" /></Link>
          </div>
        </aside>
      </div>

      <Section className="pt-0">
        <SectionHeading eyebrow="Keep reading" title={<>Related <Highlight>articles.</Highlight></>} />
        <Stagger className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <StaggerItem key={p.slug} className="h-full"><BlogCard post={p} index={posts.indexOf(p)} /></StaggerItem>
          ))}
        </Stagger>
      </Section>

      <CTABanner />
    </>
  );
}
