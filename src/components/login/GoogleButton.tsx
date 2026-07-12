import { FcGoogle } from "react-icons/fc";

export default function GoogleButton() {
  return (
    <button
      type="button"
      className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-300 bg-white dark:bg-zinc-900 py-3 transition hover:bg-gray-50"
    >
      <FcGoogle size={22} />

      <span className="font-medium text-black">
        Continue with Google
      </span>
    </button>
  );
}