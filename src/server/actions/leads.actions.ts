"use server";

import { fail, ok, type ActionResult } from "@/lib/api/result";
import {
  inquirySchema,
  leadSchema,
  newsletterSchema,
} from "@/lib/validations/leads";
import {
  submitInquiry,
  submitLead,
  submitNewsletter,
} from "@/server/services/leads.service";

export async function submitLeadAction(
  formData: FormData,
): Promise<ActionResult<{ id: string }>> {
  const parsed = leadSchema.safeParse({
    email: formData.get("email"),
    name: formData.get("name"),
    company: formData.get("company") || undefined,
    source: formData.get("source") || "website",
    message: formData.get("message") || undefined,
  });

  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message ?? "Invalid input");
  }

  try {
    const lead = await submitLead(parsed.data);
    return ok({ id: lead.id });
  } catch (error) {
    return fail(
      error instanceof Error ? error.message : "Failed to submit lead",
    );
  }
}

export async function submitInquiryAction(
  formData: FormData,
): Promise<ActionResult<{ id: string }>> {
  const parsed = inquirySchema.safeParse({
    type: formData.get("type") || "general",
    name: formData.get("name"),
    email: formData.get("email"),
    company: formData.get("company") || undefined,
    phone: formData.get("phone") || undefined,
    message: formData.get("message"),
    budget: formData.get("budget") || undefined,
  });

  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message ?? "Invalid input");
  }

  try {
    const inquiry = await submitInquiry(parsed.data);
    return ok({ id: inquiry.id });
  } catch (error) {
    return fail(
      error instanceof Error ? error.message : "Failed to submit inquiry",
    );
  }
}

export async function subscribeNewsletterAction(
  formData: FormData,
): Promise<ActionResult> {
  const parsed = newsletterSchema.safeParse({
    email: formData.get("email"),
  });

  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message ?? "Invalid input");
  }

  try {
    await submitNewsletter(parsed.data);
    return ok(undefined);
  } catch (error) {
    return fail(
      error instanceof Error ? error.message : "Failed to subscribe",
    );
  }
}
