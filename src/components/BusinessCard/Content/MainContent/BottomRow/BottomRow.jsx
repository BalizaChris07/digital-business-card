import "./BottomRow.css";

import LearningCard from "./LearningCard/LearningCard";
import ProjectsCard from "./ProjectsCard/ProjectsCard";

export default function BottomRow() {
  return (
    <div className="bottom-row">
      <LearningCard />
      <ProjectsCard />
    </div>
  );
}
