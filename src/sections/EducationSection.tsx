import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import { educationEntries } from "@/data/portfolio";

export default function EducationSection() {
  return (
    <AnimatedSection id="education" className="mt-16 rounded-[32px] border border-slate-800/80 bg-slate-950/80 p-8 shadow-glow sm:p-10">
      <SectionHeading
        title="Education"
        description="Formal academic training that supports an engineering career in software, embedded systems, and telecommunications."
      />
      <div className="space-y-6">
        {educationEntries.map((item) => (
          <article key={item.institution} className="grid gap-6 rounded-[28px] border border-slate-800/70 bg-slate-900/90 p-6 shadow-xl shadow-slate-950/10 sm:grid-cols-[auto_1fr] sm:items-center">
            <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-3xl bg-slate-800/80 ring-1 ring-slate-700/70">
              <img src={item.logo} alt={`${item.institution} logo`} className="h-full w-full object-contain p-3" />
            </div>
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-400">
                <span className="rounded-full border border-slate-700/60 bg-slate-950/90 px-3 py-1">{item.duration}</span>
                <span>{item.location}</span>
              </div>
              <h3 className="text-xl font-semibold text-white">{item.institution}</h3>
              <p className="text-sm text-slate-300">{item.degree}</p>
              <p className="text-sm leading-7 text-slate-400">{item.note}</p>
            </div>
          </article>
        ))}
      </div>
    </AnimatedSection>
  );
}
