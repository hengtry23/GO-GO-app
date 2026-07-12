import type { Metadata } from "next";
import RecommendationsPageClient from "./RecommendationsPageClient";

export const metadata: Metadata = {
  title: "Recommendations",
  description: "Explore featured destinations, day-by-day travel packages, and curated itineraries across Cambodia.",
};

export default function RecommendationsPage() {
  return <RecommendationsPageClient />;
}
