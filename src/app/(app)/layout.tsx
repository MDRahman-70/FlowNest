import Link from "next/link";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <div className="min-h-screen">
      <aside className="fixed left-0 top-0 hidden h-screen w-64 border-r p-5 md:flex md:flex-col">
        <Link href="/app" className="text-xl font-bold">FlowNest</Link>
        <nav className="mt-8 space-y-2 text-sm" aria-label="Workspace navigation">
          <Link className="block rounded-lg px-3 py-2 hover:bg-black/[0.04]" href="/app">Home</Link>
          <Link className="block rounded-lg px-3 py-2 hover:bg-black/[0.04]" href="/app/my-tasks">My Tasks</Link>
          <Link className="block rounded-lg px-3 py-2 hover:bg-black/[0.04]" href="/app/projects">Projects</Link>
          <Link className="block rounded-lg px-3 py-2 hover:bg-black/[0.04]" href="/app/calendar">Calendar</Link>
          <Link className="block rounded-lg px-3 py-2 hover:bg-black/[0.04]" href="/app/reports">Reports</Link>
        </nav>
        <div className="mt-auto"><ThemeToggle /></div>
      </aside>
      <main className="md:ml-64">{children}</main>
    </div>
  );
}
