import "server-only";

import type { BlogPostInput } from "@/lib/validations/content";
import type { InquiryStatus, LeadStatus } from "@/lib/domain/content-status";
import {
  createBlogPost,
  deleteBlogPost,
  getAllBlogPostsAdmin,
  getAllInquiriesAdmin,
  getAllLeadsAdmin,
  updateBlogPost,
} from "@/server/repositories/admin.repository";
import { updateInquiryStatus, updateLeadStatus } from "@/server/repositories/leads.repository";

export async function listLeadsAdmin() {
  return getAllLeadsAdmin();
}

export async function listInquiriesAdmin() {
  return getAllInquiriesAdmin();
}

export async function listBlogPostsAdmin() {
  return getAllBlogPostsAdmin();
}

export async function createBlogPostAdmin(input: BlogPostInput, authorId: string) {
  return createBlogPost(input, authorId);
}

export async function updateBlogPostAdmin(id: string, input: Partial<BlogPostInput>) {
  return updateBlogPost(id, input);
}

export async function deleteBlogPostAdmin(id: string) {
  return deleteBlogPost(id);
}

export async function setLeadStatus(id: string, status: LeadStatus) {
  return updateLeadStatus(id, status);
}

export async function setInquiryStatus(id: string, status: InquiryStatus) {
  return updateInquiryStatus(id, status);
}
