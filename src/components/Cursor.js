import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";

/** Custom cursor: precise dot + trailing ring that morphs over interactive elements */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState("default");
  const [label, setLabel] = useState("");
  const [hidden, setHidden] = useState(true);
  const [down, setDown] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 400, damping: 32, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 400, damping: 32, mass: 0.6 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    const root = document.documentElement;
    root.classList.add("has-cursor");

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHidden(false);
    };
    const over = (e) => {
      const t = e.target.closest?.(
        "[data-cursor], a, button, [role='button'], input, textarea, select, label"
      );
      if (!t) {
        setVariant("default");
        setLabel("");
        return;
      }
      const c = t.getAttribute("data-cursor");
      if (c) {
        setVariant("label");
        setLabel(c);
      } else {
        setVariant("hover");
        setLabel("");
      }
    };
    const leave = () => setHidden(true);
    const mdown = () => setDown(true);
    const mup = () => setDown(false);

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    root.addEventListener("mouseleave", leave);
    window.addEventListener("mousedown", mdown);
    window.addEventListener("mouseup", mup);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      root.removeEventListener("mouseleave", leave);
      window.removeEventListener("mousedown", mdown);
      window.removeEventListener("mouseup", mup);
      root.classList.remove("has-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;

  const size = variant === "label" ? 86 : variant === "hover" ? 44 : 30;

  return (
    <>
      <motion.div className="cursor-pos" style={{ x, y }} aria-hidden="true">
        <motion.div
          className="cursor-dot"
          animate={{
            opacity: hidden || variant !== "default" ? 0 : 1,
            width: down ? 4 : 6,
            height: down ? 4 : 6,
          }}
          transition={{ duration: 0.15 }}
        />
      </motion.div>
      <motion.div
        className={`cursor-pos cursor-ring-wrap ${variant}`}
        style={{ x: rx, y: ry }}
        aria-hidden="true"
      >
        <motion.div
          className="cursor-ring"
          animate={{
            width: down ? size * 0.85 : size,
            height: down ? size * 0.85 : size,
            opacity: hidden ? 0 : 1,
          }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
        >
          <AnimatePresence>
            {variant === "label" && (
              <motion.span
                className="cursor-label"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
              >
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </>
  );
}
