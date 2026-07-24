import "./MainContent.css";

import AboutCard from "./AboutCard/AboutCard";
import SkillsCard from "./SkillsCard/SkillsCard";
import LearningCard from "./LearningCard/LearningCard";
import ProjectsCard from "./ProjectsCard/ProjectsCard";
import CTASection from "./CTASection/CTASection";

export default function MainContent() {
  return (
    <div className="main-content">
      <div className="columns">
        <div className="left-column">
          <AboutCard />
          <LearningCard />
        </div>

        <div className="right-column">
          <SkillsCard />
          <ProjectsCard />
        </div>
      </div>

      <CTASection />
    </div>
  );
}
