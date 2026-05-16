import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import { achievementEntries } from "@/data/portfolio";

export default function AchievementsSection() {
  return (
    <AnimatedSection id="achievements" className="mt-16 rounded-[32px] border border-slate-800/80 bg-slate-950/80 p-8 shadow-glow sm:p-10">
      <SectionHeading
        title="Achievements"
        description="Recognitions, contributions, and engineering milestones that demonstrate performance and impact."
      />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {achievementEntries.map((item) => (
          <div key={item.title} className="flex min-h-[180px] flex-col justify-between rounded-[28px] border border-slate-800/70 bg-slate-900/90 p-6 shadow-xl shadow-slate-950/10 transition hover:-translate-y-1 hover:border-slate-700/90 hover:bg-slate-900/95">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Highlight</p>
              <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
            </div>
            <p className="mt-6 text-sm leading-7 text-slate-300">{item.description}</p>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}
