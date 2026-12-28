"use client";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col items-center justify-center px-5 text-center">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="mt-3 opacity-70">{error.message || "The page could not be loaded."}</p>
      <button type="button" onClick={reset} className="mt-6 min-h-11 rounded-lg bg-[#7C3AED] px-4 text-white">
        Try again
      </button>
    </main>
  );
}
