"use client";

import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";
import { motion } from "motion/react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectCardProps extends ProjectItem {
  index: number;
}

export function ProjectCard({
  title,
  description,
  image,
  imageAlt,
  imageFit = "cover",
  imagePosition = "center",
  imageFrame = "video",
  tags,
  sourceUrl,
  liveUrl,
  index,
}: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      whileHover={{ y: -8, transition: { duration: 0.2, delay: 0 } }}
      className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:border-cyan-500/30 hover:shadow-xl hover:shadow-cyan-500/10 transition-[border-color,box-shadow] duration-300"
    >
      <div
        className={`relative overflow-hidden bg-[#0c1218] ${
          imageFrame === "wide" ? "aspect-[1893/879]" : "aspect-video"
        }`}
      >
        {image ? (
          <Image
            src={image}
            alt={imageAlt ?? `${title} screenshot`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
              imageFit === "contain"
                ? "object-contain p-3"
                : imagePosition === "left"
                  ? "object-cover object-left-top"
                  : "object-cover"
            }`}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/15 to-purple-500/10 flex items-end p-6">
            <span className="text-2xl text-white/80">{title}</span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          {liveUrl ? (
            <motion.a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-12 h-12 flex items-center justify-center bg-cyan-500 hover:bg-cyan-600 rounded-full transition-colors"
              aria-label={`Open live demo of ${title}`}
            >
              <ExternalLink size={20} aria-hidden="true" />
            </motion.a>
          ) : null}
          <motion.a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full transition-colors"
            aria-label={`View ${title} source on GitHub`}
          >
            <Github size={20} aria-hidden="true" />
          </motion.a>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <h3 className="text-xl text-white group-hover:text-cyan-400 transition-colors">{title}</h3>
        <p className="text-gray-400 leading-relaxed">{description}</p>

        <ul className="flex flex-wrap gap-2 pt-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="px-3 py-1 bg-white/5 border border-white/10 text-gray-400 text-sm rounded-md"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-4 pt-2">
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors text-sm"
            >
              <ExternalLink size={16} aria-hidden="true" />
              Live Demo
            </a>
          ) : null}
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors text-sm"
          >
            <Github size={16} aria-hidden="true" />
            GitHub
          </a>
        </div>
      </div>
    </motion.article>
  );
}
