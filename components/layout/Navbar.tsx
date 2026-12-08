"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ArrowUp, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { nav, services } from "@/lib/data";
import { Logo } from "@/components/ui/Logo";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openPath, setOpenPath] = useState(pathname);
  const [showTop, setShowTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  if (openPath !== pathname) {
    setOpenPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      setShowTop(window.scrollY > 700);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <motion.div aria-hidden style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-linear-to-r from-brand-600 to-cyan-glow" />
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 20 }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.9 }}
            className="fixed bottom-5 right-5 z-50 grid size-11 place-items-center rounded-full bg-navy-900 text-white shadow-xl shadow-navy-900/30 transition-colors hover:bg-brand-500 sm:bottom-8 sm:right-8"
          >
            <ArrowUp className="size-4" />
          </motion.button>
        )}
      </AnimatePresence>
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
                  <div className="invisible absolute left-1/2 top-full w-[680px] -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="card overflow-hidden p-2.5">
                      <div className="grid grid-cols-2 gap-1">
                        {services.map(({ slug, title, short, icon: Icon }) => {
                          const href = `/services/${slug}`;
                          return (
                            <Link
                              key={slug}
                              href={href}
                              className={`group/item flex items-center gap-3.5 rounded-xl p-3 transition-colors hover:bg-brand-50 ${pathname === href ? "bg-brand-50" : ""}`}
                            >
                              <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-paper text-ink transition-colors group-hover/item:border-brand-500 group-hover/item:bg-brand-500 group-hover/item:text-white">
                                <Icon className="size-4" />
                              </span>
                              <span className="min-w-0">
                                <span className={`block text-sm font-semibold ${pathname === href ? "text-brand-700" : "text-ink"}`}>{title}</span>
                                <span className="block truncate text-xs text-muted">{short}</span>
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                      <Link
                        href="/services"
                        className="group/all mt-2 flex items-center justify-between rounded-xl bg-navy-900 px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-navy-800"
                      >
                        Explore all {services.length === 8 ? "eight" : services.length} services
                        <ArrowUpRight className="size-4 text-brand-400 transition-transform group-hover/all:rotate-45" />
                      </Link>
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
    </>
  );
}
