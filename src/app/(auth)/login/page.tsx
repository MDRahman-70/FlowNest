"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const result = await signIn("credentials", {
      email: String(form.get("email")),
      password: String(form.get("password")),
      redirect: false,
    });
    setLoading(false);
    if (result?.error) setError("Email or password is incorrect.");
    else router.push("/app");
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md items-center px-5">
      <form onSubmit={submit} className="w-full rounded-xl border bg-[var(--card)] p-6">
        <h1 className="text-2xl font-bold">Welcome back</h1>
        <div className="mt-6 space-y-4">
          <label className="block text-sm">
            Email
            <input name="email" type="email" required className="mt-2 h-11 w-full rounded-lg border bg-transparent px-3" />
          </label>
          <label className="block text-sm">
            Password
            <input name="password" type="password" required minLength={8} className="mt-2 h-11 w-full rounded-lg border bg-transparent px-3" />
          </label>
          {error && <p role="alert" className="text-sm text-[#DC2626]">{error}</p>}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
          </Button>
          <Button type="button" variant="outline" className="w-full" onClick={() => signIn("google", { callbackUrl: "/app" })}>
            Continue with Google
          </Button>
        </div>
        <div className="mt-5 flex justify-between text-sm">
          <Link href="/register" className="text-[#7C3AED]">Create account</Link>
          <Link href="/reset-password" className="text-[#7C3AED]">Reset password</Link>
        </div>
      </form>
    </main>
  );
}
