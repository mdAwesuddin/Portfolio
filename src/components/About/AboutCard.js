import React from "react";
import { motion } from "framer-motion";
import { Reveal, Spotlight, fadeUp, stagger } from "../motion";

const ACTIVITIES = [
  { emoji: "🎮", label: "Playing Games" },
  { emoji: "✍️", label: "Writing Tech Blogs" },
  { emoji: "✈️", label: "Travelling" },
  { emoji: "🏊", label: "Swimming" },
];

function AboutCard() {
  return (
    <Spotlight className="about-card">
      <Reveal as="p" className="about-lead">
        Hi everyone, I'm <span className="hl">Awesuddin Mohammed</span> — a Software
        Engineer from <span className="hl">India</span>.
      </Reveal>
      <Reveal as="p" className="about-body" delay={0.1}>
        I'm currently working as a <strong>Software Development Engineer</strong> at{" "}
        <strong>Wallero Technologies</strong>, where I design and ship web and mobile
        applications end-to-end — from clean, accessible React &amp; React Native
        interfaces to reliable APIs and cloud infrastructure.
      </Reveal>
      <Reveal as="p" className="about-body" delay={0.15}>
        Apart from coding, some other activities that I love to do:
      </Reveal>
      <motion.ul
        className="chips"
        variants={stagger(0.08, 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {ACTIVITIES.map((a) => (
          <motion.li
            key={a.label}
            className="chip"
            variants={fadeUp}
            whileHover={{ y: -4, rotate: -2 }}
          >
            <span className="chip-emoji">{a.emoji}</span> {a.label}
          </motion.li>
        ))}
      </motion.ul>
    </Spotlight>
  );
}

export default AboutCard;
