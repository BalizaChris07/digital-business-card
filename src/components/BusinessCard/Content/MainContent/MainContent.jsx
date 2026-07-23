import "./MainContent.css";

import TopRow from "./TopRow/TopRow";
import BottomRow from "./BottomRow/BottomRow";
import CTASection from "./CTASection/CTASection";

export default function MainContent() {
  return (
    <div className="main-content">
      <TopRow />
      <BottomRow />
      <CTASection />
    </div>
  );
}
