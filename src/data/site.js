import {
  AiFillGithub,
  AiOutlineX,
  AiFillInstagram,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

export const CAL_LINK = "mohammed-awesuddin/15min";
export const CAL_CONFIG = JSON.stringify({ layout: "month_view", theme: "dark" });
export const BLOG_URL = "https://code-craft-chronicles.vercel.app/";
export const REPO_URL = "https://github.com/mdAwesuddin/Portfolio";

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  // { to: "/project", label: "Work" }, // un-comment to show the Projects page in the menu
  { to: "/resources", label: "Resources" },
  { to: "/resume", label: "Résumé" },
];

export const SOCIALS = [
  {
    name: "GitHub",
    handle: "@mdAwesuddin",
    href: "https://github.com/mdAwesuddin",
    Icon: AiFillGithub,
  },
  {
    name: "LinkedIn",
    handle: "mohammed-awesuddin",
    href: "https://www.linkedin.com/in/mohammed-awesuddin/",
    Icon: FaLinkedinIn,
  },
  {
    name: "X / Twitter",
    handle: "@MohammedAwes15",
    href: "https://x.com/MohammedAwes15",
    Icon: AiOutlineX,
  },
  {
    name: "Instagram",
    handle: "@awesuddin_mohammed",
    href: "https://www.instagram.com/awesuddin_mohammed",
    Icon: AiFillInstagram,
  },
];
