import { z } from "zod";

export const ACTIVATION_PRICE_CENTS = 4900;

export const ACTIVATION_PRICE_LABEL = "49,00 €";

export const activationCatalogSchema = z.object({
  amount: z.literal(ACTIVATION_PRICE_CENTS),
  label: z.string(),
});

export type ActivationCatalog = z.infer<typeof activationCatalogSchema>;

export const activationCatalog: ActivationCatalog = {
  amount: ACTIVATION_PRICE_CENTS,
  label: ACTIVATION_PRICE_LABEL,
};
