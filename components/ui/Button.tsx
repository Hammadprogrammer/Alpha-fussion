import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "accent" | "outline" | "light" | "ghost" | "link";

const styles: Record<Variant, string> = {
  primary: "bg-navy-900 text-white hover:bg-navy-800 shadow-lg shadow-navy-900/20",
  accent: "bg-brand-500 text-white hover:bg-brand-600 shadow-lg shadow-brand-500/30",
  outline: "border border-ink/15 bg-transparent text-ink hover:border-ink/40 hover:bg-white/60",
  light: "bg-white text-ink hover:bg-brand-50 shadow-lg shadow-navy-900/10",
  ghost: "border border-white/20 bg-white/5 text-white hover:bg-white/10",
  link: "px-0 py-0 text-ink hover:text-brand-600",
};

const iconStyles: Record<Variant, string> = {
  primary: "bg-brand-500 text-white",
  accent: "bg-white text-brand-600",
  outline: "bg-navy-900 text-white",
  light: "bg-navy-900 text-white",
  ghost: "bg-brand-500 text-white",
  link: "bg-brand-100 text-brand-700",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode | false;
  className?: string;
  size?: "sm" | "md";
};

export function Button({ href, children, variant = "primary", icon, className = "", size = "md" }: Props) {
  const pad = variant === "link" ? "" : size === "sm" ? "py-2 pl-4 pr-2 text-xs" : "py-2.5 pl-5 pr-2.5 text-sm";
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 rounded-full font-semibold transition-all duration-300 hover:-translate-y-0.5 ${styles[variant]} ${pad} ${className}`}
    >
      {children}
      {icon !== false && (
        <span className={`grid size-7 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${iconStyles[variant]}`}>
          {icon ?? <ArrowUpRight className="size-3.5" />}
        </span>
      )}
    </Link>
  );
}
