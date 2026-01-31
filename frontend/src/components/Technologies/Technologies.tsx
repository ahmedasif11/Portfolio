"use client";

import { motion } from "framer-motion";
import { techStack } from "@/data/techStack";
import { SectionHeader } from "../common";
import TechCard from "./TechCard";

export default function Technologies() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, margin: "-50px" }}
      className="py-6 sm:py-8 lg:py-10"
      id="technologies"
    >
      <SectionHeader
        title="Skills & Technologies"
        subtitle="Technologies I use to build modern, scalable, and efficient applications. Also experienced with Prisma ORM, WebRTC, Socket.io, and FastAPI."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-5 max-w-4xl">
        {techStack.map((tech) => (
          <TechCard
            key={tech.name}
            img={tech.img}
            name={tech.name}
            description={tech.description}
          />
        ))}
      </div>
    </motion.section>
  );
}
