import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Tilt from "react-parallax-tilt";
import { getCalApi } from "@calcom/embed-react";
import { FiArrowDownRight, FiArrowUpRight } from "react-icons/fi";
import avatar from "../../Assets/avatar.svg";
import Home2 from "./Home2";
import Type from "./Type";
import Marquee from "../Marquee";
import { SKILLS } from "../../data/skills";
import { CAL_LINK, CAL_CONFIG } from "../../data/site";
import { ease, Magnetic, SplitText } from "../motion";

const ORBIT_OUTER = SKILLS.filter((s) =>
  ["React", "Node.js", "AWS", "Python", "MongoDB", "JavaScript"].includes(s.name)
);
const ORBIT_INNER = SKILLS.filter((s) =>
  ["Git", "Tailwind", "PostgreSQL", "FastAPI"].includes(s.name)
);

function Orbit({ items, radius, duration, reverse }) {
  return (
    <div
      className={`orbit ${reverse ? "is-reverse" : ""}`}
      style={{ width: radius * 2, height: radius * 2, animationDuration: `${duration}s` }}
    >
      {items.map(({ name, Icon, color }, i) => {
        const angle = (360 / items.length) * i;
        return (
          <div
            key={name}
            className="orbit-item"
            style={{ transform: `rotate(${angle}deg) translate(${radius}px) rotate(-${angle}deg)` }}
          >
            <span
              className="orbit-icon"
              title={name}
              style={{ "--brand": color, animationDuration: `${duration}s` }}
            >
              <Icon />
            </span>
          </div>
        );
      })}
    </div>
  );
}

function Home() {
  const heroRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const visualX = useTransform(sx, (v) => v * 30);
  const visualY = useTransform(sy, (v) => v * 30);
  const glowX = useTransform(sx, (v) => `${50 + v * 30}%`);
  const glowY = useTransform(sy, (v) => `${40 + v * 30}%`);

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  // Cal.com floating "Schedule a meet" button on the home page only
  useEffect(() => {
    let cancelled = false;
    (async function () {
      try {
        const cal = await getCalApi();
        if (cancelled) return;
        cal("floatingButton", {
          calLink: CAL_LINK,
          buttonColor: "#e9b872",
          buttonTextColor: "#0c0b09",
          buttonText: "Schedule a Meet",
          config: { layout: "month_view", theme: "dark" },
        });
      } catch (e) {
        /* optional */
      }
    })();
    return () => {
      cancelled = true;
      document.querySelectorAll("cal-floating-button").forEach((b) => b.remove());
    };
  }, []);

  const onMove = (e) => {
    const r = heroRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <>
      <section className="hero" ref={heroRef} onMouseMove={onMove}>
        <motion.div
          className="hero-glow"
          style={{ left: glowX, top: glowY }}
          aria-hidden="true"
        />
        <motion.div
          className="container hero-grid"
          style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
        >
          <div className="hero-copy">
            <motion.div
              className="hero-badge"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.2 }}
            >
              <span className="status-dot" />
              Available for freelance &amp; collaborations
            </motion.div>

            <motion.p
              className="hero-hello"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.3 }}
            >
              Hi there!{" "}
              <span className="wave" role="img" aria-label="waving hand">
                👋
              </span>{" "}
              I'm
            </motion.p>

            <h1 className="hero-name">
              <span className="hero-name-line">
                <SplitText text="Awesuddin" by="char" stagger={0.045} delay={0.35} play />
              </span>
              <span className="hero-name-line accent-serif">
                <SplitText text="Mohammed" by="char" stagger={0.045} delay={0.6} play />
              </span>
            </h1>

            <motion.div
              className="hero-role"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 1.1 }}
            >
              <span className="hero-role-prefix">—</span>
              <Type />
            </motion.div>

            <motion.p
              className="hero-sub"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 1.25 }}
            >
              Software Development Engineer at{" "}
              <span className="hl">Wallero Technologies</span>, crafting fast,
              accessible and delightful web &amp; mobile apps — from pixel to cloud.
            </motion.p>

            <motion.div
              className="hero-ctas"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 1.4 }}
            >
              <Magnetic>
                <button
                  className="btn btn-primary"
                  data-cal-link={CAL_LINK}
                  data-cal-config={CAL_CONFIG}
                >
                  <span className="btn-label">Let's talk</span>
                  <span className="btn-icon">
                    <FiArrowUpRight />
                  </span>
                </button>
              </Magnetic>
              <Magnetic>
                <Link to="/resume" className="btn btn-ghost">
                  <span className="btn-label">View résumé</span>
                </Link>
              </Magnetic>
            </motion.div>
          </div>

          <motion.div
            className="hero-visual"
            style={{ x: visualX, y: visualY }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease, delay: 0.5 }}
          >
            <div className="orbit-stage">
            <div className="orbit-ring ring-1" />
            <div className="orbit-ring ring-2" />
            <Orbit items={ORBIT_OUTER} radius={210} duration={50} />
            <Orbit items={ORBIT_INNER} radius={140} duration={34} reverse />
            <Tilt
              className="hero-avatar"
              tiltMaxAngleX={12}
              tiltMaxAngleY={12}
              glareEnable
              glareMaxOpacity={0.15}
              glareColor="#e9b872"
              glareBorderRadius="50%"
            >
              <img src={avatar} alt="Illustrated avatar of Awesuddin" />
            </Tilt>
            </div>
          </motion.div>
        </motion.div>

        <motion.a
          href="#intro"
          className="scroll-cue"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          onClick={(e) => {
            e.preventDefault();
            const el = document.getElementById("intro");
            if (window.__lenis) window.__lenis.scrollTo(el, { offset: -40 });
            else el.scrollIntoView({ behavior: "smooth" });
          }}
          aria-label="Scroll to introduction"
        >
          <span className="scroll-cue-text">Scroll</span>
          <span className="scroll-cue-line" />
          <FiArrowDownRight />
        </motion.a>
      </section>

      <div className="band">
        <Marquee speed={45}>
          {SKILLS.map(({ name, Icon }) => (
            <span className="band-item" key={name}>
              <Icon /> {name} <span className="band-star">✦</span>
            </span>
          ))}
        </Marquee>
      </div>

      <Home2 />
    </>
  );
}

export default Home;
