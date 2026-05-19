import "server-only";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { AppRole } from "@/lib/domain/roles";
import { AppError, ErrorCodes } from "@/lib/api/errors";
import type { Tables } from "@/types/database";

export async function getSession() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

export async function getProfile(): Promise<Tables<"profiles"> | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return profile as Tables<"profiles"> | null;
}

export async function requireAuth() {
  const user = await getSession();
  if (!user) {
    redirect("/login");
  }
  return user;
}

export async function requireRole(allowedRoles: AppRole[]) {
  const profile = await getProfile();
  if (!profile) {
    redirect("/login");
  }
  if (!allowedRoles.includes(profile.role as AppRole)) {
    redirect("/unauthorized");
  }
  return profile;
}

export async function requireRoleAction(allowedRoles: AppRole[]) {
  const profile = await getProfile();
  if (!profile) {
    throw new AppError("Unauthorized", ErrorCodes.UNAUTHORIZED, 401);
  }
  if (!allowedRoles.includes(profile.role as AppRole)) {
    throw new AppError("Forbidden", ErrorCodes.FORBIDDEN, 403);
  }
  return profile;
}
