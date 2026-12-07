import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";

type Props = {
  src: string;
  alt: string;
  direction?: "left" | "right";
  className?: string;
  badge?: React.ReactNode;
  aspect?: string;
  illustration?: boolean;
};

export function MediaCard({ src, alt, direction = "left", className = "", badge, aspect = "aspect-[16/10]", illustration }: Props) {
  return (
    <Reveal direction={direction} className={`relative ${className}`}>
      <div className={`group relative overflow-hidden rounded-[1.75rem] ${aspect} ${illustration ? "bg-white ring-1 ring-line" : ""}`}>
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 600px, 100vw" className={`transition-transform duration-700 group-hover:scale-[1.03] ${illustration ? "object-contain p-4" : "object-cover"}`} />
        {!illustration && <div className="absolute inset-0 bg-linear-to-t from-navy-950/60 via-transparent to-transparent" />}
        {badge && <div className="absolute bottom-4 left-4 right-4">{badge}</div>}
      </div>
    </Reveal>
  );
}
