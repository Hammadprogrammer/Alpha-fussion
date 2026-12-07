const defaultItems = [
  "Innovating Today",
  "Building Tomorrow",
  "Web · Mobile · AI · Cloud",
  "Lahore · Worldwide",
  "Shipped with Care",
  "Alpha Fusion",
];

export function Marquee({ items = defaultItems, dark = false }: { items?: string[]; dark?: boolean }) {
  const list = [...items, ...items];
  return (
    <div className={`overflow-hidden border-y py-3.5 ${dark ? "border-white/10 bg-navy-900 text-white" : "border-brand-700/20 bg-brand-500 text-white"}`}>
      <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
        {list.map((t, i) => (
          <span key={i} className="eyebrow !text-[0.7rem] gap-10">
            {t}
            <span className={`size-1.5 rounded-full ${dark ? "bg-brand-400" : "bg-white/70"}`} />
          </span>
        ))}
      </div>
    </div>
  );
}
