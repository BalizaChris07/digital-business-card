import "./SkillsCard.css";

import SkillsIcon from "../../../../../assets/icons/SkillsIcon.svg";
import HTMLIcon from "../../../../../assets/icons/HTML5-Icon.svg";
import CSSIcon from "../../../../../assets/icons/CSS3-Icon.svg";
import JSIcon from "../../../../../assets/icons/JS-Icon.svg";
import GitHubIcon from "../../../../../assets/icons/GitHubIcon.svg";

export default function SkillsCard() {
  return (
    <div className="skills-card">
      <div className="skills-header-holder">
        <div className="skills-header">
          <img src={SkillsIcon} alt="Skills" />
          <h2>SKILLS</h2>
        </div>
      </div>
      <div className="skills-divider"></div>
      <div className="skills-card-holder">
        <div className="skills-holder">
          <div className="skill-holder">
            <img src={HTMLIcon} alt="HTML5" />
            <p>HTML5</p>
          </div>

          <div className="skill-holder">
            <img src={CSSIcon} alt="CSS3" />
            <p>CSS3</p>
          </div>

          <div className="skill-holder">
            <img src={JSIcon} alt="JavaScript" />
            <p>JavaScript</p>
          </div>

          <div className="skill-holder">
            <img src={GitHubIcon} alt="GitHub" />
            <p>GitHub</p>
          </div>
        </div>
      </div>
    </div>
  );
}
