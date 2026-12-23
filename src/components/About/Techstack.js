import React from "react";
import SkillGrid from "./SkillGrid";
import { SKILLS } from "../../data/skills";

function Techstack() {
  return <SkillGrid items={SKILLS} />;
}

export default Techstack;
