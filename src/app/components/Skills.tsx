"use client";

import {
  Box,
  Chrome,
  Code2,
  Database,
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

function PythonIcon({ size = 24, className }: { size?: number; className?: string }) {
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
      <path d="M11.9 0c-5.4 0-5.1 2.3-5.1 2.3l.01 2.4h5.2v.7H4.4S.9 5.1.9 10.6c0 5.5 3 5.3 3 5.3h1.8v-2.5s-.1-3 3-3h5.3s2.9 0 2.9-2.8V2.8S16.6 0 11.9 0Zm-2.7 1.7a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM19.1 5.6v2.5s.1 3-3 3h-5.3s-2.9 0-2.9 2.8v4.5s-.1 2.8 4.6 2.8 4.8-2.3 4.8-2.3l-.01-2.4H12v-.7h7.5s3.5.4 3.5-5.1-3-5.3-3-5.3h-1.9Zm-2.6 9.9a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />
    </svg>
  );
}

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

const skillIcons: Record<string, LucideIcon | typeof VsCodeIcon | typeof PythonIcon> = {
  "HTML & CSS": Palette,
  JavaScript: Code2,
  React: Code2,
  "Next.js": Layout,
  TypeScript: Code2,
  Java: Code2,
  OOP: Box,
  Android: Smartphone,
  Python: PythonIcon,
  "SQL / SQLite": Database,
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
