import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/data";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

const items = [
  { icon: Mail, title: "Email us", value: site.email, note: "Best for project briefs and quotes", href: `mailto:${site.email}` },
  { icon: Phone, title: "Call or WhatsApp", value: site.phone, note: "Mon – Fri, 9 AM – 8 PM (PKT)", href: `tel:${site.phone.replace(/\s/g, "")}` },
  { icon: MapPin, title: "Visit the studio", value: site.address, note: "By appointment", href: "#map" },
  { icon: Clock, title: "Response time", value: "Within 24 hours", note: "Usually much faster", href: "#form" },
];

export function ContactInfo() {
  return (
    <Stagger className="grid gap-3" stagger={0.07}>
      {items.map(({ icon: Icon, title, value, note, href }) => (
        <StaggerItem key={title}>
          <a href={href} className="card group flex items-center gap-4 p-4 transition-colors hover:border-brand-300 sm:p-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-paper-2 text-ink transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-navy-900 group-hover:text-white">
              <Icon className="size-4.5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{title}</p>
              <p className="truncate font-semibold text-ink">{value}</p>
              <p className="text-xs text-muted">{note}</p>
            </div>
            <ArrowUpRight className="size-4 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
          </a>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
