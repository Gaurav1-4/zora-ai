import { z } from "zod";

export const leadSchema = z.object({
  email: z.string().email("Enter a valid email"),
  name: z.string().min(2, "Name is required").max(100),
  company: z.string().max(100).optional(),
  source: z.string().max(50).default("website"),
  message: z.string().max(1000).optional(),
});

export const inquirySchema = z.object({
  type: z.enum(["general", "project", "partnership", "support"]),
  name: z.string().min(2, "Name is required").max(100),
  email: z.string().email("Enter a valid email"),
  company: z.string().max(100).optional(),
  phone: z.string().max(20).optional(),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000),
  budget: z.string().max(50).optional(),
});

export const newsletterSchema = z.object({
  email: z.string().email("Enter a valid email"),
});

export type LeadInput = z.infer<typeof leadSchema>;
export type InquiryInput = z.infer<typeof inquirySchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
