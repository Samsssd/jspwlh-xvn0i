"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, Copy, Check, Eye } from "lucide-react";

type ContactRevealProps = {
  phone: string | null;
  email: string | null;
  businessName: string;
};

export function ContactReveal({ phone, email, businessName }: ContactRevealProps) {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState<"phone" | "email" | null>(null);

  const hasContact = Boolean(phone || email);

  async function copyContact(kind: "phone" | "email", value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      setCopied(null);
    }
  }

  if (!hasContact) {
    return (
      <div className="rounded-[var(--radius-lg)] border border-line bg-cream/60 p-5 text-sm text-stone">
        Les coordonnées de cet artisan ne sont pas disponibles publiquement.
      </div>
    );
  }

  return (
    <div className="rounded-[var(--radius-xl)] border border-line bg-paper/90 p-5 shadow-soft">
      <AnimatePresence mode="wait">
        {!revealed ? (
          <motion.div
            key="cta"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="text-sm font-semibold text-ink">
                Coordonnées de {businessName}
              </p>
              <p className="text-xs text-stone">
                Disponibles en un clic, sans inscription.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-amber px-5 py-2.5 text-sm font-semibold text-paper shadow-soft transition-colors hover:bg-amber-bright"
            >
              <Eye className="h-4 w-4" strokeWidth={2.2} />
              Afficher les coordonnées
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="contacts"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="space-y-3"
          >
            {phone && (
              <div className="flex items-center justify-between gap-3 rounded-[var(--radius-md)] border border-line-soft bg-cream/60 px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber/10 text-amber">
                    <Phone className="h-4 w-4" strokeWidth={2.2} />
                  </div>
                  <div>
                    <p className="text-[0.65rem] font-medium uppercase tracking-wide text-stone-light">
                      Téléphone
                    </p>
                    <a
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                      className="text-sm font-semibold text-ink transition-colors hover:text-amber"
                    >
                      {phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyContact("phone", phone)}
                  aria-label="Copier le numéro"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-stone transition-colors hover:bg-amber/10 hover:text-amber"
                >
                  {copied === "phone" ? (
                    <Check className="h-4 w-4 text-success" strokeWidth={2.4} />
                  ) : (
                    <Copy className="h-4 w-4" strokeWidth={2} />
                  )}
                </button>
              </div>
            )}

            {email && (
              <div className="flex items-center justify-between gap-3 rounded-[var(--radius-md)] border border-line-soft bg-cream/60 px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber/10 text-amber">
                    <Mail className="h-4 w-4" strokeWidth={2.2} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[0.65rem] font-medium uppercase tracking-wide text-stone-light">
                      E-mail
                    </p>
                    <a
                      href={`mailto:${email}`}
                      className="block truncate text-sm font-semibold text-ink transition-colors hover:text-amber"
                    >
                      {email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyContact("email", email)}
                  aria-label="Copier l'adresse e-mail"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-stone transition-colors hover:bg-amber/10 hover:text-amber"
                >
                  {copied === "email" ? (
                    <Check className="h-4 w-4 text-success" strokeWidth={2.4} />
                  ) : (
                    <Copy className="h-4 w-4" strokeWidth={2} />
                  )}
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
