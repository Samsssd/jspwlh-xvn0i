import Link from "next/link";
import { ArrowLeft, RotateCcw, ShieldAlert } from "lucide-react";

export const metadata = {
  title: "Paiement annulé — Jspwlh",
  description: "Votre paiement d'activation d'annonce a été annulé.",
};

export default async function CheckoutCancelPage() {
  return (
    <main className="relative min-h-[calc(100vh-4rem)] overflow-hidden">
      <div className="absolute inset-0 bg-blueprint opacity-50" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-2xl flex-col items-center px-5 py-24 sm:px-8 lg:py-32">
        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-line bg-paper shadow-soft">
          <ShieldAlert
            className="h-9 w-9 text-amber"
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </div>

        <span className="mt-8 inline-flex items-center gap-2 rounded-full border border-line bg-paper/80 px-3 py-1 text-xs font-medium text-stone shadow-soft">
          <RotateCcw className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
          Paiement non finalisé
        </span>

        <h1 className="mt-6 text-center font-display text-4xl leading-tight text-ink sm:text-5xl text-balance">
          Votre activation a été annulée
        </h1>

        <p className="mt-5 max-w-md text-center text-base leading-relaxed text-stone">
          Le processus de paiement n&apos;a pas été finalisé. Aucun montant n&apos;a
          été débité de votre compte. Votre annonce reste inactive tant que
          l&apos;activation n&apos;est pas réglée.
        </p>

        <div className="mt-10 flex w-full flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/dashboard"
            className="inline-flex w-full items-center justify-center gap-2 rounded-[var(--radius-md)] bg-amber px-6 py-3 text-sm font-semibold text-paper shadow-soft transition-colors hover:bg-amber-bright sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
            Retour au tableau de bord
          </Link>
          <Link
            href="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-[var(--radius-md)] border border-line bg-paper px-6 py-3 text-sm font-semibold text-ink shadow-soft transition-colors hover:bg-sand sm:w-auto"
          >
            Retour à l&apos;accueil
          </Link>
        </div>

        <p className="mt-12 max-w-md text-center text-xs leading-relaxed text-stone-light">
          Une question sur l&apos;activation de votre annonce ? Vous pouvez
          reprendre le paiement à tout moment depuis votre tableau de bord
          artisan.
        </p>
      </div>
    </main>
  );
}
