"use client";

import {
  useState,
  useTransition,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { createListing, updateListing } from "@/app/actions/listings";
import { getUploadTicket } from "@/app/actions/upload";
import { uploadToBucket } from "@/lib/storage/upload-client";
import { ListingsRow } from "@/lib/supabase/tables";
import { Camera, FileText, Check, Loader2, Save, X } from "lucide-react";

type FormState = {
  business_name: string;
  trade: string;
  services: string;
  bio: string;
  phone: string;
  email: string;
  city: string;
  service_area: string;
  profile_picture_url: string;
  license_photo_url: string;
};

function initState(listing: ListingsRow | null, userEmail: string): FormState {
  return {
    business_name: listing?.business_name ?? "",
    trade: listing?.trade ?? "",
    services: listing?.services ?? "",
    bio: listing?.bio ?? "",
    phone: listing?.phone ?? "",
    email: listing?.email ?? userEmail,
    city: listing?.city ?? "",
    service_area: listing?.service_area ?? "",
    profile_picture_url: listing?.profile_picture_url ?? "",
    license_photo_url: listing?.license_photo_url ?? "",
  };
}

export function DashboardProfileForm({
  listing,
  userEmail,
}: {
  listing: ListingsRow | null;
  userEmail: string;
}) {
  const [form, setForm] = useState<FormState>(() =>
    initState(listing, userEmail),
  );
  const [isPending, startTransition] = useTransition();
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleFile = async (
    field: "profile_picture_url" | "license_photo_url",
    file: File,
  ) => {
    setUploadingField(field);
    setUploadError(null);
    try {
      const t = await getUploadTicket({
        filename: file.name,
        contentType: file.type,
        size: file.size,
      });
      if (!t.ok) {
        setUploadError(t.error);
        return;
      }
      const up = await uploadToBucket(t.ticket, file);
      if (!up.ok) {
        setUploadError(up.error);
        return;
      }
      setForm((prev) => ({ ...prev, [field]: up.url }));
    } catch {
      setUploadError("Erreur lors du téléversement du fichier");
    } finally {
      setUploadingField(null);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaveError(null);
    setSaved(false);
    startTransition(async () => {
      const payload = {
        business_name: form.business_name,
        trade: form.trade,
        services: form.services,
        bio: form.bio,
        phone: form.phone,
        email: form.email,
        city: form.city,
        service_area: form.service_area,
        profile_picture_url: form.profile_picture_url,
        license_photo_url: form.license_photo_url,
      };
      const result = listing
        ? await updateListing(listing.id, payload)
        : await createListing(payload);
      if (result.error) {
        setSaveError(result.error);
      } else {
        setSaved(true);
      }
    });
  };

  const inputClass =
    "w-full rounded-md border border-line bg-cream/50 px-3 py-2 text-ink placeholder:text-stone-light transition focus:border-amber focus:outline-none focus:ring-2 focus:ring-amber/20";
  const labelClass = "mb-1.5 block text-sm font-medium text-ink-soft";
  const textareaClass = inputClass + " min-h-[80px] resize-y";

  return (
    <div className="rounded-xl border border-line bg-paper p-6 shadow-soft sm:p-8">
      <div className="mb-6">
        <h2 className="font-display text-xl text-ink">Profil d&apos;artisan</h2>
        <p className="mt-1 text-sm text-stone">
          Renseignez vos informations pour apparaître dans l&apos;annuaire.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="business_name">
                Nom de l&apos;entreprise{" "}
                <span className="text-amber">*</span>
              </label>
              <input
                id="business_name"
                type="text"
                value={form.business_name}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateField("business_name", e.target.value)
                }
                className={inputClass}
                placeholder="Ex. Plomberie Dupont"
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="trade">
                Métier <span className="text-amber">*</span>
              </label>
              <input
                id="trade"
                type="text"
                value={form.trade}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateField("trade", e.target.value)
                }
                className={inputClass}
                placeholder="Ex. Plombier"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="phone">
                Téléphone <span className="text-amber">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                value={form.phone}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateField("phone", e.target.value)
                }
                className={inputClass}
                placeholder="06 12 34 56 78"
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="email">
                E-mail
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateField("email", e.target.value)
                }
                className={inputClass}
                placeholder="contact@exemple.fr"
              />
            </div>
          </div>

          <div>
            <label className={labelClass} htmlFor="city">
              Ville <span className="text-amber">*</span>
            </label>
            <input
              id="city"
              type="text"
              value={form.city}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                updateField("city", e.target.value)
              }
              className={inputClass}
              placeholder="Ex. Lyon"
            />
          </div>
        </div>

        <div className="space-y-4 border-t border-line-soft pt-6">
          <div>
            <label className={labelClass} htmlFor="services">
              Services proposés
            </label>
            <textarea
              id="services"
              value={form.services}
              onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                updateField("services", e.target.value)
              }
              className={textareaClass}
              placeholder="Chauffage, sanitaire, débouchage…"
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="bio">
              À propos
            </label>
            <textarea
              id="bio"
              value={form.bio}
              onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                updateField("bio", e.target.value)
              }
              className={textareaClass}
              placeholder="Présentez votre parcours et votre approche."
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="service_area">
              Zone d&apos;intervention
            </label>
            <textarea
              id="service_area"
              value={form.service_area}
              onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                updateField("service_area", e.target.value)
              }
              className={textareaClass}
              placeholder="Lyon et 30 km alentour"
            />
          </div>
        </div>

        <div className="space-y-4 border-t border-line-soft pt-6">
          <h3 className="font-display text-base text-ink">Photos</h3>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <span className={labelClass}>
                Photo de profil <span className="text-amber">*</span>
              </span>
              <label className="block cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e: ChangeEvent<HTMLInputElement>) => {
                    const file = e.target.files?.[0];
                    if (file) handleFile("profile_picture_url", file);
                  }}
                />
                {form.profile_picture_url ? (
                  <div className="flex items-center gap-4">
                    <img
                      src={form.profile_picture_url}
                      alt="Photo de profil"
                      className="h-20 w-20 rounded-full border border-line object-cover"
                    />
                    <span className="text-sm text-stone transition hover:text-amber">
                      Changer la photo
                    </span>
                  </div>
                ) : uploadingField === "profile_picture_url" ? (
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-dashed border-amber/40 bg-cream/50">
                    <Loader2 className="h-5 w-5 animate-spin text-amber" />
                  </div>
                ) : (
                  <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border-2 border-dashed border-line bg-cream/50 text-stone-light transition hover:border-amber hover:text-amber">
                    <Camera className="h-5 w-5" />
                    <span className="mt-0.5 text-[10px]">Téléverser</span>
                  </div>
                )}
              </label>
            </div>

            <div>
              <span className={labelClass}>
                Photo de licence <span className="text-amber">*</span>
              </span>
              <label className="block cursor-pointer">
                <input
                  type="file"
                  accept="image/*,application/pdf"
                  className="hidden"
                  onChange={(e: ChangeEvent<HTMLInputElement>) => {
                    const file = e.target.files?.[0];
                    if (file) handleFile("license_photo_url", file);
                  }}
                />
                {form.license_photo_url ? (
                  <div className="flex items-center gap-4">
                    {form.license_photo_url.toLowerCase().includes(".pdf") ? (
                      <div className="flex h-20 w-20 items-center justify-center rounded-md border border-line bg-cream/50">
                        <FileText className="h-8 w-8 text-stone" />
                      </div>
                    ) : (
                      <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-md border border-line bg-cream/50">
                        <img
                          src={form.license_photo_url}
                          alt="Photo de licence"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <span className="text-sm text-stone transition hover:text-amber">
                      Changer le document
                    </span>
                  </div>
                ) : uploadingField === "license_photo_url" ? (
                  <div className="flex h-20 w-20 items-center justify-center rounded-md border-2 border-dashed border-amber/40 bg-cream/50">
                    <Loader2 className="h-5 w-5 animate-spin text-amber" />
                  </div>
                ) : (
                  <div className="flex h-20 w-20 flex-col items-center justify-center rounded-md border-2 border-dashed border-line bg-cream/50 text-stone-light transition hover:border-amber hover:text-amber">
                    <FileText className="h-5 w-5" />
                    <span className="mt-0.5 text-[10px]">Téléverser</span>
                  </div>
                )}
              </label>
            </div>
          </div>
          {uploadError && (
            <div className="flex items-center gap-2 rounded-md bg-amber/10 px-3 py-2 text-sm text-amber">
              <X className="h-4 w-4 shrink-0" />
              {uploadError}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4 border-t border-line-soft pt-6">
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex items-center gap-2 rounded-md bg-amber px-5 py-2.5 text-sm font-medium text-paper shadow-soft transition hover:bg-amber-bright disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            {isPending ? "Enregistrement…" : "Enregistrer le profil"}
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1.5 text-sm text-success">
              <Check className="h-4 w-4" strokeWidth={2.5} />
              Profil enregistré
            </span>
          )}
          {saveError && (
            <span className="inline-flex items-center gap-1.5 text-sm text-amber">
              <X className="h-4 w-4" />
              {saveError}
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
