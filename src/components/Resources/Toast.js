import React from "react";
import { AnimatePresence, motion } from "framer-motion";

/** Animated toast notification */
const Toaster = ({ show, content, supercontent }) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="toast"
          role="status"
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
        >
          <span className="status-dot" />
          <span>
            {content} <strong className="accent">{supercontent}</strong>
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toaster;
