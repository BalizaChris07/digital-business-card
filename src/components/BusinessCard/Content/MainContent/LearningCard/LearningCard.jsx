import "./LearningCard.css";
import LearningIcon from "../../../../../assets/icons/LearningIcon.svg";
import LearningBookIcon from "../../../../../assets/icons/LearningBookIcon.svg";

export default function LearningCard() {
  return (
    <div className="learning-card">
      <div className="learning-header-holder">
        <img src={LearningIcon} alt="Learning" />
        <h2>WHAT I’M LEARNING</h2>
      </div>
      <div className="learning-divider"></div>
      <div className="learning-card-holder">
        <div className="learning-text-holder">
          <ul>
            <li>React</li>
            <li>React Hooks</li>
            <li>State Management</li>
            <li>Component Reusability</li>
          </ul>
        </div>
        <div className="learning-text-bottom">
          <img src={LearningBookIcon} alt="Learning Book" />
          <p>Currently learning React and building reusable components.</p>
        </div>
      </div>
    </div>
  );
}
