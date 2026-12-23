import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Github from "./Github";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import Toolstack from "./Toolstack";
import laptopImg from "../../Assets/about.png";
import { Eyebrow, SplitText, ease } from "../motion";

function About() {
  const imgRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: imgRef, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <div className="about-page">
      <section className="page-hero">
        <div className="container">
          <Eyebrow>About me</Eyebrow>
          <h1 className="page-title">
            <SplitText text="Know who" play delay={0.4} />{" "}
            <span className="accent-serif">
              <SplitText text="I'm." play delay={0.6} />
            </span>
          </h1>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container about-grid">
          <Aboutcard />
          <motion.div
            ref={imgRef}
            className="about-visual"
            initial={{ opacity: 0, y: 32, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease, delay: 0.45 }}
          >
            <motion.img
              src={laptopImg}
              alt="Developer working at a desk illustration"
              className="tint"
              style={{ y: imgY }}
            />
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Eyebrow index="01">Expertise</Eyebrow>
          <h2 className="section-title">
            <SplitText text="Professional" />{" "}
            <span className="accent-serif">
              <SplitText text="skillset" delay={0.1} />
            </span>
          </h2>
          <Techstack />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Eyebrow index="02">Daily drivers</Eyebrow>
          <h2 className="section-title">
            <span className="accent-serif">
              <SplitText text="Tools" />
            </span>{" "}
            <SplitText text="I use" delay={0.1} />
          </h2>
          <Toolstack />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Eyebrow index="03">Consistency</Eyebrow>
          <Github />
        </div>
      </section>
    </div>
  );
}

export default About;
