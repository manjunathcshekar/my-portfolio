import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import { experienceEntries } from "@/data/portfolio";

export default function ExperienceSection() {
  return (
    <AnimatedSection id="experience" className="mt-16 rounded-[32px] border border-slate-800/80 bg-slate-950/80 p-8 shadow-glow sm:p-10">
      <SectionHeading
        title="Experience"
        description="Internship and engineering experience with a focus on telecom, embedded systems, AI, and automation."
      />
      <div className="space-y-6">
        {experienceEntries.map((item) => (
          <article
            key={item.company}
            className="group grid gap-6 rounded-[28px] border border-slate-800/70 bg-slate-900/90 p-6 shadow-xl shadow-slate-950/10 transition hover:-translate-y-1 hover:border-slate-700/90 hover:bg-slate-900/95"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-3xl bg-slate-800/80 ring-1 ring-slate-700/70">
                <img src={item.logo} alt={`${item.company} logo`} className="h-full w-full object-contain p-3" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{item.role}</p>
                <h3 className="text-xl font-semibold text-white">{item.company}</h3>
                <div className="mt-2 flex flex-wrap gap-3 text-sm text-slate-400">
                  <span>{item.duration}</span>
                  <span className="inline-flex items-center gap-2">•</span>
                  <span>{item.location}</span>
                </div>
              </div>
            </div>
            <ul className="space-y-3 text-slate-300 pl-3 sm:pl-6">
              {item.impact.map((point) => (
                <li key={point} className="relative before:absolute before:left-0 before:top-1 before:h-1 before:w-1 before:rounded-full before:bg-sky-400 before:content-[''] pl-4">
                  {point}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </AnimatedSection>
  );
}
