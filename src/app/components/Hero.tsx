"use client";

import Image from "next/image";
import { ArrowRight, Download, Github, Linkedin, Mail, Phone } from "lucide-react";
import { motion } from "motion/react";
import { hero, personal } from "@/data/portfolio";

const socialLinks = [
  { icon: Github, href: personal.github, label: "GitHub" },
  { icon: Linkedin, href: personal.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${personal.email}`, label: "Email" },
  { icon: Phone, href: personal.phoneHref, label: "Phone" },
];

export function Hero() {
  const handleSmoothScroll = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-24 pb-16 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-x-12 gap-y-8 md:gap-y-6 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center md:justify-start md:col-start-1 md:row-start-1"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400"
          >
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
            <span>{hero.greeting}</span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative flex items-center justify-center md:col-start-2 md:row-start-1 md:row-span-2"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-64 h-80 sm:w-72 sm:h-96 lg:w-80 lg:h-[28rem]"
          >
            <div className="absolute -inset-4 rounded-[2rem] border border-cyan-500/20" aria-hidden="true" />
            <div className="absolute -inset-8 rounded-[2.5rem] border border-cyan-500/10 hidden sm:block" aria-hidden="true" />
            <div className="relative w-full h-full overflow-hidden rounded-[1.75rem] border border-white/10 shadow-2xl shadow-cyan-500/10 bg-white/5">
              <Image
                src={personal.photo}
                alt={personal.photoAlt}
                fill
                priority
                sizes="(max-width: 768px) 256px, 320px"
                className="object-cover object-[center_18%]"
              />
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6 text-center md:text-left md:col-start-1 md:row-start-2"
        >
          <div className="space-y-4">
            <h1 className="text-2xl sm:text-5xl xl:text-6xl tracking-tight font-semibold leading-tight md:leading-[1.08]">
              {hero.line1}
              <span className="block text-cyan-400 mt-2">{hero.line2}</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-lg mx-auto md:mx-0 leading-relaxed">{hero.summary}</p>
          </div>

          <div className="flex flex-col items-center justify-center gap-3 pt-2 md:flex-row md:flex-wrap md:justify-start md:gap-4 md:pt-4">
            <motion.a
              href={personal.cvHref}
              download={personal.cvFileName}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex w-full md:w-auto items-center justify-center gap-2 px-6 py-3.5 md:py-3 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg transition-colors"
            >
              <Download size={18} aria-hidden="true" />
              Download CV
            </motion.a>

            <motion.a
              href="#contact"
              onClick={(event) => handleSmoothScroll(event, "#contact")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex w-full md:w-auto items-center justify-center gap-2 px-6 py-3.5 md:py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors"
            >
              Contact Me
              <ArrowRight size={18} aria-hidden="true" />
            </motion.a>
          </div>

          <div className="flex justify-center gap-4 pt-2 md:justify-start md:pt-6">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ y: -4 }}
                className="w-12 h-12 flex items-center justify-center bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-500/50 rounded-lg transition-all"
                aria-label={social.label}
              >
                <social.icon size={20} className="text-gray-400" aria-hidden="true" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block"
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center pt-2"
        >
          <div className="w-1.5 h-3 bg-cyan-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
