import "./TopRow.css";

import AboutCard from "./AboutCard/AboutCard";
import SkillsCard from "./SkillsCard/SkillsCard";

export default function TopRow() {
  return (
    <div className="top-row">
      <AboutCard />
      <SkillsCard />
    </div>
  );
}
