"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import SocialLinks from "@/components/SocialLinks";

const roles = [
  "Software Engineering",
  "AI / ML",
  "Networking & Telecom",
  "Embedded Systems",
  "VLSI + IoT",
];

export default function HeroSection() {
  const [text, setText] = useState(roles[0]);
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [blink, setBlink] = useState(true);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setBlink((prev) => !prev), 500);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const delay = deleting ? 80 : 120;
    const timeout = setTimeout(() => {
      const currentRole = roles[index];
      if (!deleting && subIndex <= currentRole.length) {
        setText(currentRole.slice(0, subIndex));
        setSubIndex((prev) => prev + 1);
      }
      if (deleting && subIndex >= 0) {
        setText(currentRole.slice(0, subIndex));
        setSubIndex((prev) => prev - 1);
      }
      if (subIndex === currentRole.length + 1 && !deleting) {
        setDeleting(true);
      }
      if (deleting && subIndex === 0) {
        setDeleting(false);
        setIndex((prev) => (prev + 1) % roles.length);
      }
    }, delay);
    return () => clearTimeout(timeout);
  }, [subIndex, deleting, index]);

  return (
    <AnimatedSection id="home" className="relative overflow-hidden rounded-[32px] border border-slate-700/50 bg-slate-950/80 p-6 shadow-glow sm:p-10">
      <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.16),_transparent_36%)] blur-3xl" />
      <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-3 rounded-full bg-slate-900/90 px-4 py-2 text-sm text-slate-300 ring-1 ring-slate-500/20">
            <span className="h-2.5 w-2.5 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(124,58,237,0.45)]" />
            Building premium systems across software, hardware, and intelligent networks.
          </div>

          <div className="space-y-5">
            <p className="text-sm uppercase tracking-[0.36em] text-slate-400">Hello, I’m</p>
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Manjunath C Shekar — Engineering software, AI systems, and embedded products that scale.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              I design and build modern intelligence for connected systems, focusing on software architecture, telecom automation, embedded integration, and next-gen hardware-aware engineering.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-violet-500/15 transition hover:scale-[1.01]"
            >
              View Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/80 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-500/80 hover:bg-slate-800/90"
            >
              Let’s connect
            </a>
          </div>

          <div className="mt-4 rounded-3xl bg-slate-900/80 p-5 ring-1 ring-slate-700/40">
            <p className="text-sm text-slate-500">Current focus</p>
            <div className="mt-3 flex items-center gap-3 text-2xl font-semibold text-white">
              <span>{text}</span>
              <span className={`${blink ? "opacity-100" : "opacity-0"}`}>|</span>
            </div>
          </div>

          <SocialLinks />
        </div>

        <div className="relative isolate overflow-hidden rounded-[32px] border border-slate-700/60 bg-gradient-to-br from-slate-900/80 to-slate-950/90 p-6 shadow-2xl shadow-slate-950/40 sm:p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.16),_transparent_20%)]" />
          <div className="relative flex h-full min-h-[360px] items-center justify-center rounded-[28px] bg-slate-950/90 p-4">
            <Image
              src="/assets/images/me.png"
              alt="Portrait of Manjunath C Shekar"
              width={420}
              height={420}
              className="h-80 w-80 rounded-[28px] object-cover object-center shadow-[0_30px_120px_rgba(15,23,42,0.45)]"
              priority
            />
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
