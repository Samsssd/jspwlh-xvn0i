"use client";

import { motion } from "framer-motion";
import { Wrench, Star, MapPin, Phone, Check } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroScene() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
      <div className="absolute inset-0 bg-blueprint-fine opacity-70" />

      <motion.div
        className="absolute -left-3 top-6 w-44 rounded-xl border border-line bg-paper p-4 shadow-lift sm:w-52"
        initial={{ opacity: 0, y: 24, rotate: -4 }}
        animate={{ opacity: 1, y: 0, rotate: -4 }}
        transition={{ duration: 0.7, ease, delay: 0.15 }}
      >
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber/10 text-amber">
            <Wrench className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <div>
            <p className="text-sm font-semibold text-ink">Atelier Bois &amp; Co</p>
            <p className="text-xs text-stone">Menuiserie · Lyon</p>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-1 text-amber">
          {[0, 1, 2, 3, 4].map((i: number) => (
            <Star key={i} className="h-3.5 w-3.5 fill-amber" strokeWidth={0} />
          ))}
          <span className="ml-1 text-xs text-stone">4,9 · 32 avis</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {["Placards", "Parquet", "Sur-mesure"].map((t: string) => (
            <span
              key={t}
              className="rounded-full bg-sand px-2 py-0.5 text-[11px] font-medium text-ink-soft"
            >
              {t}
            </span>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="absolute right-0 top-0 w-40 rounded-xl border border-line bg-ink p-4 text-paper shadow-lift sm:w-44"
        initial={{ opacity: 0, y: -16, rotate: 5 }}
        animate={{ opacity: 1, y: 0, rotate: 5 }}
        transition={{ duration: 0.7, ease, delay: 0.3 }}
      >
        <p className="font-display text-3xl font-semibold text-amber-soft">+38%</p>
        <p className="mt-1 text-xs leading-snug text-paper/70">
          de demandes reçues après activation
        </p>
      </motion.div>

      <motion.div
        className="absolute bottom-4 left-2 w-56 rounded-xl border border-line bg-paper p-4 shadow-lift sm:w-64"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease, delay: 0.45 }}
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-stone-light">
          Profil vérifié
        </p>
        <ul className="mt-2.5 space-y-1.5">
          {["Photo de profil", "Licence professionnelle", "Zone d&apos;intervention"].map(
            (item: string, i: number) => (
              <li key={i} className="flex items-center gap-2 text-sm text-ink">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-success/15 text-success">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                <span dangerouslySetInnerHTML={{ __html: item }} />
              </li>
            )
          )}
        </ul>
        <div className="mt-3 flex items-center gap-2 border-t border-line pt-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-sand text-ink">
            <Phone className="h-3.5 w-3.5" strokeWidth={2.2} />
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-sand text-ink">
            <MapPin className="h-3.5 w-3.5" strokeWidth={2.2} />
          </span>
          <span className="text-xs text-stone">Contact direct</span>
        </div>
      </motion.div>

      <motion.div
        className="absolute -bottom-3 right-6 h-20 w-20 rounded-2xl bg-amber shadow-lift"
        initial={{ opacity: 0, scale: 0.6, rotate: 12 }}
        animate={{ opacity: 1, scale: 1, rotate: 12 }}
        transition={{ duration: 0.6, ease, delay: 0.6 }}
      />
    </div>
  );
}
