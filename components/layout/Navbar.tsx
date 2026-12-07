"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { nav } from "@/lib/data";
import { Logo } from "@/components/ui/Logo";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openPath, setOpenPath] = useState(pathname);

  if (openPath !== pathname) {
    setOpenPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6"
    >
      <nav
        className={`mx-auto flex h-16 max-w-7xl items-center justify-between rounded-full border px-3 pl-5 transition-all duration-300 ${
          scrolled || open ? "border-line bg-white/90 shadow-xl shadow-navy-900/5 backdrop-blur-xl" : "border-line/70 bg-white/70 backdrop-blur-md"
        }`}
      >
        <Logo />

        <ul className="hidden items-center gap-0.5 lg:flex">
          {nav.map((item) => (
            <li key={item.label} className="group relative">
              <Link
                href={item.href}
                className={`relative flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.85rem] font-medium transition-colors ${
                  isActive(item.href) ? "bg-navy-900 text-white" : "text-ink/80 hover:bg-paper-2 hover:text-ink"
                }`}
              >
                {item.label}
                {item.children && <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180" />}
              </Link>
              {item.children && (
                <div className="invisible absolute left-1/2 top-full w-64 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="card overflow-hidden p-2">
                    {item.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-brand-50 hover:text-brand-700 ${
                          pathname === c.href ? "bg-brand-50 font-semibold text-brand-700" : "text-ink"
                        }`}
                      >
                        {c.label}
                        <ArrowUpRight className="size-3.5 opacity-0 transition-opacity group-hover:opacity-60" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="group hidden items-center gap-2.5 rounded-full bg-navy-900 py-1.5 pl-4 pr-1.5 text-sm font-semibold text-white transition-all hover:bg-navy-800 sm:inline-flex"
          >
            Start a project
            <span className="grid size-8 place-items-center rounded-full bg-brand-500 text-white transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="size-4" />
            </span>
          </Link>
          <button
            onClick={() => setOpen((o) => !o)}
            className="grid size-10 place-items-center rounded-full text-ink hover:bg-paper-2 lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0, y: -8 }}
            animate={{ height: "auto", opacity: 1, y: 0 }}
            exit={{ height: 0, opacity: 0, y: -8 }}
            className="card mx-auto mt-2 max-w-7xl overflow-hidden lg:hidden"
          >
            <ul className="max-h-[calc(100dvh-7rem)] space-y-1 overflow-y-auto overscroll-contain p-3">
              {nav.map((item, i) => (
                <motion.li key={item.label} initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.04 }}>
                  <Link
                    href={item.href}
                    className={`block rounded-xl px-3 py-2.5 font-medium ${isActive(item.href) ? "bg-navy-900 text-white" : "text-ink"}`}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="ml-4 border-l border-line pl-3">
                      {item.children.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          className={`block py-2 text-sm hover:text-brand-600 ${pathname === c.href ? "font-semibold text-brand-700" : "text-muted"}`}
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.li>
              ))}
              <li className="pt-2 sm:hidden">
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 rounded-xl bg-navy-900 py-3 font-semibold text-white"
                >
                  Start a project <ArrowUpRight className="size-4" />
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
