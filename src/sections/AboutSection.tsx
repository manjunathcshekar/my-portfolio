import AnimatedSection from "@/components/AnimatedSection";
import SectionHeading from "@/components/SectionHeading";

export default function AboutSection() {
  return (
    <AnimatedSection id="about" className="mt-16 rounded-[32px] border border-slate-800/80 bg-slate-950/80 p-8 shadow-glow sm:p-10">
      <SectionHeading
        title="About Me"
        description="I combine software engineering, AI research, networking, and embedded systems to build products that are intelligent, reliable, and scalable."
      />
      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:items-start">
        <div className="space-y-6 text-slate-300">
          <p>
            I’m a software engineer with a strong foundation in electronics, telecommunications, and AI-driven systems. My experience spans internships in 5G engineering, robotics automation, and PLC-based industrial controls.
          </p>
          <p>
            I enjoy developing clean architecture for full-stack systems, optimizing firmware for embedded products, and using machine learning to solve complex signal and sensor problems. I believe great engineering is built on thoughtful design, efficient execution, and strong collaboration.
          </p>
          <p>
            I’m currently focused on building modern solutions for connected devices, telecom systems, and software-defined hardware workflows, while also strengthening my ability to deliver polished experiences for product teams.
          </p>
        </div>

        <div className="space-y-4 rounded-[28px] border border-slate-700/70 bg-slate-900/80 p-6 text-sm text-slate-300 shadow-xl shadow-slate-950/20">
          <div className="space-y-2">
            <p className="uppercase tracking-[0.24em] text-slate-400">Core strengths</p>
            <ul className="space-y-2 pl-4 text-slate-200">
              <li>System architecture for software + hardware workflows</li>
              <li>AI/ML modeling and applied data science</li>
              <li>Telecom automation and protocol validation</li>
              <li>Embedded firmware, IoT telemetry, and sensor systems</li>
            </ul>
          </div>
          <div className="space-y-2">
            <p className="uppercase tracking-[0.24em] text-slate-400">What I bring</p>
            <ul className="space-y-2 pl-4 text-slate-200">
              <li>Clean code and production-grade modularity</li>
              <li>High-quality documentation and process discipline</li>
              <li>Fast prototype delivery with long-term maintainability</li>
              <li>Team collaboration with engineering rigour</li>
            </ul>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
