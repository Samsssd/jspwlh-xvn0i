"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { TABLES } from "@/lib/supabase/tables";

export type AuthState = { error: string } | null;

export async function signIn(
  prevState: AuthState,
  formData: FormData
): Promise<AuthState> {
  const supabase = await createClient();
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: error.message };
  }

  const user = data.user;
  if (user) {
    const full_name =
      (user.user_metadata?.full_name as string | undefined) ?? null;
    const { error: pErr } = await supabase
      .from(TABLES.users)
      .upsert(
        { id: user.id, email: user.email ?? null, full_name },
        { onConflict: "id" }
      );
    if (pErr) {
      return { error: pErr.message };
    }
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function signUp(
  prevState: AuthState,
  formData: FormData
): Promise<AuthState> {
  const supabase = await createClient();
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const full_name = String(formData.get("full_name") ?? "");

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name },
    },
  });

  if (error) {
    return { error: error.message };
  }

  const user = data.user;
  if (user) {
    const { error: pErr } = await supabase
      .from(TABLES.users)
      .upsert(
        { id: user.id, email: user.email ?? null, full_name: full_name || null },
        { onConflict: "id" }
      );
    if (pErr) {
      return { error: pErr.message };
    }
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function signOut(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/auth");
}
