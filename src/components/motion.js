import React, { useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export const ease = [0.22, 1, 0.36, 1];
export const easeInOut = [0.76, 0, 0.24, 1];

/** Fade + rise + un-blur when scrolled into view */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = "div",
  amount = 0.08,
  ...rest
}) {
  const Comp = motion[as] || motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.65, ease, delay }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/** Staggered container + item helpers */
export const stagger = (s = 0.08, d = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: s, delayChildren: d } },
});
export const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

/** Masked word / character reveal */
export function SplitText({
  text,
  className = "",
  delay = 0,
  stagger: s = 0.06,
  by = "word",
  play,
  duration = 1,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const shouldPlay = play === undefined ? inView : play;
  const units = by === "char" ? Array.from(text) : text.split(" ");

  return (
    <span ref={ref} className={`split ${className}`} aria-label={text}>
      {units.map((u, i) => (
        <React.Fragment key={i}>
          <span className="split-mask" aria-hidden="true">
            <motion.span
              className="split-unit"
              initial={{ y: "115%", rotate: by === "char" ? 8 : 4 }}
              animate={shouldPlay ? { y: "0%", rotate: 0 } : undefined}
              transition={{ duration, ease, delay: delay + i * s }}
            >
              {u === " " ? "\u00A0" : u}
            </motion.span>
          </span>
          {by === "word" && i < units.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </span>
  );
}

/** Element gently follows the cursor while hovered */
export function Magnetic({ children, strength = 0.35, className = "" }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const cfg = { stiffness: 220, damping: 14, mass: 0.4 };
  const sx = useSpring(x, cfg);
  const sy = useSpring(y, cfg);

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`magnetic ${className}`}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={reset}
    >
      {children}
    </motion.div>
  );
}

/** Card with a radial light that follows the pointer */
export function Spotlight({ children, className = "", as = "div", ...rest }) {
  const Comp = motion[as] || motion.div;
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <Comp className={`spotlight ${className}`} onMouseMove={onMove} {...rest}>
      {children}
    </Comp>
  );
}

/** Paragraph whose words light up as you scroll through it */
export function ScrollWords({ text, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });
  const words = text.split(" ");
  return (
    <p ref={ref} className={`scroll-words ${className}`}>
      {words.map((w, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        const accent = w.startsWith("*");
        return (
          <Word
            key={i}
            progress={scrollYProgress}
            range={[start, end]}
            accent={accent}
          >
            {accent ? w.replace(/\*/g, "") : w}
          </Word>
        );
      })}
    </p>
  );
}

function Word({ children, progress, range, accent }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <>
      <motion.span style={{ opacity }} className={accent ? "accent-serif" : ""}>
        {children}
      </motion.span>{" "}
    </>
  );
}

/** Section eyebrow label, e.g. "01 — Introduction" */
export function Eyebrow({ index, children }) {
  return (
    <Reveal className="eyebrow" y={16}>
      {index && <span className="eyebrow-index">{index}</span>}
      <span className="eyebrow-line" />
      <span>{children}</span>
    </Reveal>
  );
}
