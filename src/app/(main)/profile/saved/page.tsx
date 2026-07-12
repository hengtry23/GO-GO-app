import type { Metadata } from "next";
import SavedPlacesPageClient from "./SavedPlacesPageClient";

export const metadata: Metadata = {
  title: "Saved Trips",
  description: "Places you've bookmarked for your next Cambodia adventure.",
};

export default function SavedPlacesPage() {
  return <SavedPlacesPageClient />;
}
