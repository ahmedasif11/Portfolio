"use client";

import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from "react-icons/fa";
import { motion } from "framer-motion";
import Image from "next/image";
import { profile } from "@/data/profile";

export default function ProfileCard() {
  return (
    <motion.div
      initial={{ x: -100 }}
      animate={{ x: 0 }}
      className="lg:sticky lg:top-0 h-auto lg:h-screen flex items-center p-4 sm:p-6 lg:p-8 w-full lg:w-[380px] shrink-0"
    >
      <motion.div
        initial={{ y: -4 }}
        animate={{ y: 4 }}
        transition={{
          duration: 4,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
        className="w-full bg-[var(--background-elevated)] rounded-2xl p-6 sm:p-8 border border-[var(--border)] shadow-xl"
        style={{ boxShadow: "0 20px 25px -5px var(--shadow-color)" }}
      >
        <div className="w-28 h-28 sm:w-32 sm:h-32 lg:w-40 lg:h-40 mx-auto mb-6 rounded-xl overflow-hidden relative ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-[var(--background)]">
          <Image
            src="/profile-image.png"
            alt={profile.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 112px, (max-width: 1024px) 128px, 160px"
            priority
          />
        </div>

        <h1 className="text-xl sm:text-2xl font-bold text-center text-[var(--foreground)] mb-2">
          {profile.name}
        </h1>

        <div className="min-h-[72px] sm:min-h-[80px] lg:min-h-[96px]">
          <TypeAnimation
            sequence={[...profile.typeAnimationSequence]}
            wrapper="div"
            cursor={true}
            repeat={Infinity}
            className="text-center text-[var(--foreground-muted)] text-sm sm:text-base lg:text-lg font-medium mb-6"
          />
        </div>

        <p className="text-center text-[var(--foreground-muted)] text-sm mb-4">
          {profile.location}
        </p>

        <div className="flex justify-center gap-3 sm:gap-4 mb-4">
          <a
            href={profile.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="GitHub"
          >
            <FaGithub className="text-lg sm:text-xl" />
          </a>
          <a
            href={profile.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="LinkedIn"
          >
            <FaLinkedin className="text-lg sm:text-xl" />
          </a>
        </div>

        <div className="flex justify-center items-center gap-2 mb-4 text-sm sm:text-base">
          <FaEnvelope className="text-[var(--accent)] shrink-0" />
          <a
            href={`mailto:${profile.email}`}
            className="text-[var(--foreground-muted)] hover:text-[var(--accent)] transition-colors truncate max-w-full"
          >
            {profile.email}
          </a>
        </div>

        <a
          href={profile.resumeUrl}
          download={profile.resumeDownloadName}
          className="w-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white px-4 py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 min-h-[48px]"
        >
          <FaDownload />
          Download Resume
        </a>
      </motion.div>
    </motion.div>
  );
}
