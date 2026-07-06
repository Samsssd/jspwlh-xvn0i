import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getCheckoutStatus } from "@/lib/payments/checkout";
import { TABLES } from "@/lib/supabase/tables";
import { CheckoutSuccess } from "@/components/CheckoutSuccess";

type SearchParams = Promise<{ session_id?: string }>;

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { session_id } = await searchParams;

  if (!session_id) {
    redirect("/dashboard");
  }

  const result = await getCheckoutStatus(session_id);

  let status: "success" | "pending" | "verifying" = "verifying";

  if (!result.ok) {
    status = "verifying";
  } else if (!result.paid) {
    status = "pending";
  } else {
    status = "success";

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      const { data: activation } = await supabase
        .from(TABLES.activations)
        .select("id, payment_status")
        .eq("stripe_session_id", session_id)
        .eq("user_id", user.id)
        .maybeSingle();

      if (activation && activation.payment_status !== "paid") {
        await supabase
          .from(TABLES.activations)
          .update({ payment_status: "paid" })
          .eq("id", activation.id);
      }
    }
  }

  return <CheckoutSuccess status={status} />;
}
