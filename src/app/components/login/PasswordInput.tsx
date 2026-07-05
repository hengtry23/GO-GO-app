"use client";

import { Lock, Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export default function PasswordInput() {
  const [showPassword, setShowPassword] = useState(true);
  const [password, setPassword] = useState("");

  const togglePassword = () => {
    console.log("Show: ",showPassword)
    // setShowPassword((prev) => !prev)
  }

  return (
    <div className="space-y-2">
      <label
        htmlFor="password"
        className="text-sm font-medium text-black"
      >
        Password
      </label>

      <div className="relative">
        <Lock
          size={20}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          id="password"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-10 pr-12 text-black outline-none focus:border-emerald-600"
        />

        {/* FIXED BUTTON */}
        <div
          onClick={togglePassword}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer z-50 bg-amber-500"
        >
          {showPassword ? (
            <EyeOff size={20}/>
          ) : (
            <Eye size={20} />
          )}
        </div>
      </div>
    </div>
  );
}