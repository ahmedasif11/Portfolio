"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import type { TechItem } from "@/data/techStack";

interface TechCardProps extends TechItem {}

export default function TechCard({ img, name, description }: TechCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group p-4 sm:p-5 rounded-xl bg-[var(--background-elevated)] border border-[var(--border)] hover:border-[var(--accent)]/50 transition-all duration-300 flex items-center gap-4 min-h-[80px]"
    >
      <div
        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-300 ${
          isHovered ? "bg-[var(--accent-muted)]" : "bg-[var(--background)]"
        }`}
      >
        <Image
          src={img}
          alt={name}
          width={32}
          height={32}
          className={`transition duration-300 shrink-0 w-8 h-8 sm:w-9 sm:h-9 object-contain ${
            isHovered ? "grayscale-0 opacity-100" : "grayscale opacity-80"
          }`}
        />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="text-base sm:text-lg font-semibold text-[var(--foreground)] truncate">
          {name}
        </h3>
        <p className="text-sm text-[var(--foreground-muted)] line-clamp-2">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
