import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services, type Service } from "@/lib/data";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

function ServiceCard({ slug, title, short, image, icon: Icon, techs }: Service) {
  return (
    <Link href={`/services/${slug}`} className="card group relative flex h-full flex-col overflow-hidden p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-500/15">
      <span className="relative block aspect-[16/10] overflow-hidden rounded-2xl bg-paper-2">
        <Image src={image} alt={title} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-contain p-3 transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute left-3 top-3 grid size-9 place-items-center rounded-full bg-navy-900 text-white">
          <Icon className="size-4" />
        </span>
        <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-white text-ink opacity-0 transition-all duration-300 group-hover:opacity-100">
          <ArrowUpRight className="size-4" />
        </span>
      </span>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <h3 className="text-lg font-bold text-ink">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{short}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {techs.slice(0, 3).map((t) => (
            <span key={t} className="rounded-full border border-line px-2.5 py-1 text-[0.7rem] font-medium text-muted">{t}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}

export function ServicesGrid({ exclude, limit, compact = false }: { exclude?: string; limit?: number; compact?: boolean }) {
  let list = exclude ? services.filter((s) => s.slug !== exclude) : services;
  if (limit) list = list.slice(0, limit);

  if (compact)
    return (
      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.06}>
        {list.map(({ slug, title, short, icon: Icon }) => (
          <StaggerItem key={slug} className="h-full">
            <Link href={`/services/${slug}`} className="card group flex h-full flex-col p-5 transition-colors hover:border-brand-300">
              <span className="grid size-10 place-items-center rounded-full bg-paper-2 text-ink transition-colors group-hover:bg-navy-900 group-hover:text-white">
                <Icon className="size-4.5" />
              </span>
              <h3 className="mt-4 font-bold text-ink">{title}</h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{short}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                Learn more <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    );

  return (
    <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {list.map((s) => (
        <StaggerItem key={s.slug} className="h-full">
          <ServiceCard {...s} />
        </StaggerItem>
      ))}
    </Stagger>
  );
}
