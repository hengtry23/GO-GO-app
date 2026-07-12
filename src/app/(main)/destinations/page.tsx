import type { Metadata } from "next";
import DestinationsPageClient from "./DestinationsPageClient";

export const metadata: Metadata = {
  title: "Destinations",
  description: "Discover Cambodia's most popular destinations based on your travel style.",
};

export default function DestinationsPage() {
  return <DestinationsPageClient />;
}
