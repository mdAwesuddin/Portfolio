import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ease } from "../motion";

const ROLES = [
  "Software Developer",
  "React Native Developer",
  "MERN Stack Developer",
  "Mobile App Developer",
  "Freelancer",
  "Open Source Contributor",
];

/** Rotating role titles with a blur-slide transition */
function Type({ words = ROLES, interval = 2400, className = "" }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  return (
    <span className={`rotator ${className}`} aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[i]}
          className="rotator-word"
          initial={{ y: "70%", opacity: 0, filter: "blur(8px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-70%", opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.55, ease }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default Type;
