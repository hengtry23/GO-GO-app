import type { Metadata } from "next";
import LeftSection from "../../../components/login/LeftSide";
import RightSection from "../../../components/login/RightSide";

export const metadata: Metadata = {
  title: "Log In",
  description: "Log in to your GOGO account to continue planning your trip.",
};

export default function LoginPage() {
  return (
    <main className="min-h-screen flex bg-white dark:bg-zinc-900">
      <LeftSection />
      <RightSection />
    </main>
  );
}