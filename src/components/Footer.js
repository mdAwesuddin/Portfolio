import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowUp, FiArrowUpRight } from "react-icons/fi";
import { NAV_LINKS, SOCIALS, CAL_LINK, CAL_CONFIG, BLOG_URL } from "../data/site";
import { Magnetic, Reveal, SplitText } from "./motion";
import { scrollToTop } from "./useSmoothScroll";

function useISTClock() {
  const fmt = () =>
    new Date().toLocaleTimeString("en-US", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function Footer() {
  const year = new Date().getFullYear();
  const time = useISTClock();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-cta">
          <Reveal className="footer-kicker" y={20}>
            <span className="status-dot" /> Have a project in mind?
          </Reveal>
          <h2 className="footer-title">
            <SplitText text="Let's build" stagger={0.08} />
            <br />
            <span className="accent-serif">
              <SplitText text="something great." delay={0.15} stagger={0.08} />
            </span>
          </h2>

          <div className="footer-cta-row">
            <motion.div
              className="footer-line"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            />
            <Magnetic strength={0.3}>
              <button
                className="cta-circle"
                data-cal-link={CAL_LINK}
                data-cal-config={CAL_CONFIG}
                data-cursor="Book"
              >
                <span>Book a call</span>
              </button>
            </Magnetic>
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-col">
            <span className="footer-label">Menu</span>
            {NAV_LINKS.map((l) => (
              <Link key={l.to} to={l.to} className="footer-link">
                <span>{l.label}</span>
              </Link>
            ))}
            <a href={BLOG_URL} target="_blank" rel="noreferrer" className="footer-link">
              <span>Blog</span> <FiArrowUpRight />
            </a>
          </div>
          <div className="footer-col">
            <span className="footer-label">Socials</span>
            {SOCIALS.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer" className="footer-link">
                <span>{s.name}</span> <FiArrowUpRight />
              </a>
            ))}
          </div>
          <div className="footer-col">
            <span className="footer-label">Local time</span>
            <span className="footer-time">{time}</span>
            <span className="footer-muted">IST · India (GMT+5:30)</span>
          </div>
          <div className="footer-col footer-col-end">
            <Magnetic strength={0.5}>
              <button className="to-top" onClick={() => scrollToTop()} aria-label="Back to top">
                <FiArrowUp />
              </button>
            </Magnetic>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} Awesuddin Mohammed</span>
          <span>Designed &amp; developed with care</span>
        </div>
      </div>
      <div className="footer-giant" aria-hidden="true">AWESUDDIN</div>
    </footer>
  );
}

export default Footer;
