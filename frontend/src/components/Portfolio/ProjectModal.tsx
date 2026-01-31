"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { FaTimes, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import type { Project } from "@/data/projects";
import { isPlaceholderLink } from "@/utils/helpers";
import { ProjectImage, ProjectPlaceholder } from "../common";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const hasLiveLink = !isPlaceholderLink(project.liveLink);
  const hasCodeLink = !isPlaceholderLink(project.codeLink);
  const hasAnyLink = hasLiveLink || hasCodeLink;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="absolute inset-0 backdrop-blur-sm"
        style={{ backgroundColor: "var(--modal-backdrop)" }}
        aria-hidden
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[var(--background-elevated)] border border-[var(--border)] shadow-2xl"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[var(--background)] border border-[var(--border)] text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:border-[var(--accent)]/50 transition-all"
          aria-label="Close modal"
        >
          <FaTimes className="text-lg" />
        </button>

        {project.image ? (
          <div className="relative w-full aspect-video sm:aspect-[16/10]">
            <ProjectImage
              src={project.image}
              alt={project.title}
              title={project.title}
              className="object-cover rounded-t-2xl"
            />
          </div>
        ) : (
          <ProjectPlaceholder title={project.title} />
        )}

        <div className="p-6 sm:p-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] mb-2">
            {project.title}
          </h2>
          <p className="text-[var(--foreground-muted)] mb-4 sm:mb-6">
            {project.description}
          </p>

          {project.tech.length > 0 && (
            <div className="mb-6">
              <h4 className="text-sm font-medium text-[var(--foreground-muted)] mb-2">
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 text-sm rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--foreground-muted)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {hasAnyLink ? (
            <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
              {hasLiveLink ? (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-medium transition-colors min-h-[48px]"
                >
                  <FaExternalLinkAlt />
                  Live Preview
                </a>
              ) : (
                <span className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[var(--background)] border border-[var(--border)] text-[var(--foreground-muted)] min-h-[48px]">
                  <FaExternalLinkAlt />
                  Live Preview <span className="text-xs italic">(Coming soon)</span>
                </span>
              )}
              {hasCodeLink && (
                <a
                  href={project.codeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--accent)] hover:text-[var(--accent)] font-medium transition-colors min-h-[48px]"
                >
                  <FaGithub />
                  View Code
                </a>
              )}
            </div>
          ) : (
            <p className="text-sm text-[var(--foreground-muted)]/80 italic">
              Demo and code links coming soon.
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
