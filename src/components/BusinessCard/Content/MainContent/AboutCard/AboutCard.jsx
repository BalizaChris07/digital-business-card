import "./AboutCard.css";

import AboutMeIcon from "../../../../../assets/icons/AboutMeIcon.svg";

export default function AboutCard() {
  return (
    <div className="about-card">
      <div className="about-header-holder">
        <div className="about-header">
          <img src={AboutMeIcon} alt="About Me" />
          <h2>ABOUT ME</h2>
        </div>
      </div>
      <div className="about-divider"></div>
      <div className="about-text-holder">
        <p className="about-text">
          I am a Computer Engineering student passionate about front-end
          development and modern web technologies. I enjoy building responsive
          user interfaces and continuously improving my skills through hands-on
          projects.
        </p>
      </div>
    </div>
  );
}
