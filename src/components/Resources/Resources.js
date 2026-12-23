import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useGoogleLogin, googleLogout } from "@react-oauth/google";
import { FaGoogle } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";
import axios from "axios";
import ResourceCard from "./ResourceCard";
import Toaster from "./Toast";
import Type from "../Home/Type";
import java from "../../Assets/Resources/java.png";
import javascript from "../../Assets/Resources/javascript.png";
import react from "../../Assets/Resources/React.png";
import dsa from "../../Assets/Resources/DSA.png";
import database from "../../Assets/Resources/Database.png";
import git from "../../Assets/Resources/Git.png";
import { Eyebrow, Magnetic, Reveal, SplitText, stagger } from "../motion";

const GREETINGS = ["Hello", "Namaste", "Asalamulaikum", "Kasakai", "Bonjour", "Hola", "Ciao", "Hallo"];

const RESOURCES = [
  {
    imgPath: java,
    title: "Programming with JAVA",
    premium: true,
    description: "In-depth concepts of Java programming, personally curated by me.",
    downloadlink: "https://drive.google.com/drive/folders/16f5TuxzfqYoNL2F5bPVVJAlDdFqCADzK?usp=sharing",
  },
  {
    imgPath: javascript,
    title: "Ultimate Guide for JavaScript",
    premium: false,
    description: "All the necessary concepts to learn JavaScript and its frameworks.",
    downloadlink: "https://drive.google.com/drive/folders/1wPEDV2WOH7mtJfsbyALzOED_8fbfaM7Y?usp=sharing",
  },
  {
    imgPath: react,
    title: "ReactJS Full Guide",
    premium: true,
    description: "Everything you need for ReactJS — from the basics to advanced patterns.",
    downloadlink: "https://drive.google.com/drive/folders/150D6Svl34WIVfjR-vXrMgropYZ3D_peA?usp=sharing",
  },
  {
    imgPath: dsa,
    title: "DSA Guide",
    premium: true,
    description: "The ultimate Data Structures & Algorithms guide to make learning easy and get you interview-ready.",
    downloadlink: "https://drive.google.com/drive/folders/1sY1zGD27D6X-n73Rsljrei4drFs87i7V?usp=sharing",
  },
  {
    imgPath: database,
    title: "All you Need is Database",
    premium: true,
    description: "Prepare for backend work — DBMS basics, SQL & NoSQL databases.",
    downloadlink: "https://drive.google.com/drive/folders/1DlZMHRP_C06iaitglheRCjQs4q_Zlx8H?usp=sharing",
  },
  {
    imgPath: git,
    title: "GIT in one Go!",
    premium: false,
    description: "Every Git command step by step, from the basics to real-world project workflows.",
    downloadlink: "https://drive.google.com/drive/folders/1YLQRcPfgPosA90JsyPTPXDeoKwIQt8B9?usp=sharing",
  },
];

const Resources = () => {
  const [token, setToken] = useState(() => localStorage.getItem("Token"));
  const [toast, setToast] = useState(null);
  const [profile, setProfile] = useState("");
  const toastTimer = useRef();

  const notify = (content, supercontent, ms = 3000) => {
    clearTimeout(toastTimer.current);
    setToast({ content, supercontent });
    toastTimer.current = setTimeout(() => setToast(null), ms);
  };

  useEffect(() => {
    if (!localStorage.getItem("Token")) notify("Please login to enable", "Premium Content", 4000);
    return () => clearTimeout(toastTimer.current);
  }, []);

  useEffect(() => {
    if (!token) return;
    axios
      .get(`https://www.googleapis.com/oauth2/v1/userinfo?access_token=${token}`, {
        headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
      })
      .then((res) => setProfile(res.data.name))
      .catch(() => {
        // token expired or invalid → sign out silently
        localStorage.removeItem("Token");
        setToken(null);
      });
  }, [token]);

  const login = useGoogleLogin({
    onSuccess: (response) => {
      setToken(response.access_token);
      localStorage.setItem("Token", response.access_token);
      notify("Yay, you have", "Logged in :D");
    },
    onError: (error) => console.error("Login failed:", error),
    flow: "implicit",
  });

  const logout = () => {
    googleLogout();
    setToken(null);
    setProfile("");
    localStorage.removeItem("Token");
    notify("Logout successful.", "See you soon :)");
  };

  const locked = !token;

  return (
    <div className="resources-page">
      <section className="page-hero">
        <div className="container">
          <div className="section-head-row">
            <Eyebrow>Free &amp; premium packs</Eyebrow>
            <motion.div
              className="auth-bar"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              {locked ? (
                <Magnetic>
                  <button className="btn btn-primary btn-sm" onClick={() => login()}>
                    <FaGoogle /> <span>Login with Google</span>
                  </button>
                </Magnetic>
              ) : (
                <>
                  <span className="greeting">
                    <Type words={GREETINGS} interval={1800} />
                    <span className="greeting-name">{profile}</span>
                  </span>
                  <button className="icon-btn" onClick={logout} aria-label="Logout" title="Logout">
                    <FiLogOut />
                  </button>
                </>
              )}
            </motion.div>
          </div>
          <h1 className="page-title">
            <SplitText text="My recent" play delay={0.4} />{" "}
            <span className="accent-serif">
              <SplitText text="collections." play delay={0.6} />
            </span>
          </h1>
          <Reveal as="p" className="page-sub" delay={0.8}>
            Handpicked study packs you might like ⭐ — sign in to unlock the premium ones.
          </Reveal>
        </div>
      </section>

      <section className="section section-tight">
        <motion.div
          className="container resource-grid"
          variants={stagger(0.1, 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {RESOURCES.map((r) => (
            <ResourceCard
              key={r.title}
              {...r}
              disable={r.premium && locked}
              onLockedClick={() => login()}
            />
          ))}
        </motion.div>
      </section>

      <Toaster show={!!toast} content={toast?.content} supercontent={toast?.supercontent} />
    </div>
  );
};

export default Resources;
