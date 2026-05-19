"use server";

import { revalidatePath } from "next/cache";
import { fail, ok, type ActionResult } from "@/lib/api/result";
import { requireRoleAction } from "@/lib/auth/session";
import { blogPostSchema } from "@/lib/validations/content";
import {
  updateInquiryStatusSchema,
  updateLeadStatusSchema,
} from "@/lib/validations/admin";
import {
  createBlogPostAdmin,
  deleteBlogPostAdmin,
  setInquiryStatus,
  setLeadStatus,
} from "@/server/services/admin.service";

export async function createBlogPostAction(
  formData: FormData,
): Promise<ActionResult<{ id: string }>> {
  const profile = await requireRoleAction(["admin", "founder"]);

  const parsed = blogPostSchema.safeParse({
    slug: formData.get("slug"),
    title: formData.get("title"),
    excerpt: formData.get("excerpt") || undefined,
    content: formData.get("content"),
    tags: (formData.get("tags") as string)?.split(",").filter(Boolean) ?? [],
    status: formData.get("status") || "draft",
    seo_title: formData.get("seo_title") || undefined,
    seo_description: formData.get("seo_description") || undefined,
  });

  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message ?? "Invalid input");
  }

  try {
    const post = await createBlogPostAdmin(parsed.data, profile.id);
    return ok({ id: post.id });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Failed to create post");
  }
}

export async function updateLeadStatusAction(
  id: string,
  status: string,
): Promise<ActionResult> {
  await requireRoleAction(["admin"]);

  const parsed = updateLeadStatusSchema.safeParse({ id, status });
  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message ?? "Invalid input");
  }

  try {
    await setLeadStatus(parsed.data.id, parsed.data.status);
    revalidatePath("/admin/leads");
    return ok(undefined);
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Failed to update");
  }
}

export async function updateInquiryStatusAction(
  id: string,
  status: string,
): Promise<ActionResult> {
  await requireRoleAction(["admin"]);

  const parsed = updateInquiryStatusSchema.safeParse({ id, status });
  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message ?? "Invalid input");
  }

  try {
    await setInquiryStatus(parsed.data.id, parsed.data.status);
    revalidatePath("/admin/inquiries");
    return ok(undefined);
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Failed to update");
  }
}

export async function deleteBlogPostAction(id: string): Promise<ActionResult> {
  await requireRoleAction(["admin"]);

  try {
    await deleteBlogPostAdmin(id);
    return ok(undefined);
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Failed to delete");
  }
}
