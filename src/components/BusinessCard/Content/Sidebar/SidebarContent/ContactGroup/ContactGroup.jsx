import "./ContactGroup.css";

export default function ContactGroup() {
  return (
    <div className="contact-group">
      <div className="section-divider"></div>
      <h3 className="heading">Connect with me</h3>
      <div className="contact-items">
        <a href="/email" class="contact-item-link">
          <div className="placeholder-icon"></div>

          <p className="contact-label">Email</p>
        </a>

        <a href="/linkedin" class="contact-item-link">
          <div className="placeholder-icon"></div>

          <p className="contact-label">Linkedin</p>
        </a>

        <a href="/github" class="contact-item-link">
          <div className="placeholder-icon"></div>

          <p className="contact-label">Github</p>
        </a>

        <a href="/viber" class="contact-item-link">
          <div className="placeholder-icon"></div>

          <p className="contact-label">Viber</p>
        </a>
      </div>
    </div>
  );
}
