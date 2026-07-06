import Link from "next/link";
import { Wrench } from "lucide-react";

const LINKS: { href: string; label: string }[] = [
  { href: "/directory", label: "Annuaire" },
  { href: "/dashboard", label: "Mon espace" },
  { href: "/auth", label: "Inscription artisan" },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-ink text-amber-soft">
                <Wrench className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <span className="font-display text-xl font-semibold text-ink">
                Jspwlh
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-stone">
              Le répertoire local qui met en relation les artisans indépendants
              et les propriétaires. Une annonce claire, une visibilité réelle,
              un contact direct.
            </p>
          </div>

          <nav className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-3">
            <div className="flex flex-col gap-2.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone-light">
                Navigation
              </span>
              {LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-sm text-stone transition-colors hover:text-amber"
                >
                  {l.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-2.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone-light">
                Accueil
              </span>
              <Link
                href="/"
                className="text-sm text-stone transition-colors hover:text-amber"
              >
                Page d&apos;accueil
              </Link>
            </div>
            <div className="flex flex-col gap-2.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone-light">
                Contact
              </span>
              <span className="text-sm text-stone">hello@jspwlh.fr</span>
            </div>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-xs text-stone-light sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Jspwlh. Tous droits réservés.</span>
          <span>Fait avec soin pour les artisans de proximité.</span>
        </div>
      </div>
    </footer>
  );
}
