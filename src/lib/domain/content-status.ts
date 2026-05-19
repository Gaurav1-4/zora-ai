/** App-level enums — must stay aligned with PostgreSQL enums in supabase/migrations/ */
export const CONTENT_STATUSES = ["draft", "published", "archived"] as const;
export type ContentStatus = (typeof CONTENT_STATUSES)[number];

export const LEAD_STATUSES = [
  "new",
  "contacted",
  "qualified",
  "converted",
  "lost",
] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const INQUIRY_STATUSES = [
  "open",
  "in_progress",
  "resolved",
  "closed",
] as const;
export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];
