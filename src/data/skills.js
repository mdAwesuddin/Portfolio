import {
  DiJavascript1,
  DiReact,
  DiNodejs,
  DiMongodb,
  DiGit,
} from "react-icons/di";
import {
  SiFirebase,
  SiMysql,
  SiTailwindcss,
  SiRedux,
  SiBootstrap,
  SiShadcnui,
  SiPostgresql,
  SiFastapi,
  SiJest,
  SiPostman,
  SiVite,
  SiJira,
  SiEclipseide,
  SiWoocommerce,
  SiXcode,
  SiMacos,
  SiDocker,
  SiGithubcopilot,
} from "react-icons/si";
import { FaAws, FaPython, FaWindows, FaLinux } from "react-icons/fa";
import { BsClaude } from "react-icons/bs";
import { BiLogoVisualStudio } from "react-icons/bi";
import { VscAzureDevops } from "react-icons/vsc";
import { TbBrandReactNative } from "react-icons/tb";

export const SKILLS = [
  { name: "JavaScript", Icon: DiJavascript1, color: "#F7DF1E" },
  { name: "Node.js", Icon: DiNodejs, color: "#6CC24A" },
  { name: "React", Icon: DiReact, color: "#61DAFB" },
  { name: "React Native", Icon: TbBrandReactNative, color: "#61DAFB" },
  { name: "Python", Icon: FaPython, color: "#4B8BBE" },
  { name: "MongoDB", Icon: DiMongodb, color: "#47A248" },
  { name: "FastAPI", Icon: SiFastapi, color: "#05998B" },
  { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
  { name: "Git", Icon: DiGit, color: "#F05032" },
  { name: "AWS", Icon: FaAws, color: "#FF9900" },
  { name: "Firebase", Icon: SiFirebase, color: "#FFCA28" },
  { name: "Tailwind", Icon: SiTailwindcss, color: "#38BDF8" },
  { name: "Bootstrap", Icon: SiBootstrap, color: "#8B5CF6" },
  { name: "shadcn/ui", Icon: SiShadcnui, color: "#F2ECE1" },
  { name: "Jest", Icon: SiJest, color: "#C21325" },
  { name: "Redux", Icon: SiRedux, color: "#9B6BDF" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#4F7DD9" },
];

export const TOOLS = [
  { name: "Windows", Icon: FaWindows, color: "#3A9BFF" },
  { name: "Linux", Icon: FaLinux, color: "#FCC624" },
  { name: "macOS", Icon: SiMacos, color: "#F2ECE1" },
  { name: "VS Code", Icon: BiLogoVisualStudio, color: "#2A9BF0" },
  { name: "Xcode", Icon: SiXcode, color: "#147EFB" },
  { name: "Postman", Icon: SiPostman, color: "#FF6C37" },
  { name: "Eclipse", Icon: SiEclipseide, color: "#8C7BFF" },
  { name: "Copilot", Icon: SiGithubcopilot, color: "#F2ECE1" },
  { name: "Claude", Icon: BsClaude, color: "#D97757" },
  { name: "Docker", Icon: SiDocker, color: "#2496ED" },
  { name: "Azure DevOps", Icon: VscAzureDevops, color: "#2F8BE6" },
  { name: "Jira", Icon: SiJira, color: "#2684FF" },
  { name: "Vite", Icon: SiVite, color: "#A78BFA" },
  { name: "WooCommerce", Icon: SiWoocommerce, color: "#B67BAB" },
];
