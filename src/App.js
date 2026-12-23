import React, { useCallback, useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
  useLocation,
} from "react-router-dom";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { getCalApi } from "@calcom/embed-react";

import Preloader from "./components/Pre";
import Navbar from "./components/Navbar";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import Resources from "./components/Resources/Resources";
import Resume from "./components/Resume/ResumeNew";
import Page from "./components/Page";
import Cursor from "./components/Cursor";
import Background from "./components/Background";
import ScrollProgress from "./components/ScrollProgress";
import useSmoothScroll from "./components/useSmoothScroll";
import "./style.css";

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Page label="Home"><Home /></Page>} />
        <Route path="/project" element={<Page label="Work"><Projects /></Page>} />
        <Route path="/resources" element={<Page label="Resources"><Resources /></Page>} />
        <Route path="/about" element={<Page label="About"><About /></Page>} />
        <Route path="/resume" element={<Page label="Résumé"><Resume /></Page>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  const [loading, setLoading] = useState(true);
  const finishLoading = useCallback(() => setLoading(false), []);
  useSmoothScroll(loading);

  // Load the Cal.com embed once so any [data-cal-link] element opens the booking popup
  useEffect(() => {
    (async () => {
      try {
        const cal = await getCalApi();
        cal("ui", {
          theme: "dark",
          styles: {
            branding: { brandColor: "#e9b872" },
            body: { background: "transparent" },
          },
          cssVarsPerTheme: {
            dark: {
              "cal-brand": "#e9b872",
            },
          },
          hideEventTypeDetails: false,
        });
      } catch (e) {
        /* embed is optional */
      }
    })();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <Background />
        <AnimatePresence mode="wait">
          {loading && <Preloader key="pre" onDone={finishLoading} />}
        </AnimatePresence>
        {!loading && (
          <div className="App">
            <ScrollProgress />
            <Cursor />
            <Navbar />
            <AnimatedRoutes />
          </div>
        )}
      </Router>
    </MotionConfig>
  );
}

export default App;
