import type { Metadata } from "next";
import TripsPageClient from "./TripsPageClient";

export const metadata: Metadata = {
  title: "My Trips",
  description: "Build your Cambodia itinerary from your saved destinations.",
};

export default function TripsPage() {
  return <TripsPageClient />;
}
