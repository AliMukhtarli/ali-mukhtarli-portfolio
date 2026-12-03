"use client";

import { Briefcase, Code2, GraduationCap, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { about } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

const icons = [Briefcase, MapPin, Code2, GraduationCap];

export function About() {
  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <SectionHeader label={about.label} title={about.title} subtitle={about.subtitle} />

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {about.paragraphs.map((paragraph) => (
              <div key={paragraph} className="relative pl-6 border-l-2 border-cyan-500/30">
                <p className="text-gray-300 leading-relaxed">{paragraph}</p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            {about.highlights.map((item, index) => {
              const Icon = icons[index] ?? Briefcase;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-all ${
                    item.wide ? "col-span-2" : ""
                  }`}
                >
                  <Icon className="text-cyan-400 mb-3" size={24} aria-hidden="true" />
                  <div className="text-sm text-gray-400 mb-1">{item.label}</div>
                  <div className="text-white">{item.value}</div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
