import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import { certificationEntries } from "@/data/portfolio";

export default function CertificationsSection() {
  return (
    <AnimatedSection id="certifications" className="mt-16 rounded-[32px] border border-slate-800/80 bg-slate-950/80 p-8 shadow-glow sm:p-10">
      <SectionHeading
        title="Certifications"
        description="Verified certifications that reinforce skills in networking, AI, and embedded systems."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {certificationEntries.map((item) => (
          <div key={item.title} className="rounded-[28px] border border-slate-800/70 bg-slate-900/90 p-6 shadow-xl shadow-slate-950/10 transition hover:-translate-y-1 hover:border-slate-700/90">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">{item.badge}</p>
            <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
            <p className="mt-3 text-sm text-slate-300">{item.issuer}</p>
            <div className="mt-5 inline-flex items-center rounded-full bg-slate-950/80 px-3 py-2 text-xs uppercase tracking-[0.24em] text-slate-300">
              {item.year}
            </div>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}
