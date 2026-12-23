import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { AiFillStar } from "react-icons/ai";
import { CgGitFork } from "react-icons/cg";
import { FiArrowUpRight } from "react-icons/fi";
import logo from "../Assets/logo_initials.png";
import { NAV_LINKS, SOCIALS, BLOG_URL, REPO_URL } from "../data/site";
import { ease, easeInOut, Magnetic } from "./motion";
import { lockScroll } from "./useSmoothScroll";

function NavBar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(null);
  const { scrollY } = useScroll();
  const { pathname } = useLocation();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 24);
    setHidden(latest > prev && latest > 220 && !open);
  });

  // close the mobile menu on navigation
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    lockScroll(open);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? "is-scrolled" : ""}`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease }}
      >
        <div className="nav-inner">
          <Link to="/" className="nav-brand" aria-label="Home">
            <img src={logo} alt="" className="nav-logo" />
            <span className="nav-brand-text">
              Awesuddin<span className="accent">.</span>
            </span>
          </Link>

          <nav className="nav-links" onMouseLeave={() => setHovered(null)}>
            {NAV_LINKS.map((l) => {
              const active = l.to === "/" ? pathname === "/" : pathname.startsWith(l.to);
              const showPill = hovered ? hovered === l.to : active;
              return (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={`nav-link ${active ? "is-active" : ""}`}
                  onMouseEnter={() => setHovered(l.to)}
                >
                  {showPill && (
                    <motion.span
                      layoutId="nav-pill"
                      className="nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="nav-link-text">{l.label}</span>
                </NavLink>
              );
            })}
            <a
              href={BLOG_URL}
              target="_blank"
              rel="noreferrer"
              className="nav-link"
              onMouseEnter={() => setHovered("blog")}
            >
              {hovered === "blog" && (
                <motion.span
                  layoutId="nav-pill"
                  className="nav-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="nav-link-text">
                Blog <FiArrowUpRight />
              </span>
            </a>
          </nav>

          <div className="nav-actions">
            <Magnetic strength={0.4}>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="nav-star"
                aria-label="Fork or star this portfolio on GitHub"
              >
                <CgGitFork />
                <AiFillStar />
              </a>
            </Magnetic>
            <button
              className={`burger ${open ? "is-open" : ""}`}
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="menu"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 40px)" }}
            transition={{ duration: 0.8, ease: easeInOut }}
          >
            <div className="menu-inner">
              <span className="menu-label">Navigation</span>
              <ul className="menu-links">
                {[...NAV_LINKS, { href: BLOG_URL, label: "Blog" }].map((l, i) => (
                  <li key={l.label} className="menu-item">
                    <motion.div
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "110%" }}
                      transition={{ duration: 0.7, ease, delay: 0.25 + i * 0.07 }}
                    >
                      {l.to ? (
                        <Link
                          to={l.to}
                          className={pathname === l.to ? "is-active" : ""}
                          onClick={() => setOpen(false)}
                        >
                          <span className="menu-index">0{i + 1}</span>
                          {l.label}
                        </Link>
                      ) : (
                        <a href={l.href} target="_blank" rel="noreferrer">
                          <span className="menu-index">0{i + 1}</span>
                          {l.label} <FiArrowUpRight />
                        </a>
                      )}
                    </motion.div>
                  </li>
                ))}
              </ul>
              <motion.div
                className="menu-socials"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                {SOCIALS.map(({ name, href, Icon }) => (
                  <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name}>
                    <Icon />
                  </a>
                ))}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default NavBar;
