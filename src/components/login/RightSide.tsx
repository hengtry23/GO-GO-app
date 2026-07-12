import Link from "next/link";
import LoginForm from "./LoginForm";

export default function RightSection() {
  return (
    <section className="flex flex-1 items-center justify-center bg-white dark:bg-zinc-900 px-8">

      <div className="w-full max-w-md">

        <h2 className="text-4xl font-bold text-gray-900">
          Welcome Back
        </h2>

        <p className="mt-2 mb-10 text-gray-500">
          Access your curated Cambodian itineraries.
        </p>

        <LoginForm />

        <p className="mt-8 text-center text-sm text-gray-500">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="font-medium text-emerald-700 hover:underline">
            Sign up
          </Link>
        </p>

      </div>

    </section>
  );
}