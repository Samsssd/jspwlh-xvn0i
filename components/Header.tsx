"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { signOut } from "@/app/actions/auth";
import { Wrench, Search, LayoutDashboard, Menu, X, LogOut } from "lucide-react";

type HeaderUser = { email: string | null } | null;

const NAV: { href: string; label: string; icon: typeof Search }[] = [
  { href: "/directory", label: "Annuaire", icon: Search },
  { href: "/dashboard", label: "Mon espace", icon: LayoutDashboard },
];

export function Header({ user }: { user: HeaderUser }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5"
          onClick={() => setOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-ink text-amber-soft shadow-soft transition-transform group-hover:-rotate-6">
            <Wrench className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-ink">
            Jspwlh
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-sand text-ink"
                    : "text-stone hover:bg-sand/60 hover:text-ink"
                }`}
              >
                <Icon className="h-4 w-4" strokeWidth={2} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <div className="flex items-center gap-3">
              <span className="max-w-[180px] truncate text-sm text-stone">
                {user.email}
              </span>
              <form action={signOut}>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 rounded-md border border-line bg-paper px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-sand"
                >
                  <LogOut className="h-4 w-4" strokeWidth={2} />
                  Déconnexion
                </button>
              </form>
            </div>
          ) : (
            <Link
              href="/auth"
              className="rounded-md bg-amber px-4 py-2 text-sm font-semibold text-paper shadow-soft transition-all hover:bg-amber-bright hover:shadow-lift"
            >
              Espace artisan
            </Link>
          )}
        </div>

        <button
          type="button"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-line bg-paper text-ink md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line/70 bg-paper md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-8">
            {NAV.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium ${
                    active ? "bg-sand text-ink" : "text-stone"
                  }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={2} />
                  {item.label}
                </Link>
              );
            })}
            <div className="my-2 h-px bg-line" />
            {user ? (
              <>
                <span className="truncate px-3 py-1.5 text-sm text-stone">
                  {user.email}
                </span>
                <form action={signOut}>
                  <button
                    type="submit"
                    className="flex w-full items-center gap-2 rounded-md border border-line px-3 py-2.5 text-sm font-medium text-ink"
                  >
                    <LogOut className="h-4 w-4" />
                    Déconnexion
                  </button>
                </form>
              </>
            ) : (
              <Link
                href="/auth"
                onClick={() => setOpen(false)}
                className="rounded-md bg-amber px-3 py-2.5 text-center text-sm font-semibold text-paper"
              >
                Espace artisan
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
