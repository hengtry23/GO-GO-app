import type { Metadata } from "next";
import ProfilePageClient from "./ProfilePageClient";

export const metadata: Metadata = {
  title: "My Profile",
  description: "View your GOGO traveler profile and saved trips.",
};

export default function ProfilePage() {
  return <ProfilePageClient />;
}
