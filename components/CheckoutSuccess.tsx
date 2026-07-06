"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Check, Clock, Loader2, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

type CheckoutStatus = "success" | "pending" | "verifying";

const CONTENT: Record<
  CheckoutStatus,
  {
    icon: typeof Check;
    title: string;
    body: string;
    accent: string;
  }
> = {
  success: {
    icon: Check,
    title: "Paiement confirmé",
    body: "Votre annonce est désormais active sur l'annuaire. Les propriétaires de votre région peuvent vous contacter dès maintenant.",
    accent: "var(--color-success)",
  },
  pending: {
    icon: Clock,
    title: "Paiement en attente",
    body: "Votre paiement est en cours de traitement. Vous pouvez vérifier l'état de votre annonce sur votre tableau de bord.",
    accent: "var(--color-amber)",
  },
  verifying: {
    icon: Loader2,
    title: "Vérification en cours",
    body: "Nous vérifions l'état de votre paiement. Rafraîchissez la page dans quelques instants.",
    accent: "var(--color-stone)",
  },
};

export function CheckoutSuccess({ status }: { status: CheckoutStatus }) {
  const router = useRouter();
  const [countdown, setCountdown] = useState(3);
  const content = CONTENT[status];
  const Icon = content.icon;

  useEffect(() => {
    if (status !== "success") return;
    const timer = setTimeout(() => router.push("/dashboard"), 3500);
    const interval = setInterval(
      () => setCountdown((c: number) => Math.max(0, c - 1)),
      1000
    );
    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [status, router]);

  return (
    <section className="relative flex min-h-[60vh] items-center justify-center px-5 py-20">
      <div className="absolute inset-0 bg-blueprint opacity-50" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative w-full max-w-lg rounded-2xl border border-line bg-paper p-8 shadow-lift sm:p-10"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.4, type: "spring", stiffness: 200 }}
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full"
          style={{
            backgroundColor: `color-mix(in srgb, ${content.accent} 12%, transparent)`,
          }}
        >
          <Icon
            className={`h-8 w-8 ${status === "verifying" ? "animate-spin" : ""}`}
            style={{ color: content.accent }}
            strokeWidth={2.5}
          />
        </motion.div>

        <h1 className="mt-6 text-center font-display text-2xl font-semibold text-ink sm:text-3xl">
          {content.title}
        </h1>
        <p className="mt-3 text-center text-sm leading-relaxed text-stone sm:text-base">
          {content.body}
        </p>

        {status === "success" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 space-y-3"
          >
            <div className="flex items-center justify-center gap-2 rounded-lg bg-sand px-4 py-3 text-sm text-stone">
              <Sparkles className="h-4 w-4 text-ochre" strokeWidth={2.2} />
              <span>
                Redirection vers votre tableau de bord dans {countdown}s…
              </span>
            </div>
            <Link
              href="/dashboard"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-amber px-4 py-3 text-sm font-medium text-paper transition-colors hover:bg-amber-bright"
            >
              Accéder à mon tableau de bord
              <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
            </Link>
          </motion.div>
        )}

        {status !== "success" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8"
          >
            <Link
              href="/dashboard"
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-line bg-paper px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-sand"
            >
              Retour au tableau de bord
              <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
            </Link>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
