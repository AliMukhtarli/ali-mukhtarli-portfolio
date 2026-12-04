"use client";

import { motion } from "motion/react";
import { languages } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

const levelClass: Record<string, string> = {
  Native: "text-green-400",
  Bilingual: "text-cyan-400",
  Intermediate: "text-cyan-400",
  Elementary: "text-yellow-400",
};

export function Languages() {
  return (
    <section id="languages" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeader label="Languages" title="Languages" subtitle="Azerbaijani, Turkish, English, and Russian." />

        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {languages.map((language, index) => (
            <motion.li
              key={language.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              className="bg-white/5 md:backdrop-blur-sm border border-white/10 rounded-xl px-5 py-6 hover:border-cyan-500/30 transition-all"
            >
              <div className="text-white text-lg">{language.name}</div>
              <div className={`text-sm mt-1 ${levelClass[language.level] ?? "text-gray-400"}`}>
                {language.level}
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
