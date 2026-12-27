"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { verifyUser } from "../../lib/auth";

type LoginFormProps = {
  onGoogleSignIn?: () => void;
};

export default function LoginForm({ onGoogleSignIn }: LoginFormProps) {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Works whether verifyUser is sync or async.
    const result = await Promise.resolve(verifyUser(email, password));

    if (!result.ok) {
      setError(result.error);
      setLoading(false);
      return;
    }

    router.push("/");
  };

  const field =
    "block w-full rounded-lg border bg-white px-3.5 h-11 text-[15px] text-slate-900 " +
    "placeholder:text-slate-400 outline-none transition-colors " +
    "focus:border-teal-700 focus:ring-2 focus:ring-teal-700/25";

  return (
    <div className="mx-auto w-full max-w-sm">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
        Log in to your account
      </h1>
      <p className="mt-1.5 text-sm text-slate-600">
        Welcome back. Enter your details to continue.
      </p>

      <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate>
        <button
          type="button"
          onClick={onGoogleSignIn}
          className="flex h-11 w-full items-center justify-center gap-3 rounded-lg border border-slate-300 bg-white text-[15px] font-medium text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/40"
        >
          <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
            <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
            <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z" />
            <path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z" />
            <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.8 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
          </svg>
          Continue with Google
        </button>

        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="h-px flex-1 bg-slate-200" />
          or log in with email
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-800">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!error}
            aria-describedby={error ? "login-error" : undefined}
            className={`${field} ${error ? "border-red-500" : "border-slate-300"}`}
            required
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="password" className="text-sm font-medium text-slate-800">
              Password
            </label>
            <a
              href="/forgot-password"
              className="text-sm text-teal-800 underline-offset-2 hover:underline focus-visible:underline"
            >
              Forgot password?
            </a>
          </div>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={!!error}
              aria-describedby={error ? "login-error" : undefined}
              className={`${field} pr-16 ${error ? "border-red-500" : "border-slate-300"}`}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-pressed={showPassword}
              className="absolute inset-y-0 right-0 px-3.5 text-sm font-medium text-slate-600 hover:text-slate-900 focus-visible:outline-none focus-visible:text-teal-800"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 accent-teal-800"
          />
          Keep me logged in on this device
        </label>

        {error && (
          <p
            id="login-error"
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="h-11 w-full rounded-lg bg-teal-800 text-[15px] font-semibold text-white transition-colors hover:bg-teal-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Logging in…" : "Log in"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        New here?{" "}
        <a href="/signup" className="font-medium text-teal-800 underline-offset-2 hover:underline">
          Create an account
        </a>
      </p>
    </div>
  );
}