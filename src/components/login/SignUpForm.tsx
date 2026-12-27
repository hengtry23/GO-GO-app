"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { registerUser } from "../../lib/auth";

type SignUpFormProps = {
  onGoogleSignIn?: () => void;
};

type FieldErrors = Partial<
  Record<"name" | "email" | "password" | "confirm" | "terms", string>
>;

export default function SignUpForm({ onGoogleSignIn }: SignUpFormProps) {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = (): FieldErrors => {
    const e: FieldErrors = {};
    if (!name.trim()) e.name = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) e.email = "Enter a valid email address.";
    if (password.length < 8) e.password = "Use at least 8 characters.";
    if (confirmPassword !== password) e.confirm = "Passwords do not match.";
    if (!agreed) e.terms = "Agree to the terms to continue.";
    return e;
  };

  const handleSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    setFormError("");

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setLoading(true);
    // Works whether registerUser is sync or async.
    const result = await Promise.resolve(
      registerUser({ name: name.trim(), email, password })
    );

    if (!result.ok) {
      setFormError(result.error);
      setLoading(false);
      return;
    }

    router.push("/");
  };

  const field =
    "block w-full rounded-lg border bg-white px-3.5 h-10 text-[15px] text-slate-900 " +
    "placeholder:text-slate-400 outline-none transition-colors " +
    "focus:border-teal-700 focus:ring-2 focus:ring-teal-700/25";

  const border = (key: keyof FieldErrors) =>
    errors[key] ? "border-red-500" : "border-slate-300";

  const FieldError = ({ id, message }: { id: string; message?: string }) =>
    message ? (
      <p id={id} role="alert" className="mt-1 text-xs text-red-600">
        {message}
      </p>
    ) : null;

  const labelCls = "mb-1 block text-sm font-medium text-slate-800";

  return (
    <div className="mx-auto w-full max-w-md">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
        Create your account
      </h1>
      <p className="mt-1 text-sm text-slate-600">
        Start planning your Cambodian journey today.
      </p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
        <button
          type="button"
          onClick={onGoogleSignIn}
          className="flex h-10 w-full items-center justify-center gap-3 rounded-lg border border-slate-300 bg-white text-[15px] font-medium text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/40"
        >
          <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
            <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
            <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z" />
            <path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z" />
            <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.8 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
          </svg>
          Sign up with Google
        </button>

        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="h-px flex-1 bg-slate-200" />
          or sign up with email
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <div>
          <label htmlFor="name" className={labelCls}>
            Full name
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Sokha Chan"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={`${field} ${border("name")}`}
          />
          <FieldError id="name-error" message={errors.name} />
        </div>

        <div>
          <label htmlFor="email" className={labelCls}>
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={`${field} ${border("email")}`}
          />
          <FieldError id="email-error" message={errors.email} />
        </div>

        {/* Password and confirm sit side by side on wider screens to save height */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="password" className={labelCls}>
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="8+ characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={!!errors.password}
                aria-describedby={errors.password ? "password-error" : undefined}
                className={`${field} pr-14 ${border("password")}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-pressed={showPassword}
                className="absolute inset-y-0 right-0 px-3 text-sm font-medium text-slate-600 hover:text-slate-900 focus-visible:outline-none focus-visible:text-teal-800"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            <FieldError id="password-error" message={errors.password} />
          </div>

          <div>
            <label htmlFor="confirm" className={labelCls}>
              Confirm password
            </label>
            <input
              id="confirm"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Repeat password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              aria-invalid={!!errors.confirm}
              aria-describedby={errors.confirm ? "confirm-error" : undefined}
              className={`${field} ${border("confirm")}`}
            />
            <FieldError id="confirm-error" message={errors.confirm} />
          </div>
        </div>

        <div>
          <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              aria-describedby={errors.terms ? "terms-error" : undefined}
              className="h-4 w-4 rounded border-slate-300 accent-teal-800"
            />
            <span>
              I agree to the{" "}
              <a href="/terms" className="font-medium text-teal-800 underline-offset-2 hover:underline">
                Terms
              </a>{" "}
              and{" "}
              <a href="/privacy" className="font-medium text-teal-800 underline-offset-2 hover:underline">
                Privacy Policy
              </a>
            </span>
          </label>
          <FieldError id="terms-error" message={errors.terms} />
        </div>

        {formError && (
          <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-sm text-red-700">
            {formError}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="h-10 w-full rounded-lg bg-teal-800 text-[15px] font-semibold text-white transition-colors hover:bg-teal-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-slate-600">
        Already have an account?{" "}
        <a href="/login" className="font-medium text-teal-800 underline-offset-2 hover:underline">
          Log in
        </a>
      </p>
    </div>
  );
}