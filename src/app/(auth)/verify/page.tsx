"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

export default function VerifyPage() {
  const params = useSearchParams();
  const token = params.get("token");
  const [status, setStatus] = useState(
    token ? "Verifying..." : "A verification token is required.",
  );

  useEffect(() => {
    if (!token) return;
    fetch("/api/auth/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    }).then(async (response) => {
      const body = await response.json();
      setStatus(response.ok ? "Email verified. You can now sign in." : body.error?.message);
    });
  }, [token]);

  return <main className="flex min-h-screen items-center justify-center px-5"><p role="status">{status}</p></main>;
}
