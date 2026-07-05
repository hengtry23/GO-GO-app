import LoginForm from "./LoginForm";

export default function RightSection() {
  return (
    <section className="flex flex-1 items-center justify-center bg-white px-8">

      <div className="w-full max-w-md">

        <h2 className="text-4xl font-bold text-gray-900">
          Welcome Back
        </h2>

        <p className="mt-2 mb-10 text-gray-500">
          Access your curated Cambodian itineraries.
        </p>

        <LoginForm />

      </div>

    </section>
  );
}