"use client";

import { motion } from "framer-motion";
import type { ExperienceItem as ExperienceItemType } from "@/data/experience";

interface ExperienceItemProps {
  item: ExperienceItemType;
  index: number;
}

export default function ExperienceItem({ item, index }: ExperienceItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="relative pl-6 sm:pl-8 border-l-2 border-[var(--border)] hover:border-[var(--accent)]/50 transition-colors group"
    >
      <div className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full bg-[var(--accent)] group-hover:scale-125 transition-transform" />
      <div className="bg-[var(--background-elevated)] rounded-xl p-4 sm:p-6 border border-[var(--border)] hover:border-[var(--accent)]/30 transition-colors">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
          <h3 className="text-lg sm:text-xl font-semibold text-[var(--foreground)]">
            {item.role}
          </h3>
          <span className="text-sm text-[var(--accent)] font-medium">
            {item.period}
          </span>
        </div>
        <p className="text-[var(--foreground-muted)] font-medium mb-3">
          {item.company}
        </p>
        <p className="text-[var(--foreground-muted)] text-sm sm:text-base mb-4">
          {item.description}
        </p>
        <ul className="space-y-2">
          {item.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-2 text-sm text-[var(--foreground-muted)]"
            >
              <span className="text-[var(--accent)] mt-1.5 shrink-0">•</span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
