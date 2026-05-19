import "server-only";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getDefaultRedirect } from "@/lib/domain/roles";
import type { AppRole } from "@/lib/domain/roles";
import type {
  ForgotPasswordInput,
  LoginInput,
  SignupInput,
} from "@/lib/validations/auth";
import type { Tables } from "@/types/database";

export async function signIn(input: LoginInput) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: input.email,
    password: input.password,
  });

  if (error) throw error;

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", data.user.id)
    .single();

  const role = ((profile as Pick<Tables<"profiles">, "role"> | null)?.role ??
    "public") as AppRole;
  return getDefaultRedirect(role);
}

export async function signUp(input: SignupInput) {
  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email: input.email,
    password: input.password,
    options: {
      data: { full_name: input.fullName },
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`,
    },
  });

  if (error) throw error;
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function resetPassword(input: ForgotPasswordInput) {
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(input.email, {
    redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback?next=/dashboard`,
  });

  if (error) throw error;
}
