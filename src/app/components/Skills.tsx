"use client";

import {
  Box,
  Chrome,
  Code2,
  Figma,
  GitBranch,
  Github,
  Layout,
  Palette,
  Smartphone,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { skillCategories } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import { SkillBadge } from "./SkillBadge";

function VsCodeIcon({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M23.15 2.587 18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z" />
    </svg>
  );
}

const skillIcons: Record<string, LucideIcon | typeof VsCodeIcon> = {
  "HTML & CSS": Palette,
  JavaScript: Code2,
  React: Code2,
  "Next.js": Layout,
  TypeScript: Code2,
  Java: Code2,
  OOP: Box,
  Android: Smartphone,
  Git: GitBranch,
  GitHub: Github,
  "VS Code": VsCodeIcon,
  "Chrome DevTools": Chrome,
  Figma: Figma,
};

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="Tech Stack"
          title="Technical Skills"
          subtitle="Tools I use, with an honest level for each."
        />

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div key={category.category} className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px flex-1 bg-gradient-to-r from-cyan-500/50 to-transparent" />
                <h3 className="text-lg text-cyan-400 text-center">{category.category}</h3>
                <div className="h-px flex-1 bg-gradient-to-l from-cyan-500/50 to-transparent" />
              </div>

              <ul className="space-y-3">
                {category.skills.map((skill, index) => (
                  <li key={skill.name}>
                    <SkillBadge
                      name={skill.name}
                      level={skill.level}
                      icon={skillIcons[skill.name] ?? Code2}
                      index={index}
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
