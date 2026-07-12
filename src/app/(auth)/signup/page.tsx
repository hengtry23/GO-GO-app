import type { Metadata } from "next";
import LeftSection from "../../../components/login/LeftSide";
import SignUpRightSide from "../../../components/login/SignUpRightSide";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create a GOGO account to save destinations and plan your Cambodia trip.",
};

export default function SignUpPage() {
  return (
    <main className="min-h-screen flex bg-white dark:bg-zinc-900">
      <LeftSection />
      <SignUpRightSide />
    </main>
  );
}
