import "./SidebarContent.css";

import ProfileInfo from "./ProfileInfo/ProfileInfo";
import Bio from "./Bio/Bio";
import ContactGroup from "./ContactGroup/ContactGroup";

export default function SidebarContent() {
  return (
    <div className="sidebar-content">
      <ProfileInfo />
      <Bio />
      <ContactGroup />
    </div>
  );
}
