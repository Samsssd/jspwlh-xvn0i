import Link from "next/link";
import { MapPin, Wrench, Search, Users, ArrowRight } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { TABLES, ListingsRow } from "@/lib/supabase/tables";
import { DirectoryFilters } from "@/components/DirectoryFilters";

type SearchParams = { q?: string; trade?: string; city?: string };

export default async function DirectoryPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const supabase = await createClient();
  const sp = await searchParams;
  const q = sp.q ?? "";
  const tradeFilter = sp.trade ?? "";
  const cityFilter = sp.city ?? "";

  // Filtered listings
  let queryBuilder = supabase
    .from(TABLES.listings)
    .select("*")
    .eq("is_active", true);

  if (tradeFilter) {
    queryBuilder = queryBuilder.eq("trade", tradeFilter);
  }
  if (cityFilter) {
    queryBuilder = queryBuilder.eq("city", cityFilter);
  }
  if (q.trim()) {
    const sanitized = q.trim().replace(/[%_,()]/g, "").trim();
    if (sanitized) {
      queryBuilder = queryBuilder.or(
        `business_name.ilike.%${sanitized}%,trade.ilike.%${sanitized}%,services.ilike.%${sanitized}%,bio.ilike.%${sanitized}%,city.ilike.%${sanitized}%`
      );
    }
  }

  const { data: listings } = await queryBuilder.order("business_name", {
    ascending: true,
  });

  // All active listings for filter dropdown options
  const { data: allActive } = await supabase
    .from(TABLES.listings)
    .select("trade, city")
    .eq("is_active", true);

  const trades = Array.from(
    new Set(
      (allActive ?? [])
        .map((l: { trade: string | null }) => l.trade)
        .filter((t): t is string => t != null && t.length > 0)
    )
  ).sort((a: string, b: string) => a.localeCompare(b));

  const cities = Array.from(
    new Set(
      (allActive ?? [])
        .map((l: { city: string | null }) => l.city)
        .filter((c): c is string => c != null && c.length > 0)
    )
  ).sort((a: string, b: string) => a.localeCompare(b));

  const results = (listings ?? []) as ListingsRow[];
  const hasFilters = Boolean(q || tradeFilter || cityFilter);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative border-b border-line bg-paper">
        <div className="absolute inset-0 bg-blueprint opacity-50" />
        <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-14 sm:px-8 lg:pb-16 lg:pt-20">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-ochre">
            <Users className="h-4 w-4" strokeWidth={2.2} />
            <span>L&apos;annuaire</span>
          </div>
          <h1 className="mt-4 max-w-2xl font-display text-4xl leading-tight text-ink sm:text-5xl">
            Trouvez l&apos;artisan qu&apos;il vous faut, près de chez vous
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-stone">
            Parcourez les profils d&apos;artisans indépendants actifs dans votre
            région. Filtrez par métier et par ville, puis contactez-les
            directement.
          </p>
        </div>
      </section>

      {/* Main content */}
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:py-12">
        {/* Filters */}
        <DirectoryFilters
          trades={trades}
          cities={cities}
          currentQuery={q}
          currentTrade={tradeFilter}
          currentCity={cityFilter}
        />

        {/* Results count */}
        <div className="mt-6 flex items-center justify-between border-b border-line-soft pb-4">
          <p className="text-sm text-stone">
            {results.length === 0
              ? "Aucun artisan trouvé"
              : results.length === 1
                ? "1 artisan"
                : `${results.length} artisans`}
            {hasFilters ? " pour votre recherche" : " actifs"}
          </p>
        </div>

        {/* Results grid or empty state */}
        {results.length > 0 ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((listing: ListingsRow) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        ) : (
          <EmptyState hasFilters={hasFilters} />
        )}
      </div>
    </div>
  );
}

function ListingCard({ listing }: { listing: ListingsRow }) {
  const services = listing.services ?? "";
  const bio = listing.bio ?? "";
  const profilePic = listing.profile_picture_url;
  const preview = services || bio;

  return (
    <Link
      href={`/directory/${listing.id}`}
      className="group flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-line bg-paper shadow-soft transition-all duration-200 hover:shadow-lift hover:border-sand-deep"
    >
      {/* Profile picture or fallback */}
      <div className="relative h-40 overflow-hidden bg-sand">
        {profilePic ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={profilePic}
            alt={listing.business_name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sand to-sand-deep">
            <Wrench className="h-12 w-12 text-amber/40" strokeWidth={1.5} />
          </div>
        )}
        <div className="absolute left-3 top-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-paper/95 px-3 py-1 text-xs font-medium text-amber shadow-soft">
            <Wrench className="h-3 w-3" strokeWidth={2.2} />
            {listing.trade}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg leading-snug text-ink">
          {listing.business_name}
        </h3>
        <div className="mt-2 flex items-center gap-1.5 text-sm text-stone">
          <MapPin className="h-3.5 w-3.5 text-amber/70" strokeWidth={2} />
          <span>{listing.city}</span>
        </div>
        {preview && (
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-stone-light">
            {preview}
          </p>
        )}
        <div className="mt-4 flex items-center gap-1.5 text-sm font-medium text-amber transition-colors group-hover:text-amber-bright">
          <span>Voir le profil</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
            strokeWidth={2.2}
          />
        </div>
      </div>
    </Link>
  );
}

function EmptyState({ hasFilters }: { hasFilters: boolean }) {
  return (
    <div className="mt-12 flex flex-col items-center justify-center rounded-[var(--radius-lg)] border border-dashed border-line bg-paper/50 px-6 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sand">
        <Search className="h-6 w-6 text-stone" strokeWidth={1.8} />
      </div>
      <h3 className="mt-4 font-display text-xl text-ink">
        {hasFilters ? "Aucun résultat" : "Aucun artisan actif"}
      </h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-stone">
        {hasFilters
          ? "Essayez d&apos;élargir votre recherche en modifiant ou en supprimant certains filtres."
          : "Les artisans n&apos;ont pas encore activé leur annonce. Revenez bientôt."}
      </p>
    </div>
  );
}
