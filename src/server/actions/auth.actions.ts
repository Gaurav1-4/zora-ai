"use server";

import { fail, ok, type ActionResult } from "@/lib/api/result";
import {
  forgotPasswordSchema,
  loginSchema,
  signupSchema,
} from "@/lib/validations/auth";
import {
  resetPassword,
  signIn,
  signOut,
  signUp,
} from "@/server/services/auth.service";

export async function loginAction(
  formData: FormData,
): Promise<ActionResult<{ redirect: string }>> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message ?? "Invalid input");
  }

  try {
    const redirectTo = await signIn(parsed.data);
    return ok({ redirect: redirectTo });
  } catch {
    return fail("Invalid email or password.", "AUTH_ERROR");
  }
}

export async function signupAction(
  formData: FormData,
): Promise<ActionResult> {
  const parsed = signupSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message ?? "Invalid input");
  }

  try {
    await signUp(parsed.data);
    return ok(undefined);
  } catch {
    return fail("Unable to create account. Please try again.", "AUTH_ERROR");
  }
}

export async function forgotPasswordAction(
  formData: FormData,
): Promise<ActionResult> {
  const parsed = forgotPasswordSchema.safeParse({
    email: formData.get("email"),
  });

  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message ?? "Invalid input");
  }

  try {
    await resetPassword(parsed.data);
    return ok(undefined);
  } catch {
    return fail(
      "If an account exists, a reset link has been sent.",
      "AUTH_ERROR",
    );
  }
}

export { signOut as logoutAction };
