"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import GoogleButton from "./GoogleButton";
import Divider from "./Divider";
import EmailInput from "./EmailInput";
import PasswordInput from "./PasswordInput";
import RememberMe from "./Rememberme";
import LoginButton from "./LoginButton";
import { verifyUser } from "../../lib/auth";

export default function LoginForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    const result = verifyUser(email, password);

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

      <EmailInput value={email} onChange={setEmail} />

      <PasswordInput value={password} onChange={setPassword} />

      <RememberMe />

      {error && <p className="text-sm text-red-600">{error}</p>}

      <LoginButton />

    </form>
  );
}
