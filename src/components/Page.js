import React, { useEffect, useLayoutEffect, useRef } from "react";
import { motion } from "framer-motion";
import Footer from "./Footer";
import { ease, easeInOut } from "./motion";
import { scrollToTop } from "./useSmoothScroll";

let firstPage = true;

/** Wraps every route with a curtain wipe transition + footer */
export default function Page({ children, label }) {
  const isFirst = useRef(firstPage);

  useLayoutEffect(() => {
    scrollToTop(true);
  }, []);

  useEffect(() => {
    firstPage = false;
    document.title =
      label === "Home"
        ? "Awesuddin Mohammed — Software Engineer"
        : `${label} — Awesuddin Mohammed`;
  }, [label]);

  return (
    <>
      {/* Curtain leaving (covers screen when this page enters, then retracts up) */}
      {!isFirst.current && (
        <motion.div
          className="curtain"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 100% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.75, ease: easeInOut, delay: 0.1 }}
          aria-hidden="true"
        >
          <motion.span
            className="curtain-label"
            initial={{ y: 0, opacity: 1 }}
            animate={{ y: -60, opacity: 0 }}
            transition={{ duration: 0.5, ease: easeInOut, delay: 0.1 }}
          >
            <span className="curtain-dot" /> {label}
          </motion.span>
        </motion.div>
      )}

      {/* Curtain entering (rises from the bottom when this page exits) */}
      <motion.div
        className="curtain"
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        animate={{ clipPath: "inset(100% 0% 0% 0%)" }}
        exit={{ clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 0.6, ease: easeInOut }}
        aria-hidden="true"
      />

      <motion.main
        className="page"
        initial={{ opacity: 0, y: isFirst.current ? 0 : 60 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -40, transition: { duration: 0.5, ease } }}
        transition={{ duration: 0.9, ease, delay: isFirst.current ? 0 : 0.35 }}
      >
        {children}
        <Footer />
      </motion.main>
    </>
  );
}
