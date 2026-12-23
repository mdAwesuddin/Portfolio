import { useEffect } from "react";
import Lenis from "lenis";

/** Buttery smooth scrolling (disabled for reduced-motion users) */
export default function useSmoothScroll(paused) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    window.__lenis = lenis;
    let id;
    const raf = (time) => {
      lenis.raf(time);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  useEffect(() => {
    const l = window.__lenis;
    if (!l) return;
    paused ? l.stop() : l.start();
  }, [paused]);
}

export function scrollToTop(immediate = false) {
  if (window.__lenis) window.__lenis.scrollTo(0, { immediate, force: true });
  else window.scrollTo({ top: 0, behavior: immediate ? "auto" : "smooth" });
}

export function lockScroll(lock) {
  const l = window.__lenis;
  if (l) lock ? l.stop() : l.start();
  document.documentElement.style.overflow = lock ? "hidden" : "";
}
