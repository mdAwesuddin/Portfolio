import React from "react";
import { motion } from "framer-motion";
import { MdFileDownload } from "react-icons/md";
import { HiLockClosed } from "react-icons/hi";
import { fadeUp } from "../motion";

const ResourceCard = ({ imgPath, title, description, downloadlink, disable, onLockedClick }) => {
  return (
    <motion.article
      className={`resource ${disable ? "is-locked" : ""}`}
      variants={fadeUp}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
    >
      <div className="resource-media">
        <img src={imgPath} alt="" loading="lazy" />
        {disable ? (
          <span className="resource-badge locked">
            <HiLockClosed /> Premium
          </span>
        ) : (
          <span className="resource-badge">Free</span>
        )}
      </div>
      <div className="resource-body">
        <h3 className="resource-title">{title}</h3>
        <p className="resource-desc">{description}</p>
        {disable ? (
          <button className="btn btn-ghost btn-sm" onClick={onLockedClick} data-cursor="Login">
            <HiLockClosed /> <span>Login to unlock</span>
          </button>
        ) : (
          <a
            className="btn btn-primary btn-sm"
            href={downloadlink}
            target="_blank"
            rel="noreferrer"
          >
            <MdFileDownload /> <span>Download</span>
          </a>
        )}
      </div>
    </motion.article>
  );
};

export default ResourceCard;
