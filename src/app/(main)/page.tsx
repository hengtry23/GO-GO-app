import type { Metadata } from "next";
import Hero from "../../components/Hero";
import FeaturedDestinations from "../../components/FeaturedDestinations";
import TrendingPlaces from "../../components/TrendingPlaces";

export const metadata: Metadata = {
  title: "GOGO — Discover Cambodia Beautifully",
  description:
    "Explore Cambodia's temples, highlands, and coastlines with GOGO — curated destinations, day-by-day travel packages, and personalized recommendations.",
};

export default function Home() {
  return (
    <div className="flex-1 flex flex-col">
      <Hero />
      <FeaturedDestinations />
      <TrendingPlaces />
    </div>
  );
}
