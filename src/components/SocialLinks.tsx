import { Github, Linkedin, Mail } from "lucide-react";

const items = [
  {
    label: "GitHub",
    href: "https://github.com/manjunathcshekar",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/manjunath-c-shekar-51341a2a3/",
    icon: Linkedin,
  },
  {
    label: "Email",
    href: "mailto:manjunathc349@gmail.com",
    icon: Mail,
  },
];

export default function SocialLinks() {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {items.map((item) => {
        const Icon = item.icon;
        if (item.label === "Email") {
          return (
            <div
              key={item.label}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-700/70 bg-slate-950/80 px-4 py-3 text-sm font-medium text-slate-200"
            >
              <Icon size={16} />
              <span className="select-all">{item.href.replace("mailto:", "")}</span>
            </div>
          );
        }

        return (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-700/70 bg-slate-950/80 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-500/80 hover:bg-slate-900/95"
          >
            <Icon size={16} />
            {item.label}
          </a>
        );
      })}
    </div>
  );
}
