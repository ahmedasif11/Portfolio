import { FaUser, FaBriefcase, FaToolbox, FaFolder, FaComment } from "react-icons/fa";
import type { IconType } from "react-icons";

export const SECTIONS = ["about", "experience", "technologies", "portfolio", "contact"] as const;

export const NAV_LABELS: Record<(typeof SECTIONS)[number], string> = {
  about: "About",
  experience: "Experience",
  technologies: "Tools & Tech",
  portfolio: "Portfolio",
  contact: "Contact",
};

export const NAV_ICONS: Record<(typeof SECTIONS)[number], IconType> = {
  about: FaUser,
  experience: FaBriefcase,
  technologies: FaToolbox,
  portfolio: FaFolder,
  contact: FaComment,
};
