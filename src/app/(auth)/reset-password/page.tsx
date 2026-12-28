"use client";

import { FormEvent, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function ResetPasswordPage() {
  const params = useSearchParams();
  const token = params.get("token");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    const form = new FormData(event.currentTarget);
    const body = token
      ? { token, password: form.get("password") }
      : { email: form.get("email") };
    const response = await fetch("/api/auth/password-reset", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const result = await response.json();
    if (!response.ok) setError(result.error?.message ?? "Request failed.");
    else setMessage(token ? "Password updated." : "If the account exists, a reset link has been sent.");
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md items-center px-5">
      <form onSubmit={submit} className="w-full rounded-xl border bg-[var(--card)] p-6">
        <h1 className="text-2xl font-bold">{token ? "Choose a new password" : "Reset password"}</h1>
        <div className="mt-6 space-y-4">
          {token ? (
            <label className="block text-sm">New password<input name="password" type="password" required minLength={8} className="mt-2 h-11 w-full rounded-lg border bg-transparent px-3" /></label>
          ) : (
            <label className="block text-sm">Email<input name="email" type="email" required className="mt-2 h-11 w-full rounded-lg border bg-transparent px-3" /></label>
          )}
          {error && <p role="alert" className="text-sm text-[#DC2626]">{error}</p>}
          {message && <p role="status" className="text-sm text-[#15803D]">{message}</p>}
          <Button type="submit" className="w-full">{token ? "Update password" : "Send reset link"}</Button>
        </div>
      </form>
    </main>
  );
}
