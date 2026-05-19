import "server-only";

import type { InquiryInput, LeadInput, NewsletterInput } from "@/lib/validations/leads";
import {
  createInquiry,
  createLead,
  subscribeNewsletter,
} from "@/server/repositories/leads.repository";

export async function submitLead(input: LeadInput) {
  return createLead(input);
}

export async function submitInquiry(input: InquiryInput) {
  return createInquiry(input);
}

export async function submitNewsletter(input: NewsletterInput) {
  return subscribeNewsletter(input);
}
