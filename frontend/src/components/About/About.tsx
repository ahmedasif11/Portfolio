"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { profile } from "@/data/profile";

export default function About() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, margin: "-50px" }}
      className="py-6 sm:py-8 lg:py-10"
      id="about"
    >
      <div className="max-w-3xl">
        <p className="text-[var(--accent)] font-medium text-sm sm:text-base mb-2 sm:mb-3">
          Hi, I&apos;m Ahmed
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 sm:mb-6">
          <span className="text-[var(--foreground)]">{profile.title}</span>
        </h1>
        <div className="text-[var(--foreground-muted)] max-w-2xl text-base sm:text-lg leading-relaxed">
          <TypeAnimation
            sequence={[profile.aboutText, 1000]}
            wrapper="p"
            cursor={false}
            speed={70}
          />
        </div>
      </div>
    </motion.section>
  );
}
