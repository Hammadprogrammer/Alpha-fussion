import Link from "next/link";
import { services } from "@/lib/data";

export function Marquee({ dark = false, reverse = false }: { dark?: boolean; reverse?: boolean }) {
  const list = [...services, ...services];
  return (
    <div className={`group overflow-hidden border-y py-3.5 ${dark ? "border-white/10 bg-navy-900 text-white" : "border-brand-700/20 bg-brand-500 text-white"}`}>
      <div className={`animate-marquee flex w-max items-center whitespace-nowrap group-hover:[animation-play-state:paused] ${reverse ? "[animation-direction:reverse]" : ""}`}>
        {list.map(({ slug, title, icon: Icon }, i) => (
          <Link key={i} href={`/services/${slug}`} aria-hidden={i >= services.length} tabIndex={i >= services.length ? -1 : undefined} className={`eyebrow !text-[0.7rem] gap-3 px-5 transition-colors ${dark ? "hover:text-brand-300" : "hover:text-navy-900"}`}>
            <Icon className={`size-3.5 ${dark ? "text-brand-400" : "text-white/80"}`} />
            {title}
            <span className={`ml-7 size-1.5 rounded-full ${dark ? "bg-brand-400" : "bg-white/70"}`} />
          </Link>
        ))}
      </div>
    </div>
  );
}
