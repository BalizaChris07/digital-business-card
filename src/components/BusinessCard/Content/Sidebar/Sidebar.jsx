import "./Sidebar.css";

import SidebarHero from "./SidebarHero/SidebarHero";
import SidebarContent from "./SidebarContent/SidebarContent";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <SidebarHero />
      <SidebarContent />
    </div>
  );
}
