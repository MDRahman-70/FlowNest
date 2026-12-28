import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col items-center justify-center px-5 text-center">
      <h1 className="text-5xl font-bold text-[#7C3AED]">404</h1>
      <p className="mt-3">This page could not be found.</p>
      <Link href="/" className="mt-6 rounded-lg border px-4 py-3 text-sm font-semibold">
        Back to home
      </Link>
    </main>
  );
}
