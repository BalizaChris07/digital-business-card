import "./SidebarHero.css";
import HeroBackground from "../../../../../assets/images/HeroBackground.svg";

export default function SidebarHero() {
  return (
    <div className="sidebar-hero">
      <img className="hero-background" src={HeroBackground} alt="" />
      <div className="profile-image-placeholder"></div>
    </div>
  );
}
