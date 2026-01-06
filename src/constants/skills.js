import { FaReact, FaNodeJs, FaGitAlt, FaDocker } from "react-icons/fa";
import {
  SiNextdotjs,
  SiMongodb,
  SiTailwindcss,
  SiTypescript,
  SiExpress,
  SiJest,
  SiFirebase,
  SiVercel,
  SiPostman,
} from "react-icons/si";

export const skills = [
  { name: "React", level: 85 },
  { name: "Next.js", level: 90 },
  { name: "Node.js", level: 88 },
  { name: "MongoDB", level: 80 },
  { name: "TypeScript", level: 75 },
  { name: "TailwindCSS", level: 92 },
];
export const tools = {
  Frontend: [
    { name: "React", icon: FaReact },
    { name: "Next.js", icon: SiNextdotjs },
    { name: "TailwindCSS", icon: SiTailwindcss },
    { name: "TypeScript", icon: SiTypescript },
  ],
  Backend: [
    { name: "Node.js", icon: FaNodeJs },
    { name: "Express.js", icon: SiExpress },
    { name: "Next.js", icon: SiNextdotjs },
  ],
  Database: [{ name: "MongoDB", icon: SiMongodb }],
  DevOps: [
    { name: "Git", icon: FaGitAlt },
    { name: "Docker", icon: FaDocker },
    { name: "Firebase", icon: SiFirebase },
    { name: "Vercel", icon: SiVercel },
  ],
  Testing: [
    { name: "Jest", icon: SiJest },
    { name: "Postman", icon: SiPostman },
  ],
};
