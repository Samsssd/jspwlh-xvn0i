"use client";

import { useState, useEffect, type ChangeEvent } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Search, MapPin, Wrench, X, ChevronDown } from "lucide-react";

type DirectoryFiltersProps = {
  trades: string[];
  cities: string[];
  currentQuery: string;
  currentTrade: string;
  currentCity: string;
};

export function DirectoryFilters({
  trades,
  cities,
  currentQuery,
  currentTrade,
  currentCity,
}: DirectoryFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState(currentQuery);
  const [trade, setTrade] = useState(currentTrade);
  const [city, setCity] = useState(currentCity);

  useEffect(() => {
    const t = setTimeout(() => {
      const params = new URLSearchParams();
      if (query.trim()) params.set("q", query.trim());
      if (trade) params.set("trade", trade);
      if (city) params.set("city", city);
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname);
    }, 300);
    return () => clearTimeout(t);
  }, [query, trade, city, router, pathname]);

  const hasFilters = Boolean(query.trim() || trade || city);

  const clearAll = () => {
    setQuery("");
    setTrade("");
    setCity("");
  };

  return (
    <div className="rounded-[var(--radius-lg)] border border-line bg-paper p-4 shadow-soft sm:p-5">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {/* Search input */}
        <div className="relative lg:col-span-2">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-light"
            strokeWidth={2}
          />
          <input
            type="text"
            value={query}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
            placeholder="Rechercher un artisan, un métier…"
            className="w-full rounded-[var(--radius-md)] border border-line bg-cream py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-stone-light focus:border-amber focus:outline-none focus:ring-2 focus:ring-amber/20"
          />
        </div>

        {/* Trade filter */}
        <div className="relative">
          <Wrench
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-light"
            strokeWidth={2}
          />
          <select
            value={trade}
            onChange={(e: ChangeEvent<HTMLSelectElement>) => setTrade(e.target.value)}
            className="w-full appearance-none rounded-[var(--radius-md)] border border-line bg-cream py-2.5 pl-10 pr-9 text-sm text-ink focus:border-amber focus:outline-none focus:ring-2 focus:ring-amber/20"
          >
            <option value="">Tous les métiers</option>
            {trades.map((t: string) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-light"
            strokeWidth={2}
          />
        </div>

        {/* City filter */}
        <div className="relative">
          <MapPin
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-light"
            strokeWidth={2}
          />
          <select
            value={city}
            onChange={(e: ChangeEvent<HTMLSelectElement>) => setCity(e.target.value)}
            className="w-full appearance-none rounded-[var(--radius-md)] border border-line bg-cream py-2.5 pl-10 pr-9 text-sm text-ink focus:border-amber focus:outline-none focus:ring-2 focus:ring-amber/20"
          >
            <option value="">Toutes les villes</option>
            {cities.map((c: string) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-light"
            strokeWidth={2}
          />
        </div>
      </div>

      {/* Active filter chips */}
      {hasFilters && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs text-stone">Filtres actifs :</span>
          {query.trim() && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-soft/40 px-2.5 py-1 text-xs font-medium text-amber">
              « {query.trim()} »
            </span>
          )}
          {trade && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-soft/40 px-2.5 py-1 text-xs font-medium text-amber">
              {trade}
            </span>
          )}
          {city && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-soft/40 px-2.5 py-1 text-xs font-medium text-amber">
              {city}
            </span>
          )}
          <button
            type="button"
            onClick={clearAll}
            className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-stone transition-colors hover:text-ink"
          >
            <X className="h-3 w-3" strokeWidth={2.2} />
            Effacer
          </button>
        </div>
      )}
    </div>
  );
}
