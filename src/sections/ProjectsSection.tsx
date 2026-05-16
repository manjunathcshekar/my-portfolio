"use client";

import { useMemo, useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import { projectEntries } from "@/data/portfolio";

const categories = ["All", "Software", "AI/ML", "Networking", "Embedded Systems", "VLSI"];

export default function ProjectsSection() {
  const [active, setActive] = useState("All");
  const projects = useMemo(
    () => (active === "All" ? projectEntries : projectEntries.filter((item) => item.category === active)),
    [active]
  );

  return (
    <AnimatedSection id="projects" className="mt-16 rounded-[32px] border border-slate-800/80 bg-slate-950/80 p-8 shadow-glow sm:p-10">
      <SectionHeading
        title="Projects"
        description="Premium project showcases across software, AI, telecom, embedded systems, and VLSI."
      />

      <div className="mb-8 flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              active === category
                ? "bg-gradient-to-r from-violet-500 to-sky-400 text-slate-950"
                : "border border-slate-700/70 bg-slate-900/80 text-slate-300 hover:border-slate-500/80 hover:bg-slate-900/95"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        {projects.map((project) => (
          <article key={project.title} className="group overflow-hidden rounded-[28px] border border-slate-800/70 bg-slate-900/90 p-6 shadow-xl shadow-slate-950/10 transition hover:-translate-y-1 hover:border-slate-700/90 hover:bg-slate-900/95">
            <div className="flex items-center justify-between gap-4 sm:gap-6">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-sky-300">{project.category}</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">{project.title}</h3>
              </div>
              <span className="rounded-full bg-slate-800/80 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-300">
                {project.highlight ?? "Featured"}
              </span>
            </div>
            <p className="mt-5 text-slate-300">{project.summary}</p>
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              <div>
                <h4 className="text-sm font-semibold text-slate-100">Problem</h4>
                <p className="mt-2 text-sm leading-7 text-slate-400">{project.problem}</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-100">Tech stack</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span key={item} className="rounded-full bg-slate-800/80 px-3 py-1 text-xs text-slate-300">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-5 rounded-3xl bg-slate-950/80 p-4 text-sm text-slate-300 ring-1 ring-slate-700/60">
              <p className="font-medium text-slate-100">Key features</p>
              <ul className="mt-3 space-y-2 pl-4 text-slate-300">
                {project.features.map((feature) => (
                  <li key={feature} className="list-disc">{feature}</li>
                ))}
              </ul>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-slate-900/95 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-800/90"
                >
                  View on GitHub
                </a>
              ) : null}
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500/80 hover:bg-slate-900/95"
                >
                  View Demo
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </AnimatedSection>
  );
}
