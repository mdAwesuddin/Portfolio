import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  HiOutlineGlobeAlt,
  HiOutlineDeviceMobile,
  HiOutlineSparkles,
  HiOutlineCloud,
} from "react-icons/hi";
import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";
import { SOCIALS } from "../../data/site";
import {
  Eyebrow,
  Reveal,
  ScrollWords,
  SplitText,
  Spotlight,
  fadeUp,
  stagger,
} from "../motion";

const INTRO =
  "An enthusiastic Software Engineer who fell in love with *Java, *JavaScript and *AWS. I build web technologies, *mobile apps, products and artificial intelligence — with a soft spot for *cloud computing. Whenever possible, I channel that passion into products built with *Node.js and modern frameworks like *React and *React Native.";

const FACTS = [
  { k: "Currently", v: "SDE @ Wallero Technologies" },
  { k: "Focus", v: "Web · Mobile · AI · Cloud" },
  { k: "Based in", v: "India" },
  { k: "Stack", v: "MERN · React Native · Python · AWS" },
];

const INTERESTS = [
  {
    Icon: HiOutlineGlobeAlt,
    title: "Web & Products",
    text: "Fast, accessible web apps and end-to-end products built with React, Node.js and modern tooling.",
  },
  {
    Icon: HiOutlineDeviceMobile,
    title: "Mobile Apps",
    text: "Cross-platform iOS & Android apps built with React Native, fluid animations and native feel.",
  },
  {
    Icon: HiOutlineSparkles,
    title: "Artificial Intelligence",
    text: "Exploring AI-powered features, LLM tooling and smarter developer workflows.",
  },
  {
    Icon: HiOutlineCloud,
    title: "Cloud Computing",
    text: "Scalable, resilient backends and deployments on AWS and containerised infra.",
  },
];

function Home2() {
  return (
    <>
      {/* ---------- Introduction ---------- */}
      <section className="section" id="intro">
        <div className="container">
          <Eyebrow index="01">Introduction</Eyebrow>
          <h2 className="section-title">
            <SplitText text="Let me" /> <span className="accent-serif"><SplitText text="introduce" delay={0.1} /></span>{" "}
            <SplitText text="myself" delay={0.2} />
          </h2>

          <div className="intro-grid">
            <ScrollWords text={INTRO} className="intro-text" />

            <motion.ul
              className="facts"
              variants={stagger(0.1)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              {FACTS.map((f) => (
                <motion.li key={f.k} variants={fadeUp} className="fact">
                  <span className="fact-k">{f.k}</span>
                  <span className="fact-v">{f.v}</span>
                </motion.li>
              ))}
              <motion.li variants={fadeUp}>
                <Link to="/about" className="link-arrow">
                  More about me <FiArrowRight />
                </Link>
              </motion.li>
            </motion.ul>
          </div>
        </div>
      </section>

      {/* ---------- Interests ---------- */}
      <section className="section">
        <div className="container">
          <Eyebrow index="02">What I love building</Eyebrow>
          <h2 className="section-title">
            <SplitText text="Fields of" /> <span className="accent-serif"><SplitText text="interest" delay={0.1} /></span>
          </h2>

          <motion.div
            className="interest-grid"
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {INTERESTS.map(({ Icon, title, text }, i) => (
              <Spotlight key={title} className="interest-card" variants={fadeUp}>
                <span className="interest-num">0{i + 1}</span>
                <span className="interest-icon">
                  <Icon />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </Spotlight>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ---------- Socials ---------- */}
      <section className="section">
        <div className="container">
          <Eyebrow index="03">Find me on</Eyebrow>
          <h2 className="section-title">
            <SplitText text="Feel free to" /> <span className="accent-serif"><SplitText text="connect" delay={0.15} /></span>
          </h2>
          <Reveal className="social-list">
            {SOCIALS.map(({ name, handle, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="social-row"
                data-cursor="Open"
              >
                <span className="social-fill" />
                <span className="social-icon">
                  <Icon />
                </span>
                <span className="social-name">{name}</span>
                <span className="social-handle">{handle}</span>
                <span className="social-arrow">
                  <FiArrowUpRight />
                </span>
              </a>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}

export default Home2;
