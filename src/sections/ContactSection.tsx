"use client";

import { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";

export default function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = formData.get("name")?.toString().trim();
    const message = formData.get("message")?.toString().trim();
    const subject = encodeURIComponent("Portfolio inquiry from " + (name || "visitor"));
    const body = encodeURIComponent(message || "Hello, I'd like to connect.");

    if (!name || !message) {
      setStatus("error");
      return;
    }

    window.location.href = `mailto:manjunathc349@gmail.com?subject=${subject}&body=${body}`;
    setStatus("sent");
  };

  return (
    <AnimatedSection id="contact" className="mt-16 rounded-[32px] border border-slate-800/80 bg-slate-950/80 p-8 shadow-glow sm:p-10">
      <SectionHeading
        title="Contact"
        description="Reach out for full-stack engineering, AI/ML, telecom, embedded systems, or hardware integration opportunities."
      />
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[28px] border border-slate-800/70 bg-slate-900/90 p-8 shadow-xl shadow-slate-950/10">
          <p className="text-slate-300">
            Interested in collaborating or discussing engineering opportunities? Send a focused note about your project and I’ll respond promptly.
          </p>
          <div className="mt-8 space-y-6 text-sm text-slate-300">
            <div className="rounded-3xl bg-slate-950/80 p-5 ring-1 ring-slate-700/60">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Email</p>
              <p className="mt-2 text-base text-white">manjunathc349@gmail.com</p>
            </div>
            <div className="rounded-3xl bg-slate-950/80 p-5 ring-1 ring-slate-700/60">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Available for</p>
              <p className="mt-2 text-base text-white">Internships, product engineering, AI systems, embedded hardware integration.</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 rounded-[28px] border border-slate-800/70 bg-slate-900/90 p-8 shadow-xl shadow-slate-950/10">
          <label className="block text-sm font-medium text-slate-200">
            Name / Email
            <input
              name="name"
              type="text"
              placeholder="Your name or email"
              className="mt-3 w-full rounded-3xl border border-slate-700/70 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400/80"
              required
            />
          </label>
          <label className="block text-sm font-medium text-slate-200">
            Message
            <textarea
              name="message"
              rows={5}
              placeholder="Tell me about your idea or opportunity"
              className="mt-3 w-full rounded-3xl border border-slate-700/70 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400/80"
              required
            />
          </label>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
          >
            Send message
          </button>
          {status === "sent" ? (
            <p className="text-sm text-emerald-300">Preparing your email client...</p>
          ) : status === "error" ? (
            <p className="text-sm text-rose-300">Please complete both fields before sending.</p>
          ) : null}
        </form>
      </div>
    </AnimatedSection>
  );
}
