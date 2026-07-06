"use client";
import { useActionState, useState } from "react";
import Link from "next/link";
import { Mail, Lock, User as UserIcon, ArrowRight, Loader2 } from "lucide-react";
import { signIn, signUp, AuthState } from "@/app/actions/auth";

type Mode = "signin" | "signup";

export function AuthForm() {
  const [mode, setMode] = useState<Mode>("signin");
  const [signInState, signInAction, signInPending] = useActionState<
    AuthState | null,
    FormData
  >(signIn, null);
  const [signUpState, signUpAction, signUpPending] = useActionState<
    AuthState | null,
    FormData
  >(signUp, null);

  const pending = signInPending || signUpPending;
  const state = mode === "signin" ? signInState : signUpState;
  const action = mode === "signin" ? signInAction : signUpAction;

  return (
    <div className="rounded-[var(--radius-xl)] border border-line bg-paper/90 p-6 shadow-lift sm:p-8">
      <div className="flex items-center gap-2 rounded-full bg-amber-soft/40 px-3 py-1 text-xs font-medium text-amber w-fit">
        <Sparkles className="h-3.5 w-3.5" strokeWidth={2.2} />
        {mode === "signin" ? "Connexion artisan" : "Inscription artisan"}
      </div>

      <h2 className="mt-5 font-display text-2xl text-[var(--color-ink)]">
        {mode === "signin"
          ? "Bon retour parmi nous"
          : "Créez votre compte artisan"}
      </h2>
      <p className="mt-2 text-sm text-[var(--color-stone)]">
        {mode === "signin"
          ? "Connectez-vous pour gérer votre annonce."
          : "Rejoignez l&apos;annuaire en deux minutes."}
      </p>

      <div className="mt-6 grid grid-cols-2 gap-1 rounded-[var(--radius-md)] border border-line bg-cream p-1">
        <button
          type="button"
          onClick={() => setMode("signin")}
          className={`rounded-[calc(var(--radius-md)-0.25rem)] px-3 py-2 text-sm font-medium transition ${
            mode === "signin"
              ? "bg-paper text-[var(--color-ink)] shadow-soft"
              : "text-[var(--color-stone)] hover:text-[var(--color-ink-soft)]"
          }`}
        >
          Connexion
        </button>
        <button
          type="button"
          onClick={() => setMode("signup")}
          className={`rounded-[calc(var(--radius-md)-0.25rem)] px-3 py-2 text-sm font-medium transition ${
            mode === "signup"
              ? "bg-paper text-[var(--color-ink)] shadow-soft"
              : "text-[var(--color-stone)] hover:text-[var(--color-ink-soft)]"
          }`}
        >
          Inscription
        </button>
      </div>

      <form action={action} className="mt-6 space-y-4">
        {mode === "signup" && (
          <Field
            id="full_name"
            label="Nom complet"
            icon={<UserIcon className="h-4 w-4" />}
            type="text"
            name="full_name"
            placeholder="Jean Dupont"
            autoComplete="name"
            required
          />
        )}
        <Field
          id="email"
          label="E-mail"
          icon={<Mail className="h-4 w-4" />}
          type="email"
          name="email"
          placeholder="vous@exemple.fr"
          autoComplete="email"
          required
        />
        <Field
          id="password"
          label="Mot de passe"
          icon={<Lock className="h-4 w-4" />}
          type="password"
          name="password"
          placeholder="••••••••"
          autoComplete={mode === "signin" ? "current-password" : "new-password"}
          required
          minLength={6}
        />

        {state?.error && (
          <p className="rounded-[var(--radius-sm)] bg-amber/10 px-3 py-2 text-sm text-amber">
            {state.error}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="group flex w-full items-center justify-center gap-2 rounded-[var(--radius-md)] bg-amber px-4 py-3 text-sm font-semibold text-paper shadow-soft transition hover:bg-amber-bright disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              {mode === "signin" ? "Se connecter" : "Créer mon compte"}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </form>

      <p className="mt-6 text-center text-xs text-[var(--color-stone-light)]">
        {mode === "signin" ? (
          <>
            Pas encore de compte ?{" "}
            <button
              type="button"
              onClick={() => setMode("signup")}
              className="font-medium text-ochre underline-offset-2 hover:underline"
            >
              Inscrivez-vous
            </button>
          </>
        ) : (
          <>
            Déjà inscrit ?{" "}
            <button
              type="button"
              onClick={() => setMode("signin")}
              className="font-medium text-ochre underline-offset-2 hover:underline"
            >
              Connectez-vous
            </button>
          </>
        )}
      </p>

      <p className="mt-4 text-center text-xs text-[var(--color-stone-light)]">
        <Link href="/" className="hover:text-[var(--color-stone)]">
          ← Retour à l&apos;accueil
        </Link>
      </p>
    </div>
  );
}

type FieldProps = {
  id: string;
  label: string;
  icon: React.ReactNode;
  type: string;
  name: string;
  placeholder?: string;
  autoComplete?: string;
  required?: boolean;
  minLength?: number;
};

function Field({
  id,
  label,
  icon,
  type,
  name,
  placeholder,
  autoComplete,
  required,
  minLength,
}: FieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-medium text-[var(--color-ink-soft)]"
      >
        {label}
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-stone-light)]">
          {icon}
        </span>
        <input
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required={required}
          minLength={minLength}
          className="w-full rounded-[var(--radius-md)] border border-line bg-cream/60 px-10 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-stone-light)] transition focus:border-amber focus:bg-paper focus:outline-none focus:ring-2 focus:ring-amber/20"
        />
      </div>
    </div>
  );
}

import { Sparkles } from "lucide-react";
