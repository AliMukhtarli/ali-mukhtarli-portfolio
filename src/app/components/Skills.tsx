"use client";

import {
  Box,
  Code2,
  GitBranch,
  Layout,
  Palette,
  Smartphone,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { skillCategories } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import { SkillBadge } from "./SkillBadge";

const skillIcons: Record<string, LucideIcon> = {
  "HTML & CSS": Palette,
  JavaScript: Code2,
  React: Code2,
  "Next.js": Layout,
  TypeScript: Code2,
  Figma: Palette,
  Java: Code2,
  OOP: Box,
  Android: Smartphone,
  Swift: Smartphone,
  SwiftUI: Smartphone,
  UIKit: Layout,
  Git: GitBranch,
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
