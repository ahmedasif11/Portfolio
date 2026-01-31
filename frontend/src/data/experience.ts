export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
}

export const experiences: ExperienceItem[] = [
  {
    role: "Full Stack Developer",
    company: "Freelance",
    period: "January 2025 – Present",
    description:
      "Building and maintaining full-stack web applications for clients, focusing on React, Node.js, and PostgreSQL.",
    highlights: [
      "Collaborated in developing real-world web applications using React, enhancing UI performance and code structure",
      "Designed and created PostgreSQL database schemas using Prisma ORM (code-first approach)",
      "Integrated RESTful APIs and handled state management for smooth, dynamic user interactions",
      "Applied responsive design principles and best practices to ensure consistent performance across devices and browsers",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Altegon",
    period: "March 2024 – January 2025",
    description:
      "Developed responsive and scalable web applications, integrating APIs and ensuring clean, maintainable code.",
    highlights: [
      "Developed responsive user interfaces using React, HTML, CSS, and JavaScript",
      "Designed and implemented RESTful APIs using Node.js and Express",
      "Managed state and component logic in React for dynamic user interactions",
      "Built and optimized PostgreSQL/MongoDB databases using Prisma ORM",
      "Collaborated with the team to ensure smooth end-to-end functionality",
    ],
  },
];
