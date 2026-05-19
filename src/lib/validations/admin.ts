import { z } from "zod";
import { INQUIRY_STATUSES, LEAD_STATUSES } from "@/lib/domain/content-status";

export const leadStatusSchema = z.enum(LEAD_STATUSES);
export const inquiryStatusSchema = z.enum(INQUIRY_STATUSES);

export const updateLeadStatusSchema = z.object({
  id: z.string().uuid(),
  status: leadStatusSchema,
});

export const updateInquiryStatusSchema = z.object({
  id: z.string().uuid(),
  status: inquiryStatusSchema,
});
