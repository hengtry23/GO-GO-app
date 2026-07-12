import Link from "next/link";
import SignUpForm from "./SignUpForm";

export default function SignUpRightSide() {
  return (
    <section className="flex flex-1 items-center justify-center bg-white dark:bg-zinc-900 px-8">
      <div className="w-full max-w-md">
        <h2 className="text-4xl font-bold text-gray-900">
          Create your account
        </h2>

        <p className="mt-2 mb-10 text-gray-500">
          Start planning your Cambodian journey today.
        </p>

        <SignUpForm />

        <p className="mt-8 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-emerald-700 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </section>
  );
}
