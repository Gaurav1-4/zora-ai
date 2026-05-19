import "server-only";

import { createClient } from "@/lib/supabase/server";
import type { LeadStatus, InquiryStatus } from "@/lib/domain/content-status";
import type { InquiryInput, LeadInput, NewsletterInput } from "@/lib/validations/leads";
import type { Tables } from "@/types/database";

export async function createLead(input: LeadInput): Promise<Tables<"leads">> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("leads")
    .insert({
      email: input.email,
      name: input.name,
      company: input.company ?? null,
      source: input.source,
      message: input.message ?? null,
    } as never)
    .select()
    .single();

  if (error) throw error;
  return data as Tables<"leads">;
}

export async function createInquiry(input: InquiryInput): Promise<Tables<"inquiries">> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("inquiries")
    .insert({
      type: input.type,
      name: input.name,
      email: input.email,
      company: input.company ?? null,
      phone: input.phone ?? null,
      message: input.message,
      budget: input.budget ?? null,
    } as never)
    .select()
    .single();

  if (error) throw error;
  return data as Tables<"inquiries">;
}

export async function subscribeNewsletter(input: NewsletterInput): Promise<Tables<"newsletter_subscribers">> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("newsletter_subscribers")
    .upsert({ email: input.email, status: "active" } as never, { onConflict: "email" })
    .select()
    .single();

  if (error) throw error;
  return data as Tables<"newsletter_subscribers">;
}

export async function updateLeadStatus(id: string, status: LeadStatus): Promise<Tables<"leads">> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("leads")
    .update({ status } as never)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data as Tables<"leads">;
}

export async function updateInquiryStatus(id: string, status: InquiryStatus): Promise<Tables<"inquiries">> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("inquiries")
    .update({ status } as never)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data as Tables<"inquiries">;
}
