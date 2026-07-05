import LeftSection from "../components/login/LeftSide";
import RightSection from "../components/login/RightSide";

export default function LoginPage() {
  return (
    <main className="min-h-screen flex bg-white">
      <LeftSection />
      <RightSection />
    </main>
  );
}