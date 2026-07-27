import "./CTASection.css";
import CTAIllustrationIcon from "../../../../../assets/icons/CTAIllustrationIcon.svg";
import SendMessageIcon from "../../../../../assets/icons/SendMessageIcon.svg";

export default function CTASection() {
  return (
    <div className="cta-section">
      <div className="cta-section-holder">
        <img src={CTAIllustrationIcon} alt="CTA Illustration" />
        <div className="cta-section-content">
          <h2>Let's work together!</h2>
          <p>I’m excited to learn, grow, and contribute to amazing projects.</p>
        </div>
        <button className="cta-button">
          <img src={SendMessageIcon} alt="Send Message" />
          <span>Send Message</span>
        </button>
      </div>
    </div>
  );
}
