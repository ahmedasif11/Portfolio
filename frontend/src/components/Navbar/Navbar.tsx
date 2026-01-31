"use client";

import { useState, useEffect } from "react";
import { SECTIONS, NAV_LABELS, NAV_ICONS } from "@/data/navConfig";
import { ThemeToggle } from "../common";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("about");
  const [lastScrollY, setLastScrollY] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      for (const section of SECTIONS) {
        const element = document.getElementById(section);
        if (element && element.getBoundingClientRect().top <= 150) {
          setActiveSection(section);
        }
      }

      const currentScrollY = window.scrollY;
      setVisible(currentScrollY <= lastScrollY);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const getSectionLabel = (section: (typeof SECTIONS)[number]) => {
    if (section === "technologies") return "Tech";
    if (section === "experience") return "Exp";
    return NAV_LABELS[section];
  };

  return (
    <nav
      className={`lg:fixed lg:top-1/2 lg:right-4 lg:-translate-y-1/2 z-50 transition-transform duration-300 ${visible ? "translate-y-0" : "-translate-y-full"}`}
    >
      {/* Mobile */}
      <div className="lg:hidden bg-[var(--background-elevated)]/95 backdrop-blur-sm border-b border-[var(--border)] px-2 py-3 safe-area-pb">
        <div className="flex items-center justify-between gap-2">
          <div className="flex justify-center gap-2 sm:gap-4 flex-1 overflow-x-auto scrollbar-hide py-1">
            {SECTIONS.map((section) => {
              const Icon = NAV_ICONS[section];
              const isActive = activeSection === section;
              return (
                <a
                  key={section}
                  href={`#${section}`}
                  className={`flex flex-col items-center gap-1 min-w-[56px] sm:min-w-[64px] p-2 sm:p-3 rounded-xl transition-all ${
                    isActive
                      ? "bg-[var(--accent-muted)] text-[var(--accent)]"
                      : "text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--background)]"
                  }`}
                  aria-label={NAV_LABELS[section]}
                >
                  <Icon className="text-lg sm:text-xl" />
                  <span className="text-[10px] sm:text-xs font-medium truncate w-full text-center">
                    {getSectionLabel(section)}
                  </span>
                </a>
              );
            })}
          </div>
          <ThemeToggle />
        </div>
      </div>

      {/* Desktop */}
      <div
        className="hidden lg:flex flex-col gap-3 p-2 bg-[var(--background-elevated)]/95 backdrop-blur-sm rounded-2xl border border-[var(--border)] shadow-xl"
        style={{ boxShadow: "0 20px 25px -5px var(--shadow-color)" }}
      >
        <ThemeToggle />
        {SECTIONS.map((section) => {
          const Icon = NAV_ICONS[section];
          const isActive = activeSection === section;
          return (
            <a
              key={section}
              href={`#${section}`}
              className={`p-3 rounded-xl transition-all relative group min-w-[48px] min-h-[48px] flex items-center justify-center ${
                isActive
                  ? "bg-[var(--accent-muted)] text-[var(--accent)]"
                  : "text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--background)]"
              }`}
              aria-label={NAV_LABELS[section]}
            >
              <Icon className="text-xl" />
              <span className="absolute right-full top-1/2 -translate-y-1/2 mr-3 bg-[var(--background-elevated)] border border-[var(--border)] text-[var(--foreground)] text-sm px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg">
                {NAV_LABELS[section]}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
