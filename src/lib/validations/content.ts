import { z } from "zod";
import { CONTENT_STATUSES } from "@/lib/domain/content-status";

export const contentStatusSchema = z.enum(CONTENT_STATUSES);

export const blogPostSchema = z.object({
  slug: z.string().min(2).max(100),
  title: z.string().min(2).max(200),
  excerpt: z.string().max(500).optional(),
  content: z.string().min(10),
  tags: z.array(z.string()).default([]),
  status: contentStatusSchema.default("draft"),
  seo_title: z.string().max(200).optional(),
  seo_description: z.string().max(300).optional(),
});

export const serviceSchema = z.object({
  slug: z.string().min(2).max(100),
  title: z.string().min(2).max(200),
  description: z.string().min(10),
  icon: z.string().max(50).optional(),
  sort_order: z.number().int().default(0),
  status: contentStatusSchema.default("draft"),
});

export type BlogPostInput = z.infer<typeof blogPostSchema>;
export type ServiceInput = z.infer<typeof serviceSchema>;
