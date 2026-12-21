import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Post } from "@/lib/data";

const tones = [
  "bg-brand-100 text-brand-900",
  "bg-[#e7e3ff] text-[#2e2473]",
  "bg-[#dcefff] text-[#0c3a66]",
  "bg-navy-900 text-brand-300",
  "bg-[#ffe9dc] text-[#6b2f12]",
  "bg-[#e6e9f2] text-[#2a3350]",
];

export function BlogCard({ post, index = 0 }: { post: Post; index?: number }) {
  const tone = tones[index % tones.length];
  return (
    <article className="group flex h-full flex-col">
      <Link href={`/blog/${post.slug}`} className={`relative block aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-line ${tone}`}>
        <Image src={post.image} alt={post.title} fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-navy-950/55 via-transparent to-navy-950/15" />
        <span className="absolute left-4 top-4 rounded-full bg-navy-900/90 px-3 py-1 text-[0.7rem] font-semibold text-white backdrop-blur-sm">{post.category}</span>
        <span className="absolute bottom-4 left-4 grid size-9 place-items-center rounded-full bg-white text-ink shadow-md transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight className="size-4" />
        </span>
      </Link>
      <div className="flex flex-1 flex-col pt-5">
        <h3 className="line-clamp-2 text-lg font-bold leading-snug text-ink transition-colors group-hover:text-brand-700">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">{post.excerpt}</p>
        <div className="mt-4 flex items-center gap-3 text-xs text-muted">
          <span>{post.date}</span>
          <span className="size-1 rounded-full bg-line" />
          <span>{post.readTime}</span>
        </div>
      </div>
    </article>
  );
}
