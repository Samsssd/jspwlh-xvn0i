import Link from "next/link";
import {
  ArrowRight,
  Search,
  Camera,
  CreditCard,
  MessagesSquare,
  Wrench,
  ShieldCheck,
  MapPin,
  Sparkles,
} from "lucide-react";
import { HeroScene } from "@/components/HeroScene";

const FEATURES = [
  {
    icon: Camera,
    title: "Un profil qui inspire confiance",
    body: "Photo de profil, licence professionnelle, services et zone d&apos;intervention : tout ce qu&apos;un propriétaire veut vérifier avant de vous contacter.",
  },
  {
    icon: Search,
    title: "Une visibilité locale réelle",
    body: "Apparaissez dans l&apos;annuaire consulté chaque jour par des propriétaires de votre région, filtrable par métier et par ville.",
  },
  {
    icon: CreditCard,
    title: "Une activation simple et transparente",
    body: "Un paiement unique, votre annonce est en ligne. Pas d&apos;abonnement caché, pas d&apos;engagement, pas de commission sur vos devis.",
  },
  {
    icon: MessagesSquare,
    title: "Le contact direct, sans intermédiaire",
    body: "Vos coordonnées sont accessibles aux propriétaires. Vous discutez directement, vous gérez votre agenda, vous gardez 100 % de votre travail.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Créez votre compte",
    body: "Inscription en deux minutes avec votre e-mail. Vous êtes immédiatement dans votre espace artisan.",
  },
  {
    n: "02",
    title: "Complétez votre profil",
    body: "Ajoutez votre photo, votre licence, vos services et votre zone. Plus c&apos;est complet, plus ça convertit.",
  },
  {
    n: "03",
    title: "Activez votre annonce",
    body: "Un paiement unique met votre annonce en ligne sur l&apos;annuaire public, visible par les propriétaires.",
  },
  {
    n: "04",
    title: "Recevez des demandes",
    body: "Les propriétaires vous contactent directement. Vous gérez vos chantiers, sans intermédiaire ni commission.",
  },
];

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0 bg-blueprint opacity-60" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-2 lg:pb-28 lg:pt-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/80 px-3 py-1 text-xs font-medium text-ochre shadow-soft">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={2.2} />
              L&apos;annuaire des artisans de proximité
            </span>

            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl text-balance">
              L&apos;artisan qu&apos;il vous faut,{" "}
              <span className="text-amber">juste à côté.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone">
              Jspwlh met en relation les artisans et entrepreneurs indépendants
              avec les propriétaires de leur région. Inscrivez votre entreprise,
              activez votre annonce, recevez des demandes — sans intermédiaire.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/auth"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-amber px-6 py-3.5 text-base font-semibold text-paper shadow-soft transition-all hover:bg-amber-bright hover:shadow-lift"
              >
                Inscrivez votre entreprise
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  strokeWidth={2.4}
                />
              </Link>
              <Link
                href="/directory"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-paper px-6 py-3.5 text-base font-semibold text-ink transition-colors hover:bg-sand"
              >
                <Search className="h-4 w-4" strokeWidth={2.2} />
                Parcourir l&apos;annuaire
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-stone">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-success" strokeWidth={2.2} />
                Profils vérifiés
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-amber" strokeWidth={2.2} />
                Recherche par ville
              </span>
              <span className="inline-flex items-center gap-2">
                <Wrench className="h-4 w-4 text-ochre" strokeWidth={2.2} />
                Tous les corps de métier
              </span>
            </div>
          </div>

          <div className="relative">
            <HeroScene />
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="border-y border-line bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px px-5 sm:px-8 lg:grid-cols-4">
          {[
            { v: "1 200+", l: "Artisans inscrits" },
            { v: "18", l: "Corps de métier" },
            { v: "94%", l: "Profils complétés" },
            { v: "0%", l: "Commission sur vos devis" },
          ].map((s) => (
            <div key={s.l} className="px-2 py-8 text-center sm:py-10">
              <p className="font-display text-3xl font-semibold text-amber-soft sm:text-4xl">
                {s.v}
              </p>
              <p className="mt-2 text-xs uppercase tracking-wider text-paper/60 sm:text-sm">
                {s.l}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-amber">
            Pourquoi Jspwlh
          </span>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl text-balance">
            Un outil simple pour les artisans qui veulent être trouvés.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-stone">
            Pas de marketplace qui prend une commission. Pas d&apos;algorithme
            opaque. Juste votre profil, en ligne, là où les propriétaires
            cherchent.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                className="group relative flex flex-col rounded-xl border border-line bg-paper p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber/10 text-amber transition-colors group-hover:bg-amber group-hover:text-paper">
                  <Icon className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-ink">
                  {f.title}
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed text-stone"
                  dangerouslySetInnerHTML={{ __html: f.body }}
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* How it works */}
      <section className="relative border-y border-line bg-sand/50">
        <div className="absolute inset-0 bg-blueprint-fine opacity-50" />
        <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-amber">
                Comment ça marche
              </span>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl text-balance">
                De l&apos;inscription au premier chantier.
              </h2>
            </div>
            <p className="max-w-sm text-base leading-relaxed text-stone">
              Quatre étapes. Aucune compétence technique. Vous êtes en ligne
              avant la fin de la journée.
            </p>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <div key={s.n} className="flex flex-col bg-paper p-7">
                <span className="font-display text-5xl font-semibold text-sand-deep">
                  {s.n}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-ink">
                  {s.title}
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed text-stone"
                  dangerouslySetInnerHTML={{ __html: s.body }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="relative overflow-hidden rounded-2xl bg-ink px-8 py-16 text-center shadow-lift sm:px-16 sm:py-20">
          <div className="absolute inset-0 bg-blueprint-fine opacity-30" />
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-amber/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-amber/10 blur-3xl" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-display text-4xl font-semibold leading-tight text-paper sm:text-5xl text-balance">
              Votre prochain chantier est à une annonce près.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-paper/70">
              Rejoignez les artisans qui ont choisi la visibilité locale sans
              intermédiaire. Inscrivez-vous, complétez votre profil, activez
              votre annonce.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/auth"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-amber px-7 py-3.5 text-base font-semibold text-paper shadow-soft transition-all hover:bg-amber-bright hover:shadow-lift"
              >
                Créer mon compte artisan
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  strokeWidth={2.4}
                />
              </Link>
              <Link
                href="/directory"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-paper/20 px-7 py-3.5 text-base font-semibold text-paper transition-colors hover:bg-paper/10"
              >
                Voir l&apos;annuaire
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
