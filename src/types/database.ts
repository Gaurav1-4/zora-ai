export type AppRole = "admin" | "founder" | "client" | "public";
export type ContentStatus = "draft" | "published" | "archived";
export type LeadStatus = "new" | "contacted" | "qualified" | "converted" | "lost";
export type InquiryStatus = "open" | "in_progress" | "resolved" | "closed";
export type InquiryType = "general" | "project" | "partnership" | "support";
export type ClientMemberRole = "owner" | "member" | "viewer";

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          avatar_url: string | null;
          bio: string | null;
          company: string | null;
          phone: string | null;
          role: AppRole;
          onboarding_completed: boolean;
          metadata: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          avatar_url?: string | null;
          bio?: string | null;
          company?: string | null;
          phone?: string | null;
          role?: AppRole;
          onboarding_completed?: boolean;
          metadata?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          avatar_url?: string | null;
          bio?: string | null;
          company?: string | null;
          phone?: string | null;
          role?: AppRole;
          onboarding_completed?: boolean;
          metadata?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      services: {
        Row: {
          id: string;
          slug: string;
          title: string;
          description: string;
          icon: string | null;
          sort_order: number;
          status: ContentStatus;
          seo: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title: string;
          description: string;
          icon?: string | null;
          sort_order?: number;
          status?: ContentStatus;
          seo?: Json;
        };
        Update: Partial<Database["public"]["Tables"]["services"]["Insert"]>;
      };
      service_features: {
        Row: {
          id: string;
          service_id: string;
          title: string;
          description: string;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          service_id: string;
          title: string;
          description: string;
          sort_order?: number;
        };
        Update: Partial<Database["public"]["Tables"]["service_features"]["Insert"]>;
      };
      projects: {
        Row: {
          id: string;
          slug: string;
          title: string;
          summary: string;
          body: string | null;
          tech_stack: string[];
          featured: boolean;
          status: ContentStatus;
          cover_image: string | null;
          seo: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title: string;
          summary: string;
          body?: string | null;
          tech_stack?: string[];
          featured?: boolean;
          status?: ContentStatus;
          cover_image?: string | null;
          seo?: Json;
        };
        Update: Partial<Database["public"]["Tables"]["projects"]["Insert"]>;
      };
      case_studies: {
        Row: {
          id: string;
          slug: string;
          client_name: string;
          challenge: string;
          solution: string;
          results: Json;
          project_id: string | null;
          status: ContentStatus;
          cover_image: string | null;
          seo: Json;
          published_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          client_name: string;
          challenge: string;
          solution: string;
          results?: Json;
          project_id?: string | null;
          status?: ContentStatus;
          cover_image?: string | null;
          seo?: Json;
          published_at?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["case_studies"]["Insert"]>;
      };
      blog_posts: {
        Row: {
          id: string;
          slug: string;
          title: string;
          excerpt: string | null;
          content: string;
          author_id: string | null;
          tags: string[];
          status: ContentStatus;
          cover_image: string | null;
          seo: Json;
          published_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title: string;
          excerpt?: string | null;
          content: string;
          author_id?: string | null;
          tags?: string[];
          status?: ContentStatus;
          cover_image?: string | null;
          seo?: Json;
          published_at?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["blog_posts"]["Insert"]>;
      };
      resources: {
        Row: {
          id: string;
          slug: string;
          type: string;
          title: string;
          description: string | null;
          url: string | null;
          file_path: string | null;
          category_id: string | null;
          status: ContentStatus;
          published_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          type: string;
          title: string;
          description?: string | null;
          url?: string | null;
          file_path?: string | null;
          category_id?: string | null;
          status?: ContentStatus;
          published_at?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["resources"]["Insert"]>;
      };
      resource_categories: {
        Row: {
          id: string;
          slug: string;
          name: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          name: string;
        };
        Update: Partial<Database["public"]["Tables"]["resource_categories"]["Insert"]>;
      };
      ai_tools: {
        Row: {
          id: string;
          slug: string;
          name: string;
          description: string;
          url: string | null;
          category_id: string | null;
          featured: boolean;
          status: ContentStatus;
          metadata: Json;
          published_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          name: string;
          description: string;
          url?: string | null;
          category_id?: string | null;
          featured?: boolean;
          status?: ContentStatus;
          metadata?: Json;
          published_at?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["ai_tools"]["Insert"]>;
      };
      ai_tool_categories: {
        Row: {
          id: string;
          slug: string;
          name: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          name: string;
        };
        Update: Partial<Database["public"]["Tables"]["ai_tool_categories"]["Insert"]>;
      };
      founder_content: {
        Row: {
          id: string;
          section_key: string;
          content: Json;
          status: ContentStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          section_key: string;
          content?: Json;
          status?: ContentStatus;
        };
        Update: Partial<Database["public"]["Tables"]["founder_content"]["Insert"]>;
      };
      leads: {
        Row: {
          id: string;
          email: string;
          name: string;
          company: string | null;
          source: string;
          status: LeadStatus;
          score: number;
          message: string | null;
          utm: Json;
          assigned_to: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          name: string;
          company?: string | null;
          source?: string;
          status?: LeadStatus;
          score?: number;
          message?: string | null;
          utm?: Json;
          assigned_to?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["leads"]["Insert"]>;
      };
      inquiries: {
        Row: {
          id: string;
          type: InquiryType;
          name: string;
          email: string;
          company: string | null;
          phone: string | null;
          message: string;
          budget: string | null;
          status: InquiryStatus;
          priority: number;
          assigned_to: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          type?: InquiryType;
          name: string;
          email: string;
          company?: string | null;
          phone?: string | null;
          message: string;
          budget?: string | null;
          status?: InquiryStatus;
          priority?: number;
          assigned_to?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["inquiries"]["Insert"]>;
      };
      newsletter_subscribers: {
        Row: {
          id: string;
          email: string;
          status: string;
          subscribed_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          status?: string;
          subscribed_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["newsletter_subscribers"]["Insert"]>;
      };
      client_accounts: {
        Row: {
          id: string;
          name: string;
          slug: string;
          logo_url: string | null;
          settings: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          logo_url?: string | null;
          settings?: Json;
        };
        Update: Partial<Database["public"]["Tables"]["client_accounts"]["Insert"]>;
      };
      client_members: {
        Row: {
          id: string;
          client_account_id: string;
          user_id: string;
          role: ClientMemberRole;
          created_at: string;
        };
        Insert: {
          id?: string;
          client_account_id: string;
          user_id: string;
          role?: ClientMemberRole;
        };
        Update: Partial<Database["public"]["Tables"]["client_members"]["Insert"]>;
      };
      portal_projects: {
        Row: {
          id: string;
          client_account_id: string;
          title: string;
          status: string;
          milestones: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          client_account_id: string;
          title: string;
          status?: string;
          milestones?: Json;
        };
        Update: Partial<Database["public"]["Tables"]["portal_projects"]["Insert"]>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      app_role: AppRole;
      content_status: ContentStatus;
      lead_status: LeadStatus;
      inquiry_status: InquiryStatus;
      inquiry_type: InquiryType;
      client_member_role: ClientMemberRole;
    };
  };
}

export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"];
