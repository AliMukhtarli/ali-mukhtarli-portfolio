"use client";

import { Award } from "lucide-react";
import { motion } from "motion/react";
import { certificates } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function Certificates() {
  return (
    <section id="certificates" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="Recognition"
          title="Certificates"
          subtitle="Informatics challenges and course participation."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {certificates.map((certificate, index) => (
            <motion.article
              key={certificate.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.45 }}
              whileHover={{ y: -4 }}
              className="bg-white/5 md:backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-all"
            >
              <Award className="text-cyan-400 mb-4" size={28} aria-hidden="true" />
              <h3 className="text-xl text-white mb-2">{certificate.title}</h3>
              <p className="text-gray-400 leading-relaxed">{certificate.detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
