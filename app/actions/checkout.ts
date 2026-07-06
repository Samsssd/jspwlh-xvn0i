"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { TABLES, ActivationsRow } from "@/lib/supabase/tables";
import {
  ACTIVATION_PRICE_CENTS,
  ACTIVATION_PRICE_LABEL,
} from "@/lib/payments/catalog";
import {
  createCheckoutSession,
  CheckoutItem,
} from "@/lib/payments/checkout";
import { z } from "zod";

const checkoutInputSchema = z.object({
  listing_id: z.string().uuid(),
});

export type CheckoutInput = z.infer<typeof checkoutInputSchema>;
export type CheckoutActionResult =
  | { url: string }
  | { error: string };

export async function createActivationCheckout(
  input: CheckoutInput
): Promise<CheckoutActionResult> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { error: "Vous devez être connecté pour activer une annonce." };
  }

  const parsed = checkoutInputSchema.safeParse(input);
  if (!parsed.success) {
    return { error: "Identifiant d'annonce invalide." };
  }
  const { listing_id } = parsed.data;

  // Verify the listing belongs to the signed-in user
  const { data: listing, error: listingErr } = await supabase
    .from(TABLES.listings)
    .select("id, is_active")
    .eq("id", listing_id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (listingErr) {
    return { error: listingErr.message };
  }
  if (!listing) {
    return { error: "Annonce introuvable ou non autorisée." };
  }

  // Create the pending activation row (price comes from the catalog, never the client)
  const { data: activation, error: activationErr } = await supabase
    .from(TABLES.activations)
    .insert({
      user_id: user.id,
      listing_id,
      payment_status: "pending",
      stripe_session_id: null,
      amount_total: ACTIVATION_PRICE_CENTS,
    })
    .select()
    .single<ActivationsRow>();

  if (activationErr || !activation) {
    return {
      error: activationErr?.message ?? "Échec de la création de l'activation.",
    };
  }

  const items: CheckoutItem[] = [
    {
      name: ACTIVATION_PRICE_LABEL,
      amount: ACTIVATION_PRICE_CENTS,
      quantity: 1,
      currency: "eur",
    },
  ];

  const result = await createCheckoutSession({
    items,
    mode: "payment",
    successPath: "/checkout/success",
    cancelPath: "/checkout/cancel",
    metadata: {
      activationId: activation.id,
      listingId: listing_id,
      userId: user.id,
    },
  });

  if (!result.ok) {
    return { error: result.error };
  }

  // Persist the Stripe session id on the pending activation row
  const { error: updateErr } = await supabase
    .from(TABLES.activations)
    .update({ stripe_session_id: result.sessionId })
    .eq("id", activation.id);

  if (updateErr) {
    return { error: updateErr.message };
  }

  revalidatePath("/dashboard");
  revalidatePath(`/dashboard/listings/${listing_id}`);

  return { url: result.url };
}
