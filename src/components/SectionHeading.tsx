interface SectionHeadingProps {
  title: string;
  description: string;
}

export default function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <div className="section-heading space-y-4 pb-6">
      <div className="inline-flex items-center gap-3">
        <span className="bullet-line rounded-full"></span>
        <span className="text-sm uppercase tracking-[0.34em] text-slate-400">Section</span>
      </div>
      <div>
        <h2 className="font-semibold text-white">{title}</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">{description}</p>
      </div>
    </div>
  );
}
