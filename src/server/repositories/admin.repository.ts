import "server-only";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { BlogPostInput } from "@/lib/validations/content";
import type { Tables } from "@/types/database";

export async function createBlogPost(input: BlogPostInput, authorId: string): Promise<Tables<"blog_posts">> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("blog_posts")
    .insert({
      slug: input.slug,
      title: input.title,
      excerpt: input.excerpt ?? null,
      content: input.content,
      author_id: authorId,
      tags: input.tags,
      status: input.status,
      published_at: input.status === "published" ? new Date().toISOString() : null,
      seo: {
        seo_title: input.seo_title,
        seo_description: input.seo_description,
      },
    } as never)
    .select()
    .single();

  if (error) throw error;
  revalidatePath("/blog");
  return data as Tables<"blog_posts">;
}

export async function updateBlogPost(id: string, input: Partial<BlogPostInput>): Promise<Tables<"blog_posts">> {
  const supabase = await createClient();
  const updateData: Record<string, unknown> = { ...input };

  if (input.status === "published") {
    updateData.published_at = new Date().toISOString();
  }

  const { data, error } = await supabase
    .from("blog_posts")
    .update(updateData as never)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  revalidatePath("/blog");
  revalidatePath("/admin");
  return data as Tables<"blog_posts">;
}

export async function deleteBlogPost(id: string): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase.from("blog_posts").delete().eq("id", id);
  if (error) throw error;
  revalidatePath("/blog");
  revalidatePath("/admin");
}

export async function getAllBlogPostsAdmin(): Promise<Tables<"blog_posts">[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as Tables<"blog_posts">[];
}

export async function getAllLeadsAdmin(): Promise<Tables<"leads">[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as Tables<"leads">[];
}

export async function getAllInquiriesAdmin(): Promise<Tables<"inquiries">[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("inquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as Tables<"inquiries">[];
}
