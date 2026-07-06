"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { createActivationCheckout } from "@/app/actions/checkout";
import { ACTIVATION_PRICE_LABEL } from "@/lib/payments/catalog";
import {
  Check,
  Clock,
  Lock,
  Zap,
  Loader2,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export function ActivationButton({
  listingId,
  complete,
  activationStatus,
  missingFields,
}: {
  listingId: string | null;
  complete: boolean;
  activationStatus: string | null;
  missingFields: string[];
}) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleActivate = () => {
    if (!listingId) return;
    setError(null);
    startTransition(async () => {
      const r = await createActivationCheckout({ listing_id: listingId });
      if ("error" in r) {
        setError(r.error);
        return;
      }
      window.location.href = r.url;
    });
  };

  if (activationStatus === "paid") {
    return (
      <div className="rounded-xl border border-success/30 bg-success/10 p-6 shadow-soft">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-success/15">
            <Check className="h-5 w-5 text-success" strokeWidth={2.5} />
          </div>
          <div>
            <h3 className="font-display text-lg text-ink">Annonce active</h3>
            <p className="text-sm text-stone">
              Votre annonce est visible par les propriétaires.
            </p>
          </div>
        </div>
        {listingId && (
          <Link
            href={`/directory/${listingId}`}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-amber transition hover:text-amber-bright"
          >
            Voir mon annonce publique
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    );
  }

  if (activationStatus === "pending") {
    return (
      <div className="rounded-xl border border-amber/30 bg-amber/10 p-6 shadow-soft">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber/15">
            <Clock className="h-5 w-5 text-amber" strokeWidth={2.5} />
          </div>
          <div>
            <h3 className="font-display text-lg text-ink">
              Vérification en cours
            </h3>
            <p className="text-sm text-stone">
              Votre paiement est en cours de vérification.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!listingId || !complete) {
    return (
      <div className="rounded-xl border border-line bg-paper p-6 shadow-soft">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sand">
            <Lock className="h-5 w-5 text-stone" strokeWidth={2.5} />
          </div>
          <div>
            <h3 className="font-display text-lg text-ink">
              Activation verrouillée
            </h3>
            <p className="text-sm text-stone">
              {listingId
                ? "Complétez votre profil pour activer votre annonce."
                : "Créez d'abord votre profil pour activer votre annonce."}
            </p>
          </div>
        </div>
        {missingFields.length > 0 && (
          <ul className="mt-4 space-y-1.5">
            {missingFields.map((field: string) => (
              <li
                key={field}
                className="flex items-center gap-2 text-sm text-stone"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-amber/50" />
                {field}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-line bg-paper p-6 shadow-soft">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber/15">
          <Sparkles className="h-5 w-5 text-amber" strokeWidth={2.2} />
        </div>
        <div>
          <h3 className="font-display text-lg text-ink">
            Activez votre annonce
          </h3>
          <p className="text-sm text-stone">
            Votre profil est complet. Mettez votre annonce en ligne.
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-lg bg-cream/60 p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-stone">Paiement unique</span>
          <span className="font-display text-xl text-ink">
            {ACTIVATION_PRICE_LABEL}
          </span>
        </div>
        <p className="mt-1 text-xs text-stone-light">
          Pas d&apos;abonnement, pas de commission sur vos devis.
        </p>
      </div>

      <button
        onClick={handleActivate}
        disabled={isPending}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-amber px-5 py-3 text-sm font-medium text-paper shadow-soft transition hover:bg-amber-bright disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isPending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Zap className="h-4 w-4" />
        )}
        {isPending ? "Redirection…" : "Activer l'annonce"}
      </button>

      {error && <p className="mt-3 text-sm text-amber">{error}</p>}
    </div>
  );
}
