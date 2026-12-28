"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";

export default function RegisterPage() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"),
        email: form.get("email"),
        password: form.get("password"),
      }),
    });
    const body = await response.json();
    setLoading(false);
    if (!response.ok) setError(body.error?.message ?? "Registration failed.");
    else setMessage("Account created. Check your email for the verification link.");
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md items-center px-5">
      <form onSubmit={submit} className="w-full rounded-xl border bg-[var(--card)] p-6">
        <h1 className="text-2xl font-bold">Create your account</h1>
        <div className="mt-6 space-y-4">
          <label className="block text-sm">Name<input name="name" required minLength={2} className="mt-2 h-11 w-full rounded-lg border bg-transparent px-3" /></label>
          <label className="block text-sm">Email<input name="email" type="email" required className="mt-2 h-11 w-full rounded-lg border bg-transparent px-3" /></label>
          <label className="block text-sm">Password<input name="password" type="password" required minLength={8} className="mt-2 h-11 w-full rounded-lg border bg-transparent px-3" /></label>
          {error && <p role="alert" className="text-sm text-[#DC2626]">{error}</p>}
          {message && <p role="status" className="text-sm text-[#15803D]">{message}</p>}
          <Button type="submit" className="w-full" disabled={loading}>{loading ? "Creating..." : "Create account"}</Button>
        </div>
        <p className="mt-5 text-sm">Already have an account? <Link href="/login" className="text-[#7C3AED]">Sign in</Link></p>
      </form>
    </main>
  );
}
