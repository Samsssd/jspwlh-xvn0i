import { z } from "zod";

export const listingInsertSchema = z.object({
  business_name: z.string().min(1, "Le nom de l'entreprise est requis"),
  trade: z.string().min(1, "Le métier est requis"),
  services: z.string().nullish(),
  bio: z.string().nullish(),
  phone: z.string().min(1, "Le téléphone est requis"),
  email: z.string().email("Adresse e-mail invalide").nullish(),
  city: z.string().min(1, "La ville est requise"),
  service_area: z.string().nullish(),
  profile_picture_url: z
    .string()
    .url("URL de photo de profil invalide")
    .nullish(),
  license_photo_url: z
    .string()
    .url("URL de photo de licence invalide")
    .nullish(),
  is_active: z.boolean(),
});

export const listingUpdateSchema = z.object({
  business_name: z.string().min(1, "Le nom de l'entreprise est requis").optional(),
  trade: z.string().min(1, "Le métier est requis").optional(),
  services: z.string().nullish(),
  bio: z.string().nullish(),
  phone: z.string().min(1, "Le téléphone est requis").optional(),
  email: z.string().email("Adresse e-mail invalide").nullish(),
  city: z.string().min(1, "La ville est requise").optional(),
  service_area: z.string().nullish(),
  profile_picture_url: z
    .string()
    .url("URL de photo de profil invalide")
    .nullish(),
  license_photo_url: z
    .string()
    .url("URL de photo de licence invalide")
    .nullish(),
  is_active: z.boolean().optional(),
});

export type ListingInsert = z.infer<typeof listingInsertSchema>;
export type ListingUpdate = z.infer<typeof listingUpdateSchema>;
