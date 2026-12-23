import React from "react";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { CgWebsite } from "react-icons/cg";
import { BsGithub } from "react-icons/bs";
import { ease } from "../motion";

function ProjectCards({ index, imgPath, title, description, tags = [], ghLink, demoLink }) {
  return (
    <motion.article
      className="project"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease, delay: (index % 2) * 0.12 }}
    >
      <Tilt
        tiltMaxAngleX={4}
        tiltMaxAngleY={4}
        scale={1.01}
        transitionSpeed={1500}
        className="project-media"
      >
        <a
          href={demoLink || ghLink || "#"}
          target="_blank"
          rel="noreferrer"
          data-cursor="View"
          aria-label={`Open ${title}`}
        >
          <img src={imgPath} alt={`${title} screenshot`} loading="lazy" />
        </a>
      </Tilt>
      <div className="project-body">
        <div className="project-head">
          <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
          <h3 className="project-title">{title}</h3>
        </div>
        <p className="project-desc">{description}</p>
        <div className="project-foot">
          <ul className="tags">
            {tags.map((t) => (
              <li key={t} className="tag">
                {t}
              </li>
            ))}
          </ul>
          <div className="project-links">
            {ghLink && (
              <a href={ghLink} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
                <BsGithub />
              </a>
            )}
            {demoLink && (
              <a href={demoLink} target="_blank" rel="noreferrer" className="icon-btn" aria-label="Live demo">
                <CgWebsite />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
export default ProjectCards;
