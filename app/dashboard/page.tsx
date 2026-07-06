import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { TABLES, ListingsRow, ActivationsRow } from "@/lib/supabase/tables";
import { DashboardProfileForm } from "@/components/DashboardProfileForm";
import { ActivationButton } from "@/components/ActivationButton";
import { Check, Clock, Wrench, ArrowRight } from "lucide-react";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth");
  }

  const { data: rawListing } = await supabase
    .from(TABLES.listings)
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();

  const { data: rawActivation } = await supabase
    .from(TABLES.activations)
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  const listing: ListingsRow | null = rawListing as ListingsRow | null;
  const activation: ActivationsRow | null =
    rawActivation as ActivationsRow | null;

  const profileComplete = Boolean(
    listing?.business_name &&
      listing?.trade &&
      listing?.phone &&
      listing?.city &&
      listing?.profile_picture_url &&
      listing?.license_photo_url,
  );

  const activationStatus = activation?.payment_status ?? null;
  const isLive = activationStatus === "paid";

  const fullName = user.user_metadata?.full_name;
  const displayName =
    typeof fullName === "string" && fullName.length > 0
      ? fullName
      : (user.email ?? "");
  const userEmail = user.email ?? "";

  const missingFields: string[] = [];
  if (!listing?.business_name) missingFields.push("Nom de l'entreprise");
  if (!listing?.trade) missingFields.push("Métier");
  if (!listing?.phone) missingFields.push("Téléphone");
  if (!listing?.city) missingFields.push("Ville");
  if (!listing?.profile_picture_url) missingFields.push("Photo de profil");
  if (!listing?.license_photo_url) missingFields.push("Photo de licence");

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 lg:py-16">
      <div className="mb-8">
        <h1 className="font-display text-3xl text-ink sm:text-4xl">
          Tableau de bord
        </h1>
        <p className="mt-2 text-stone">
          Bonjour,{" "}
          <span className="font-medium text-ink-soft">{displayName}</span>
        </p>
      </div>

      <div className="mb-8">
        {isLive ? (
          <div className="flex items-center gap-3 rounded-xl border border-success/30 bg-success/10 px-5 py-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-success/15">
              <Check className="h-5 w-5 text-success" strokeWidth={2.5} />
            </div>
            <div>
              <p className="font-medium text-ink">
                Votre annonce est en ligne
              </p>
              <p className="text-sm text-stone">
                Les propriétaires peuvent vous trouver dans l&apos;annuaire.
              </p>
            </div>
          </div>
        ) : activationStatus === "pending" ? (
          <div className="flex items-center gap-3 rounded-xl border border-amber/30 bg-amber/10 px-5 py-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber/15">
              <Clock className="h-5 w-5 text-amber" strokeWidth={2.5} />
            </div>
            <div>
              <p className="font-medium text-ink">
                Paiement en cours de vérification
              </p>
              <p className="text-sm text-stone">
                Votre annonce sera active dès que le paiement sera confirmé.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3 rounded-xl border border-line bg-sand/60 px-5 py-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sand-deep/40">
              <Wrench className="h-5 w-5 text-stone" strokeWidth={2.5} />
            </div>
            <div>
              <p className="font-medium text-ink">
                Votre annonce n&apos;est pas encore activée
              </p>
              <p className="text-sm text-stone">
                Complétez votre profil et activez votre annonce pour apparaître
                dans l&apos;annuaire.
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <DashboardProfileForm listing={listing} userEmail={userEmail} />

        <div className="space-y-6 lg:sticky lg:top-8 lg:self-start">
          <ActivationButton
            listingId={listing?.id ?? null}
            complete={profileComplete}
            activationStatus={activationStatus}
            missingFields={missingFields}
          />

          {isLive && listing && (
            <div className="rounded-xl border border-line bg-paper p-5 shadow-soft">
              <h3 className="font-display text-lg text-ink">
                Votre page publique
              </h3>
              <p className="mt-1 text-sm text-stone">
                Consultez votre annonce telle que la voient les propriétaires.
              </p>
              <Link
                href={`/directory/${listing.id}`}
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-amber transition hover:text-amber-bright"
              >
                Voir mon annonce
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
