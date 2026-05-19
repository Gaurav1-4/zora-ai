import "server-only";

import { createClient } from "@/lib/supabase/server";
import type { Tables } from "@/types/database";

type ServiceWithFeatures = Tables<"services"> & {
  service_features: Tables<"service_features">[];
};

type ProjectWithMedia = Tables<"projects"> & {
  project_media: { id: string; url: string; alt: string | null }[];
};

type ResourceWithCategory = Tables<"resources"> & {
  resource_categories: Tables<"resource_categories"> | null;
};

type AiToolWithCategory = Tables<"ai_tools"> & {
  ai_tool_categories: Tables<"ai_tool_categories"> | null;
};

type ClientMemberWithAccount = Tables<"client_members"> & {
  client_accounts: Tables<"client_accounts"> | null;
};

export async function getPublishedServices(): Promise<ServiceWithFeatures[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("services")
    .select("*, service_features(*)")
    .eq("status", "published")
    .order("sort_order");

  if (error) throw error;
  return (data ?? []) as ServiceWithFeatures[];
}

export async function getServiceBySlug(slug: string): Promise<ServiceWithFeatures | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("services")
    .select("*, service_features(*)")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (error) return null;
  return data as ServiceWithFeatures;
}

export async function getPublishedProjects(featured?: boolean): Promise<Tables<"projects">[]> {
  const supabase = await createClient();
  let query = supabase
    .from("projects")
    .select("*")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  if (featured !== undefined) {
    query = query.eq("featured", featured);
  }

  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []) as Tables<"projects">[];
}

export async function getProjectBySlug(slug: string): Promise<ProjectWithMedia | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*, project_media(*)")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (error) return null;
  return data as ProjectWithMedia;
}

export async function getPublishedCaseStudies(): Promise<Tables<"case_studies">[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("case_studies")
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as Tables<"case_studies">[];
}

export async function getCaseStudyBySlug(slug: string): Promise<Tables<"case_studies"> | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("case_studies")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (error) return null;
  return data as Tables<"case_studies">;
}

export async function getPublishedBlogPosts(limit?: number): Promise<Tables<"blog_posts">[]> {
  const supabase = await createClient();
  let query = supabase
    .from("blog_posts")
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false });

  if (limit) query = query.limit(limit);

  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []) as Tables<"blog_posts">[];
}

export async function getBlogPostBySlug(slug: string): Promise<Tables<"blog_posts"> | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (error) return null;
  return data as Tables<"blog_posts">;
}

export async function getPublishedResources(): Promise<ResourceWithCategory[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("resources")
    .select("*, resource_categories(*)")
    .eq("status", "published")
    .order("published_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as ResourceWithCategory[];
}

export async function getPublishedAiTools(): Promise<AiToolWithCategory[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("ai_tools")
    .select("*, ai_tool_categories(*)")
    .eq("status", "published")
    .order("featured", { ascending: false });

  if (error) throw error;
  return (data ?? []) as AiToolWithCategory[];
}

export async function getFounderContent(): Promise<Tables<"founder_content">[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("founder_content")
    .select("*")
    .eq("status", "published");

  if (error) throw error;
  return (data ?? []) as Tables<"founder_content">[];
}

export async function getClientAccountsForUser(userId: string): Promise<ClientMemberWithAccount[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("client_members")
    .select("*, client_accounts(*)")
    .eq("user_id", userId);

  if (error) throw error;
  return (data ?? []) as ClientMemberWithAccount[];
}

export async function getPortalProjects(accountId: string): Promise<Tables<"portal_projects">[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("portal_projects")
    .select("*")
    .eq("client_account_id", accountId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as Tables<"portal_projects">[];
}
