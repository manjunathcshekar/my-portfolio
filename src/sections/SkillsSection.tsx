import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";
import { skillCategories } from "@/data/portfolio";

function SkillBar({ name, level }: { name: string; level: number }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm text-slate-200">
        <span>{name}</span>
        <span>{level}%</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-slate-800/80">
        <div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-sky-400" style={{ width: `${level}%` }} />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  return (
    <AnimatedSection id="skills" className="mt-16 rounded-[32px] border border-slate-800/80 bg-slate-950/80 p-8 shadow-glow sm:p-10">
      <SectionHeading
        title="Skills"
        description="A strong technical toolkit across software, machine learning, networking, embedded systems, and hardware engineering."
      />
      <div className="grid gap-6 xl:grid-cols-2">
        {skillCategories.map((category) => (
          <div key={category.category} className="rounded-[28px] border border-slate-800/70 bg-slate-900/90 p-6 shadow-inner shadow-slate-950/20">
            <h3 className="text-lg font-semibold text-white">{category.category}</h3>
            <div className="mt-5 space-y-4">
              {category.skills.map((skill) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}
