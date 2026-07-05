import { GlobalNavigationSection } from "./GlobalNavigationSection";
import { DestinationExplorerSection } from "./DestinationExplorerSection";
import { TravelFooterSection } from "./TravelFooterSection";
import { MapIcon } from "lucide-react";
// // import icon13 from "./icon-13.svg";

export default function Search() {
  return (
    <main className="relative flex flex-col items-start gap-20 bg-[linear-gradient(0deg,rgba(252,249,239,1)_0%,rgba(252,249,239,1)_100%),linear-gradient(0deg,rgba(255,255,255,1)_0%,rgba(255,255,255,1)_100%)]">
      <GlobalNavigationSection />
      <DestinationExplorerSection />
      <TravelFooterSection />
      <button
        type="button"
        aria-label="Open quick action"
        className="absolute bottom-[33px] right-8 flex h-16 w-16 items-center justify-center rounded-full bg-[#9b4500]"
      >
        <span className="absolute bottom-0 right-0 h-16 w-16 rounded-full bg-[#ffffff01] shadow-[0px_25px_50px_-12px_#00000040]" />
        <span className="relative inline-flex flex-[0_0_auto] flex-col items-center">
          <MapIcon/>
          {/* <img className="relative h-[18px] w-[18px]" alt="" src={icon13} /> */}
        </span>
      </button>
      
    </main>
  );
};
