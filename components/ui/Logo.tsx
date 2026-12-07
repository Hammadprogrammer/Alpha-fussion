import Image from "next/image";
import Link from "next/link";

/**
 * Brand logo. The source file (/logo1.png) is a square artwork on a black background:
 * AF monogram in the centre and the "ALPHA FUSION" wordmark beneath it.
 * We show the monogram cropped inside a black rounded tile (so it is crisp and always visible on
 * light or dark surfaces) next to an HTML wordmark that adapts its colour to the background.
 */
export function Logo({ dark = false, className = "", size = "md" }: { dark?: boolean; className?: string; size?: "sm" | "md" | "lg" }) {
  const tile = size === "lg" ? "size-16" : size === "sm" ? "size-9" : "size-11";
  const text = size === "lg" ? "text-2xl" : size === "sm" ? "text-base" : "text-lg";

  return (
    <Link href="/" className={`group inline-flex items-center gap-2.5 ${className}`} aria-label="Alpha Fusion home">
      <span className={`relative block shrink-0 overflow-hidden rounded-xl bg-black transition-transform duration-500 group-hover:scale-105 ${tile} ${dark ? "ring-1 ring-white/15" : "ring-1 ring-black/10"}`}>
        <Image
          src="/logo1.png"
          alt="Alpha Fusion"
          fill
          sizes="64px"
          priority
          className="object-cover"
          style={{ transform: "translate(-10%, 16%) scale(1.8)" }}
        />
      </span>
      <span className={`font-bold tracking-tight ${text} ${dark ? "text-white" : "text-ink"}`}>
        Alpha <span className={dark ? "text-brand-400" : "text-brand-600"}>Fusion</span>
      </span>
    </Link>
  );
}

/** Full artwork (monogram + wordmark) — for dark surfaces where the black background blends in. */
export function LogoArtwork({ className = "" }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-black ${className}`}>
      <Image src="/logo1.png" alt="Alpha Fusion" fill sizes="320px" className="object-cover" style={{ transform: "scale(1.5)" }} />
    </div>
  );
}
