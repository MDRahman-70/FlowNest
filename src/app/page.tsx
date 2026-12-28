import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5">
      <header className="flex h-20 items-center justify-between">
        <Link href="/" className="text-xl font-bold">
          FlowNest
        </Link>
        <nav className="flex items-center gap-3" aria-label="Primary navigation">
          <Link href="/login" className="hidden text-sm font-medium sm:inline">
            Login
          </Link>
          <ThemeToggle />
        </nav>
      </header>
      <section className="flex flex-1 flex-col items-center justify-center text-center">
        <p className="mb-4 rounded-full border px-4 py-2 text-sm">
          Projects move better when everyone sees the plan
        </p>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
          Team work, in one calm place
        </h1>
        <p className="mt-5 max-w-xl text-lg opacity-70">
          Plan projects, coordinate tasks, and turn goals into clear next steps.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/register">
            <Button>Get started free</Button>
          </Link>
          <Link href="/login">
            <Button variant="outline">Live demo</Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
