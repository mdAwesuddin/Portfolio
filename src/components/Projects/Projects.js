import React from "react";
import ProjectCard from "./ProjectCards";
import todolist from "../../Assets/Projects/todolist.png";
import gameholic from "../../Assets/Projects/gameholic.png";
import Newsworld from "../../Assets/Projects/Newsworld.png";
import jntuhapp from "../../Assets/Projects/jntuhapp.png";
import { Eyebrow, Reveal, SplitText } from "../motion";

const PROJECTS = [
  {
    imgPath: gameholic,
    title: "Gameholic",
    description:
      "Browse everything about free-to-play games across multiple categories. Built with React.js and React Bootstrap on top of the Free-to-Play Games Database API from RapidAPI.",
    tags: ["React", "Bootstrap", "RapidAPI"],
    ghLink: "https://github.com/mdAwesuddin/gameholic",
  },
  {
    imgPath: jntuhapp,
    title: "JNTUH Notes App",
    description:
      "A notes portal for engineering students to download subject-wise PDFs, built with the open-source low-code tool Appsmith.",
    tags: ["Appsmith", "Low-code"],
    demoLink: "https://app.appsmith.com/app/jntuh-notes/home-6292423bb4c51656bfeabee9",
  },
  {
    imgPath: Newsworld,
    title: "Newsworld",
    description:
      "A live news feed web app powered by NEWS API — stories from across the web, organised into categories with full-text search.",
    tags: ["React", "Bootstrap", "News API"],
    ghLink: "https://github.com/mdAwesuddin/NewsApp-Reactjs",
  },
  {
    imgPath: todolist,
    title: "My-Todolist",
    description:
      "A modern, efficient and friendly task manager built with React.js and Bootstrap for a seamless, responsive experience across all devices.",
    tags: ["React", "Bootstrap"],
    ghLink: "https://github.com/mdAwesuddin/TodoApp-Reactjs-",
    demoLink: "https://mytodolist5.netlify.app/",
  },
];

function Projects() {
  return (
    <div className="projects-page">
      <section className="page-hero">
        <div className="container">
          <Eyebrow>Selected work</Eyebrow>
          <h1 className="page-title">
            <SplitText text="My recent" play delay={0.4} />{" "}
            <span className="accent-serif">
              <SplitText text="works." play delay={0.6} />
            </span>
          </h1>
          <Reveal as="p" className="page-sub" delay={0.8}>
            Here are a few projects I've worked on recently.
          </Reveal>
        </div>
      </section>
      <section className="section section-tight">
        <div className="container project-grid">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} index={i} {...p} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Projects;
