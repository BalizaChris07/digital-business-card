import "./Content.css";

import Sidebar from "./Sidebar/Sidebar";
import MainContent from "./MainContent/MainContent";

export default function Content() {
  return (
    <div className="content">
      <Sidebar />
      <MainContent />
    </div>
  );
}
