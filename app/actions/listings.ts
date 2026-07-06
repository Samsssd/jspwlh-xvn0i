"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { TABLES, ListingsRow } from "@/lib/supabase/tables";
import {
  listingInsertSchema,
  listingUpdateSchema,
  ListingInsert,
  ListingUpdate,
} from "@/lib/schemas/listing";

export type ListingActionResult =
  | { data: ListingsRow; error: null }
  | { data: null; error: string };

export async function createListing(
  input: Omit<ListingInsert, "is_active">
): Promise<ListingActionResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return {
      data: null,
      error: "Vous devez être connecté pour créer une annonce.",
    };
  }

  const parsed = listingInsertSchema.safeParse({ ...input, is_active: false });
  if (!parsed.success) {
    return {
      data: null,
      error: parsed.error.issues.map((i) => i.message).join(", "),
    };
  }

  const { data, error } = await supabase
    .from(TABLES.listings)
    .insert({ ...parsed.data, user_id: user.id, is_active: false })
    .select()
    .single();

  if (error) {
    return { data: null, error: error.message };
  }

  revalidatePath("/dashboard");
  revalidatePath("/directory");
  return { data, error: null };
}

export async function updateListing(
  id: string,
  patch: ListingUpdate
): Promise<ListingActionResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return {
      data: null,
      error: "Vous devez être connecté pour modifier cette annonce.",
    };
  }

  const parsed = listingUpdateSchema.safeParse(patch);
  if (!parsed.success) {
    return {
      data: null,
      error: parsed.error.issues.map((i) => i.message).join(", "),
    };
  }

  const { data, error } = await supabase
    .from(TABLES.listings)
    .update(parsed.data)
    .eq("id", id)
    .eq("user_id", user.id)
    .select()
    .single();

  if (error) {
    return { data: null, error: error.message };
  }

  revalidatePath("/dashboard");
  revalidatePath("/directory");
  revalidatePath(`/directory/${id}`);
  return { data, error: null };
}
