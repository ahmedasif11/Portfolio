"use client";

import { motion } from "framer-motion";
import { FaCode } from "react-icons/fa";
import type { Project } from "@/data/projects";
import { ProjectImage, ProjectPlaceholder } from "../common";

interface ProjectCardProps {
  project: Project;
  onSelect: () => void;
}

export default function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative text-left block rounded-xl overflow-hidden bg-[var(--background-elevated)] border border-[var(--border)] hover:border-[var(--accent)]/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 focus:ring-offset-[var(--background)]"
    >
      {project.image ? (
        <div className="relative w-full aspect-video sm:aspect-[4/3] overflow-hidden">
          <ProjectImage
            src={project.image}
            alt={project.title}
            title={project.title}
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, 50vw"
          />
        </div>
      ) : (
        <div className="relative w-full aspect-video sm:aspect-[4/3] overflow-hidden">
          <ProjectPlaceholder title={project.title} />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 pointer-events-none z-10">
        <span className="px-4 py-2 rounded-lg bg-[var(--accent)] text-white font-medium text-sm flex items-center gap-2">
          <FaCode />
          View Details
        </span>
      </div>
      <div className="relative p-4 sm:p-5">
        <h3 className="text-lg sm:text-xl font-semibold text-[var(--foreground)] mb-2 group-hover:text-[var(--accent)] transition-colors">
          {project.title}
        </h3>
        <p className="text-sm sm:text-base text-[var(--foreground-muted)] line-clamp-2">
          {project.description}
        </p>
      </div>
    </motion.button>
  );
}
