"use client";

import { FaArrowUp, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import { footerLinks } from "@/data/footer";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background-elevated)]/50 py-8 sm:py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 sm:gap-8">
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 flex-wrap justify-center">
            <a
              href={`mailto:${footerLinks.email}`}
              className="flex items-center gap-2 text-[var(--foreground-muted)] hover:text-[var(--accent)] transition-colors"
            >
              <FaEnvelope className="shrink-0" />
              <span className="text-sm sm:text-base break-all">{footerLinks.email}</span>
            </a>
            <span className="hidden sm:inline text-[var(--border)]">|</span>
            <span className="flex items-center gap-2 text-[var(--foreground-muted)] text-sm sm:text-base">
              <FaMapMarkerAlt className="shrink-0" />
              {footerLinks.location}
            </span>
            <span className="hidden sm:inline text-[var(--border)]">|</span>
            <a
              href={`tel:${footerLinks.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 text-[var(--foreground-muted)] hover:text-[var(--accent)] transition-colors"
            >
              <FaPhone className="shrink-0" />
              <span className="text-sm sm:text-base">{footerLinks.phone}</span>
            </a>
          </div>

          <button
            onClick={scrollToTop}
            type="button"
            className="flex items-center justify-center w-12 h-12 rounded-full bg-[var(--background)] border border-[var(--border)] text-[var(--foreground-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)]/50 transition-all"
            aria-label="Scroll to top"
            suppressHydrationWarning
          >
            <FaArrowUp />
          </button>
        </div>

        <p
          className="text-center text-[var(--foreground-muted)] text-sm mt-6 sm:mt-8"
          suppressHydrationWarning
        >
          &copy; {new Date().getFullYear()} {footerLinks.copyrightName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
