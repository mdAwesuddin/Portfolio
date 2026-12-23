import React from "react";
import SkillGrid from "./SkillGrid";
import { TOOLS } from "../../data/skills";

function Toolstack() {
  return <SkillGrid items={TOOLS} />;
}

export default Toolstack;
