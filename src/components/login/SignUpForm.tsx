"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import GoogleButton from "./GoogleButton";
import Divider from "./Divider";
import NameInput from "./NameInput";
import EmailInput from "./EmailInput";
import PasswordInput from "./PasswordInput";
import ConfirmPasswordInput from "./ConfirmPasswordInput";
import TermsCheckbox from "./TermsCheckbox";
import SignUpButton from "./SignUpButton";
import { registerUser } from "../../lib/auth";

export default function SignUpForm() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const result = registerUser({ name, email, password });

    if (!result.ok) {
      setError(result.error);
      return;
    }

    router.push("/");
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <GoogleButton />

      <Divider />

      <NameInput value={name} onChange={setName} />

      <EmailInput value={email} onChange={setEmail} />

      <PasswordInput value={password} onChange={setPassword} />

      <ConfirmPasswordInput value={confirmPassword} onChange={setConfirmPassword} />

      <TermsCheckbox />

      {error && <p className="text-sm text-red-600">{error}</p>}

      <SignUpButton />
    </form>
  );
}
