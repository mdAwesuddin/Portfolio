import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ease, easeInOut } from "./motion";

const WORDS = ["Design", "Develop", "Deploy", "Awesuddin"];

/** Intro loader: counting percentage, cycling words, then a curved curtain lift */
function Pre({ onDone }) {
  const [count, setCount] = useState(0);
  const [word, setWord] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduce ? 300 : 1900;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      setWord(Math.min(WORDS.length - 1, Math.floor(p * WORDS.length)));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(onDone, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <motion.div
      className="preloader"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: easeInOut }}
    >
      <motion.div
        className="pre-inner"
        exit={{ opacity: 0, y: -60 }}
        transition={{ duration: 0.5, ease }}
      >
        <div className="pre-word-wrap">
          <motion.span
            key={word}
            className={`pre-word ${word === WORDS.length - 1 ? "is-name" : ""}`}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.45, ease }}
          >
            {WORDS[word]}
            {word === WORDS.length - 1 ? <span className="accent">.</span> : ""}
          </motion.span>
        </div>
        <div className="pre-bar">
          <span style={{ transform: `scaleX(${count / 100})` }} />
        </div>
      </motion.div>
      <motion.div className="pre-count" exit={{ opacity: 0 }}>
        {String(count).padStart(3, "0")}
        <small>%</small>
      </motion.div>
      <svg className="pre-curve" viewBox="0 0 100 10" preserveAspectRatio="none">
        <path d="M0 0 Q50 10 100 0 L100 0 L0 0 Z" />
      </svg>
    </motion.div>
  );
}

export default Pre;
