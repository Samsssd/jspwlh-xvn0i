import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { ListingsRow, TABLES } from "@/lib/supabase/tables";
import { ContactReveal } from "@/components/ContactReveal";
import {
  Wrench,
  MapPin,
  ShieldCheck,
  Check,
  ArrowLeft,
  Sparkles,
  Star,
  Building2,
  Briefcase,
  Camera,
} from "lucide-react";

type ListingDetail = ListingsRow;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: listing } = await supabase
    .from(TABLES.listings)
    .select("business_name, trade, city, bio")
    .eq("id", id)
    .eq("is_active", true)
    .maybeSingle();

  if (!listing) {
    return { title: "Annonce introuvable — Jspwlh" };
  }
  const title = `${listing.business_name} — ${listing.trade} à ${listing.city ?? "votre ville"}`;
  const description =
    listing.bio ??
    `${listing.business_name}, artisan ${listing.trade}, intervient à ${listing.city ?? "votre ville"} et alentours.`;
  return { title, description };
}

function splitList(value: string | null): string[] {
  if (!value) return [];
  return String(value)
    .split(/[,\n]/)
    .map((s: string) => s.trim())
    .filter(Boolean);
}

export default async function ListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: listing } = await supabase
    .from(TABLES.listings)
    .select("*")
    .eq("id", id)
    .eq("is_active", true)
    .maybeSingle();

  if (!listing) {
    notFound();
  }

  const row = listing as ListingDetail;
  const services = splitList(row.services);
  const areas = splitList(row.service_area);
  const initials = (row.business_name ?? "?")
    .split(" ")
    .map((w: string) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <main className="overflow-hidden">
      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0 bg-blueprint opacity-60" />
        <div className="relative mx-auto max-w-6xl px-5 pt-10 sm:px-8 lg:pt-14">
          <Link
            href="/directory"
            className="inline-flex items-center gap-2 text-sm font-medium text-stone transition-colors hover:text-amber"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2.2} />
            Retour à l&apos;annuaire
          </Link>
        </div>

        <div className="relative mx-auto grid max-w-6xl items-start gap-10 px-5 pb-20 pt-8 sm:px-8 lg:grid-cols-[380px_1fr] lg:pb-24 lg:pt-10">
          {/* Profile picture card */}
          <div className="lg:sticky lg:top-24">
            <div className="relative overflow-hidden rounded-[var(--radius-2xl)] border border-line bg-paper shadow-lift">
              <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-amber px-3 py-1 text-xs font-semibold text-paper shadow-soft">
                <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2.4} />
                Annonce active
              </div>
              {row.profile_picture_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={row.profile_picture_url}
                  alt={row.business_name ?? "Photo de l'artisan"}
                  className="aspect-[4/5] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[4/5] w-full items-center justify-center bg-gradient-to-br from-sand to-sand-deep">
                  <span className="font-display text-6xl text-amber/70">
                    {initials}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between border-t border-line-soft bg-paper/90 px-5 py-4">
                <div className="flex items-center gap-1.5 text-amber">
                  {[0, 1, 2, 3, 4].map((i: number) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-amber"
                      strokeWidth={1.5}
                    />
                  ))}
                </div>
                <span className="text-xs font-medium text-stone">
                  Artisan de confiance
                </span>
              </div>
            </div>
          </div>

          {/* Identity */}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper/80 px-3 py-1 text-xs font-semibold text-amber shadow-soft">
                <Wrench className="h-3.5 w-3.5" strokeWidth={2.2} />
                {row.trade ?? "Artisan"}
              </span>
              {row.city && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper/80 px-3 py-1 text-xs font-medium text-stone shadow-soft">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={2.2} />
                  {row.city}
                </span>
              )}
            </div>

            <h1 className="mt-5 font-display text-4xl leading-tight text-ink sm:text-5xl">
              {row.business_name ?? "Artisan"}
            </h1>

            {row.bio && (
              <p className="mt-5 max-w-2xl text-balance text-base leading-relaxed text-ink-soft sm:text-lg">
                {row.bio}
              </p>
            )}

            {/* Quick facts */}
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-[var(--radius-lg)] border border-line bg-paper/70 p-4 shadow-soft">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber/10 text-amber">
                  <Briefcase className="h-4.5 w-4.5" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-stone-light">
                    Métier
                  </p>
                  <p className="text-sm font-semibold text-ink">
                    {row.trade ?? "Non précisé"}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-[var(--radius-lg)] border border-line bg-paper/70 p-4 shadow-soft">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber/10 text-amber">
                  <MapPin className="h-4.5 w-4.5" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-stone-light">
                    Ville
                  </p>
                  <p className="text-sm font-semibold text-ink">
                    {row.city ?? "Non précisée"}
                  </p>
                </div>
              </div>
            </div>

            {/* Contact reveal */}
            <div className="mt-7">
              <ContactReveal
                phone={row.phone}
                email={row.email}
                businessName={row.business_name ?? "l'artisan"}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      {services.length > 0 && (
        <section className="relative border-t border-line-soft bg-paper">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
            <div className="flex items-center gap-2 text-amber">
              <Sparkles className="h-4 w-4" strokeWidth={2.4} />
              <span className="text-xs font-semibold uppercase tracking-[0.18em]">
                Services proposés
              </span>
            </div>
            <h2 className="mt-3 font-display text-3xl text-ink sm:text-4xl">
              Ce que {row.business_name ?? "cet artisan"} réalise
            </h2>
            <p className="mt-3 max-w-2xl text-stone">
              Une sélection de prestations courantes. Contactez directement
              l&apos;artisan pour préciser votre projet et obtenir un devis.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s: string, i: number) => (
                <div
                  key={i}
                  className="group flex items-start gap-3 rounded-[var(--radius-lg)] border border-line bg-cream/60 p-5 transition-all hover:border-amber/40 hover:bg-paper hover:shadow-soft"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber/10 text-amber transition-colors group-hover:bg-amber group-hover:text-paper">
                    <Check className="h-4 w-4" strokeWidth={2.6} />
                  </div>
                  <p className="pt-1 text-sm font-medium leading-snug text-ink">
                    {s}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Service area + license */}
      <section className="relative border-t border-line-soft">
        <div className="absolute inset-0 bg-blueprint-fine opacity-50" />
        <div className="relative mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:py-20">
          {/* Service area */}
          <div className="rounded-[var(--radius-2xl)] border border-line bg-paper/90 p-7 shadow-soft">
            <div className="flex items-center gap-2 text-amber">
              <MapPin className="h-4 w-4" strokeWidth={2.4} />
              <span className="text-xs font-semibold uppercase tracking-[0.18em]">
                Zone d&apos;intervention
              </span>
            </div>
            <h3 className="mt-3 font-display text-2xl text-ink">
              Où cet artisan se déplace
            </h3>
            {areas.length > 0 ? (
              <div className="mt-5 flex flex-wrap gap-2">
                {areas.map((a: string, i: number) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-cream px-3 py-1.5 text-sm font-medium text-ink-soft"
                  >
                    <MapPin className="h-3 w-3 text-amber" strokeWidth={2.4} />
                    {a}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-stone">
                Contactez l&apos;artisan pour vérifier s&apos;il intervient dans
                votre commune.
              </p>
            )}
            {row.city && (
              <p className="mt-5 border-t border-line-soft pt-4 text-sm text-stone">
                Basé à{" "}
                <span className="font-semibold text-ink">{row.city}</span>.
              </p>
            )}
          </div>

          {/* License / credentials */}
          <div className="rounded-[var(--radius-2xl)] border border-line bg-paper/90 p-7 shadow-soft">
            <div className="flex items-center gap-2 text-amber">
              <ShieldCheck className="h-4 w-4" strokeWidth={2.4} />
              <span className="text-xs font-semibold uppercase tracking-[0.18em]">
                Licence &amp; garanties
              </span>
            </div>
            <h3 className="mt-3 font-display text-2xl text-ink">
              Un professionnel identifiable
            </h3>
            <ul className="mt-5 space-y-3">
              <li className="flex items-start gap-3 text-sm text-ink-soft">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" strokeWidth={2.6} />
                Annonce activée et visible sur l&apos;annuaire public Jspwlh.
              </li>
              <li className="flex items-start gap-3 text-sm text-ink-soft">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" strokeWidth={2.6} />
                Coordonnées directes, sans intermédiaire ni commission.
              </li>
              <li className="flex items-start gap-3 text-sm text-ink-soft">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" strokeWidth={2.6} />
                Profil renseigné par l&apos;artisan lui-même.
              </li>
            </ul>

            {row.license_photo_url && (
              <div className="mt-6 overflow-hidden rounded-[var(--radius-md)] border border-line">
                <div className="flex items-center gap-2 border-b border-line-soft bg-cream px-4 py-2 text-xs font-medium text-stone">
                  <Camera className="h-3.5 w-3.5" strokeWidth={2.2} />
                  Justificatif de licence
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={row.license_photo_url}
                  alt="Licence professionnelle"
                  className="max-h-72 w-full bg-cream object-contain"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-line-soft bg-ink">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-14 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex items-center gap-2 text-amber-soft">
              <Building2 className="h-4 w-4" strokeWidth={2.2} />
              <span className="text-xs font-semibold uppercase tracking-[0.18em]">
                Travaux à prévoir ?
              </span>
            </div>
            <h2 className="mt-3 font-display text-2xl text-paper sm:text-3xl">
              Contactez {row.business_name ?? "cet artisan"} directement
            </h2>
            <p className="mt-2 max-w-xl text-sm text-sand">
              Pas d&apos;intermédiaire, pas de commission. Vous discutez avec le
              professionnel, vous gérez votre chantier.
            </p>
          </div>
          <Link
            href="/directory"
            className="inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3 text-sm font-semibold text-paper shadow-lift transition-colors hover:bg-amber-bright"
          >
            Voir d&apos;autres artisans
            <ArrowLeft className="h-4 w-4 rotate-180" strokeWidth={2.2} />
          </Link>
        </div>
      </section>
    </main>
  );
}
