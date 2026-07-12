"use client";

import { Lock, Eye, EyeOff } from "lucide-react";
import { useState } from "react";

type ConfirmPasswordInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function ConfirmPasswordInput({ value, onChange }: ConfirmPasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-2">
      <label htmlFor="confirm-password" className="text-sm font-medium text-gray-700">
        Confirm password
      </label>

      <div className="relative">
        <Lock
          size={20}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          id="confirm-password"
          type={showPassword ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="••••••••"
          required
          className="w-full rounded-xl border border-gray-300 bg-white dark:bg-zinc-900 py-3 pl-10 pr-12 text-black placeholder:text-gray-400 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200"
        />

        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>
    </div>
  );
}
