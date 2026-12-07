"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CircleCheck } from "lucide-react";
import { services } from "@/lib/data";

const inputCls =
  "w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink outline-none transition-all placeholder:text-muted/70 focus:border-brand-400 focus:bg-white focus:ring-4 focus:ring-brand-100";

function Field({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-muted">{label}</span>
      {children}
    </label>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 1200));
    form.reset();
    setStatus("sent");
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name *">
          <input name="name" required placeholder="Jane Doe" className={inputCls} />
        </Field>
        <Field label="Email address *">
          <input name="email" type="email" required placeholder="jane@company.com" className={inputCls} />
        </Field>
        <Field label="Company / Organisation">
          <input name="company" placeholder="Acme Inc." className={inputCls} />
        </Field>
        <Field label="Service of interest">
          <select name="service" defaultValue="" className={`${inputCls} appearance-none`}>
            <option value="" disabled>Select a service</option>
            {services.map((s) => (
              <option key={s.slug}>{s.title}</option>
            ))}
            <option>Not sure yet</option>
          </select>
        </Field>
        <Field label="Budget range">
          <select name="budget" defaultValue="" className={`${inputCls} appearance-none`}>
            <option value="" disabled>Select a range</option>
            <option>Under $1,000</option>
            <option>$1,000 – $5,000</option>
            <option>$5,000 – $15,000</option>
            <option>$15,000+</option>
          </select>
        </Field>
        <Field label="Timeline">
          <select name="timeline" defaultValue="" className={`${inputCls} appearance-none`}>
            <option value="" disabled>When do you need it?</option>
            <option>ASAP</option>
            <option>1 – 3 months</option>
            <option>3 – 6 months</option>
            <option>Flexible</option>
          </select>
        </Field>
      </div>
      <Field label="Project details *">
        <textarea name="message" required rows={5} placeholder="Tell us about your goals, audience and what success looks like..." className={`${inputCls} resize-y`} />
      </Field>

      <label className="flex items-start gap-3 text-xs text-muted">
        <input type="checkbox" required className="mt-0.5 size-4 rounded border-line accent-brand-500" />
        I agree to be contacted about my enquiry and understand my details are handled under the privacy policy.
      </label>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-muted">We reply within 24 hours on business days.</p>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          disabled={status === "sending"}
          className="group inline-flex items-center gap-3 rounded-full bg-navy-900 py-2.5 pl-5 pr-2.5 text-sm font-semibold text-white shadow-lg shadow-navy-900/20 disabled:opacity-70"
        >
          {status === "sending" ? "Sending..." : "Send message"}
          <span className="grid size-7 place-items-center rounded-full bg-brand-500 transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight className="size-3.5" />
          </span>
        </motion.button>
      </div>

      <AnimatePresence>
        {status === "sent" && (
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700"
          >
            <CircleCheck className="size-5" /> Thank you! Your message has been sent. We&apos;ll get back to you soon.
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
