import React from "react";
import { motion } from "framer-motion";
import { ease } from "../motion";

/** Animated grid of tech/tool tiles that glow in their brand colour on hover */
export default function SkillGrid({ items }) {
  return (
    <motion.ul
      className="skill-grid"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.05 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.03 } } }}
    >
      {items.map(({ name, Icon, color }) => (
        <motion.li
          key={name}
          className="skill"
          style={{ "--brand": color }}
          variants={{
            hidden: { opacity: 0, y: 20, scale: 0.94 },
            show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease } },
          }}
          whileHover={{ y: -6 }}
        >
          <span className="skill-icon">
            <Icon />
          </span>
          <span className="skill-name">{name}</span>
        </motion.li>
      ))}
    </motion.ul>
  );
}
