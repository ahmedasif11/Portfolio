export interface TechItem {
  img: string;
  name: string;
  description: string;
}

export const techStack: TechItem[] = [
  { img: "/icons/html.svg", name: "HTML", description: "Frontend markup language" },
  { img: "/icons/css.svg", name: "CSS", description: "Frontend styling language" },
  { img: "/icons/javascript.svg", name: "JavaScript", description: "Frontend programming language" },
  { img: "/icons/typescript.svg", name: "TypeScript", description: "JavaScript with static typing" },
  { img: "/icons/react.svg", name: "React", description: "Frontend framework" },
  { img: "/next.svg", name: "Next.js", description: "React framework for production" },
  { img: "/icons/tailwind.svg", name: "Tailwind CSS", description: "Utility-first CSS framework" },
  { img: "/icons/node.svg", name: "Node.js", description: "JavaScript runtime environment" },
  { img: "/icons/express.svg", name: "Express", description: "Node.js backend framework" },
  { img: "/icons/mongodb.svg", name: "MongoDB", description: "NoSQL database" },
  { img: "/icons/mysql.svg", name: "PostgreSQL", description: "Relational database" },
  { img: "/icons/git.svg", name: "Git", description: "Version control" },
  { img: "/icons/github.svg", name: "GitHub", description: "Code hosting and collaboration" },
  { img: "/icons/docker.svg", name: "Docker", description: "Containerization platform" },
];
