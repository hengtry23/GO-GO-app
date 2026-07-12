import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { DestinationExplorerSection } from "./DestinationExplorerSection";
import { MapIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Search Destinations",
  description: "Search and explore destinations across Cambodia by province, category, and travel dates.",
};

export default function Search() {
  return (
    <div className="relative flex-1 flex flex-col items-start gap-20 bg-[linear-gradient(0deg,rgba(252,249,239,1)_0%,rgba(252,249,239,1)_100%),linear-gradient(0deg,rgba(255,255,255,1)_0%,rgba(255,255,255,1)_100%)]">
      <Suspense fallback={null}>
        <DestinationExplorerSection />
      </Suspense>
      <Link
        href="/profile/trips"
        aria-label="Open trip planner"
        className="absolute bottom-[33px] right-8 flex h-16 w-16 items-center justify-center rounded-full bg-amber-800 shadow-[0px_25px_50px_-12px_#00000040] hover:bg-amber-900 transition-colors"
      >
        <MapIcon className="text-white" />
      </Link>
    </div>
  );
};
