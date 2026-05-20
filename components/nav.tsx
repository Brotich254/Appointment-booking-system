import Link from "next/link";
import { CalendarCheck } from "lucide-react";

export function Nav() {
  return (
    <header className="border-b border-ink/10 bg-cloud/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-pine text-white">
            <CalendarCheck size={22} aria-hidden="true" />
          </span>
          Bookly
        </Link>
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Link className="rounded-lg px-3 py-2 text-ink/70 hover:bg-mint hover:text-ink" href="/admin">
            Admin
          </Link>
          <Link className="rounded-lg bg-coral px-4 py-2 text-white shadow-soft hover:bg-coral/90" href="/book">
            Book now
          </Link>
        </div>
      </nav>
    </header>
  );
}
