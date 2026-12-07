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

const glyphs: Record<string, string> = {
  "Web Development": "{ }",
  "Mobile Apps": "RN",
  "Backend Development": "API",
  WordPress: "W",
  "AI & Technology": "AI",
  "Cloud & DevOps": "▲",
  "Video Editing": "▶",
  "Graphic Design": "Aa",
  "Business Growth": "↗",
  "Tips & Tricks": "✦",
};

export function BlogCard({ post, index = 0 }: { post: Post; index?: number }) {
  const tone = tones[index % tones.length];
  return (
    <article className="group flex h-full flex-col">
      <Link href={`/blog/${post.slug}`} className={`relative block aspect-[16/10] overflow-hidden rounded-2xl ${tone}`}>
        <div className="pointer-events-none absolute -right-10 -top-10 size-52 rounded-full border-[18px] border-current opacity-10" />
        <div className="pointer-events-none absolute -bottom-16 right-10 size-52 rounded-full border-[14px] border-current opacity-10" />
        <span className="font-display absolute bottom-4 right-6 text-6xl opacity-40 transition-transform duration-500 group-hover:-translate-y-1 group-hover:opacity-70 sm:text-7xl">
          {glyphs[post.category] ?? post.title.charAt(0)}
        </span>
        <span className="absolute left-4 top-4 rounded-full bg-navy-900 px-3 py-1 text-[0.7rem] font-semibold text-white">{post.category}</span>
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
