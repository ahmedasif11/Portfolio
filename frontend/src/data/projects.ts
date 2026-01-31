export interface Project {
  title: string;
  description: string;
  image?: string;
  liveLink: string;
  codeLink: string;
  tech: string[];
}

export const projects: Project[] = [
  {
    title: "Let Meet - Real-Time Video Calling App",
    description:
      "Full-stack real-time video calling platform supporting one-to-one and one-to-many calls using WebRTC. Integrated NextAuth for authentication, Resend for email verification, and Socket.io for personal and group chat. Responsive interface with efficient database management for users, messages, and call sessions.",
    liveLink: "https://let-meet-one.vercel.app/",
    codeLink: "https://github.com/ahmedasif11/let-meet",
    tech: ["Next.js", "WebRTC", "Socket.io", "NextAuth", "Prisma"],
    image: "/video-calling-app.png",
  },
  {
    title: "SkillPaper - AI-Powered Resume Maker",
    description:
      "AI-powered resume maker that generates professional resumes based on user inputs and job descriptions. Integrated with OpenAI for natural language processing, MongoDB for resume data storage, and Next.js for a responsive user interface.",
    liveLink: "#",
    codeLink: "https://github.com/ahmedasif11/skillpaper",
    tech: ["Next.js", "OpenAI", "MongoDB", "Mongoose"],
    image: "/skillpaper.png",
  },
];
