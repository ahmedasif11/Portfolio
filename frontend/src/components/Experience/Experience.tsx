"use client";

import { motion } from "framer-motion";
import { experiences } from "@/data/experience";
import { SectionHeader } from "../common";
import ExperienceItem from "./ExperienceItem";

export default function Experience() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, margin: "-50px" }}
      className="py-6 sm:py-8 lg:py-10"
      id="experience"
    >
      <SectionHeader
        title="Experience"
        subtitle="My professional journey and the roles that shaped my development skills."
      />
      <div className="space-y-6 sm:space-y-8">
        {experiences.map((exp, index) => (
          <ExperienceItem key={`${exp.company}-${exp.role}`} item={exp} index={index} />
        ))}
      </div>
    </motion.section>
  );
}
