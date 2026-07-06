import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AuthForm } from "@/components/AuthForm";

export default async function AuthPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <main className="relative min-h-[calc(100vh-4rem)] overflow-hidden">
      <div className="absolute inset-0 bg-blueprint opacity-50" />
      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid w-full gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="hidden flex-col justify-center lg:flex">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-paper/80 px-3 py-1 text-xs font-medium text-ochre shadow-soft">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={2.2} />
              Espace artisan
            </span>
            <h1 className="mt-6 font-display text-4xl leading-tight text-[var(--color-ink)] text-balance">
              Rejoignez l&apos;annuaire des artisans de proximité.
            </h1>
            <p className="mt-5 max-w-md text-[var(--color-stone)] leading-relaxed">
              Créez votre compte en deux minutes, bâtissez un profil qui
              inspire confiance, puis activez votre annonce pour être visible
              par les propriétaires de votre région.
            </p>

            <ul className="mt-8 space-y-4">
              {BENEFITS.map((b: Benefit, i: number) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-soft/60 text-amber">
                    <Check className="h-4 w-4" strokeWidth={2.4} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-ink-soft)]">
                      {b.title}
                    </p>
                    <p className="text-sm text-[var(--color-stone)]">
                      {b.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="mx-auto w-full max-w-md">
            <AuthForm />
          </div>
        </div>
      </div>
    </main>
  );
}

type Benefit = { title: string; body: string };

const BENEFITS: Benefit[] = [
  {
    title: "Profil professionnel public",
    body: "Photo, licence, services et zone d&apos;intervention.",
  },
  {
    title: "Contact direct, sans commission",
    body: "Les propriétaires vous écrivent, vous gardez 100 % de vos devis.",
  },
  {
    title: "Activation en un paiement",
    body: "Pas d&apos;abonnement, pas d&apos;engagement caché.",
  },
];

import { Sparkles, Check } from "lucide-react";
