import { Mail } from "lucide-react";

export default function EmailInput() {
  return (
    <div className="space-y-2">
      <label
        htmlFor="email"
        className="text-sm font-medium text-gray-700"
      >
        Email address
      </label>

      <div className="relative">
        <Mail
          size={20}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          id="email"
          type="email"
          placeholder="traveller@gogo.com"
          className="w-full rounded-xl border text-black border-gray-300 bg-white py-3 pl-10 pr-4 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200"
        />
      </div>
    </div>
  );
}