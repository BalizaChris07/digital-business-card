import "./ProjectsCard.css";
import ProjectsIcon from "../../../../../assets/icons/ProjectsIcon.svg";
import PersonalPortfolioIcon from "../../../../../assets/icons/PersonalPortfolioIcon.svg";
import BusinessCardIcon from "../../../../../assets/icons/BusinessCardIcon.svg";
import ProjectsDiamondIcon from "../../../../../assets/icons/ProjectsDiamondIcon.svg";

export default function ProjectsCard() {
  return (
    <div className="projects-card">
      <div className="projects-header-holder">
        <img src={ProjectsIcon} alt="Projects" />
        <h2>PROJECTS</h2>
      </div>
      <div className="projects-divider"></div>
      <div className="projects-card-holder">
        <div className="projects-holder">
          <div className="project-holder">
            <img src={PersonalPortfolioIcon} alt="Personal Portfolio" />
            <div className="description">
              <h3>
                Personal Portfolio <span>(In Progress)</span>
              </h3>
              <p className="description-text">
                A personal portfolio website to showcase my skills and projects.
              </p>
            </div>
          </div>
          <div className="project-divider"></div>
          <div className="project-holder">
            <img src={BusinessCardIcon} alt="Digital Business Card" />
            <div className="description">
              <h3>Business Card</h3>
              <p className="description-text">
                A digital business card build with React and CSS.
              </p>
            </div>
          </div>
        </div>
        <div className="projects-text-bottom">
          <img src={ProjectsDiamondIcon} alt="Projects Diamond" />
          <div className="projects-text-bottom-holder">
            <p>More projects coming soon!</p>
          </div>
        </div>
      </div>
    </div>
  );
}
