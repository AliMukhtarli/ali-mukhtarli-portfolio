"use client";

import { Briefcase, Code2, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { about } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

const icons = [Briefcase, MapPin, Code2];

function HighlightValue({ value }: { value: string }) {
  const parts = value.split(" | ");
  if (parts.length === 2) {
    return (
      <div className="text-white text-sm lg:text-[15px] xl:text-base lg:whitespace-nowrap">
        <span>{parts[0]}</span>
        <span className="hidden lg:inline"> | </span>
        <br className="lg:hidden" />
        <span>{parts[1]}</span>
      </div>
    );
  }

  return <div className="text-white text-sm lg:text-[15px] xl:text-base whitespace-nowrap">{value}</div>;
}

export function About() {
  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <SectionHeader label={about.label} title={about.title} subtitle={about.subtitle} />

        <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] gap-12 items-start">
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
            className="grid grid-cols-1 gap-4"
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
                  className="bg-white/5 md:backdrop-blur-sm border border-white/10 rounded-xl px-5 py-5 hover:border-cyan-500/30 transition-[border-color,box-shadow] duration-300"
                >
                  <Icon className="text-cyan-400 mb-3" size={24} aria-hidden="true" />
                  <div className="text-sm text-gray-400 mb-1">{item.label}</div>
                  <HighlightValue value={item.value} />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
