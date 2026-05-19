-- ZORAI AI: Content and CRM schema

-- Services
CREATE TABLE public.services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  status content_status NOT NULL DEFAULT 'draft',
  seo JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER services_updated_at
  BEFORE UPDATE ON public.services
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TABLE public.service_features (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id UUID NOT NULL REFERENCES public.services(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_service_features_service_id ON public.service_features(service_id);

-- Projects
CREATE TABLE public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  body TEXT,
  tech_stack TEXT[] NOT NULL DEFAULT '{}',
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  status content_status NOT NULL DEFAULT 'draft',
  cover_image TEXT,
  seo JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TABLE public.project_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  alt TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_project_media_project_id ON public.project_media(project_id);
CREATE INDEX idx_projects_status ON public.projects(status) WHERE status = 'published';

-- Case studies
CREATE TABLE public.case_studies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  client_name TEXT NOT NULL,
  challenge TEXT NOT NULL,
  solution TEXT NOT NULL,
  results JSONB NOT NULL DEFAULT '{}',
  project_id UUID REFERENCES public.projects(id) ON DELETE SET NULL,
  status content_status NOT NULL DEFAULT 'draft',
  cover_image TEXT,
  seo JSONB NOT NULL DEFAULT '{}',
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER case_studies_updated_at
  BEFORE UPDATE ON public.case_studies
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE INDEX idx_case_studies_published ON public.case_studies(status, published_at DESC)
  WHERE status = 'published';

-- Blog
CREATE TABLE public.blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL,
  author_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  tags TEXT[] NOT NULL DEFAULT '{}',
  status content_status NOT NULL DEFAULT 'draft',
  cover_image TEXT,
  seo JSONB NOT NULL DEFAULT '{}',
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER blog_posts_updated_at
  BEFORE UPDATE ON public.blog_posts
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE INDEX idx_blog_posts_published ON public.blog_posts(status, published_at DESC)
  WHERE status = 'published';
CREATE INDEX idx_blog_posts_tags ON public.blog_posts USING GIN (tags);

-- Resources
CREATE TABLE public.resource_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  url TEXT,
  file_path TEXT,
  category_id UUID REFERENCES public.resource_categories(id) ON DELETE SET NULL,
  status content_status NOT NULL DEFAULT 'draft',
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER resources_updated_at
  BEFORE UPDATE ON public.resources
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- AI Lab
CREATE TABLE public.ai_tool_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.ai_tools (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  url TEXT,
  category_id UUID REFERENCES public.ai_tool_categories(id) ON DELETE SET NULL,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  status content_status NOT NULL DEFAULT 'draft',
  metadata JSONB NOT NULL DEFAULT '{}',
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER ai_tools_updated_at
  BEFORE UPDATE ON public.ai_tools
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Founder content
CREATE TABLE public.founder_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  section_key TEXT NOT NULL UNIQUE,
  content JSONB NOT NULL DEFAULT '{}',
  status content_status NOT NULL DEFAULT 'draft',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER founder_content_updated_at
  BEFORE UPDATE ON public.founder_content
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- CRM: Leads
CREATE TABLE public.leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL,
  name TEXT NOT NULL,
  company TEXT,
  source TEXT NOT NULL DEFAULT 'website',
  status lead_status NOT NULL DEFAULT 'new',
  score INT NOT NULL DEFAULT 0,
  message TEXT,
  utm JSONB NOT NULL DEFAULT '{}',
  assigned_to UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER leads_updated_at
  BEFORE UPDATE ON public.leads
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TABLE public.lead_activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID NOT NULL REFERENCES public.leads(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  note TEXT NOT NULL,
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_leads_status ON public.leads(status);
CREATE INDEX idx_lead_activities_lead_id ON public.lead_activities(lead_id);

-- Inquiries
CREATE TABLE public.inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type inquiry_type NOT NULL DEFAULT 'general',
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT,
  phone TEXT,
  message TEXT NOT NULL,
  budget TEXT,
  status inquiry_status NOT NULL DEFAULT 'open',
  priority INT NOT NULL DEFAULT 0,
  assigned_to UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER inquiries_updated_at
  BEFORE UPDATE ON public.inquiries
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Newsletter
CREATE TABLE public.newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'active',
  subscribed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.newsletters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subject TEXT NOT NULL,
  body TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft',
  sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Client portal
CREATE TABLE public.client_accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  logo_url TEXT,
  settings JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER client_accounts_updated_at
  BEFORE UPDATE ON public.client_accounts
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TABLE public.client_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_account_id UUID NOT NULL REFERENCES public.client_accounts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  role client_member_role NOT NULL DEFAULT 'member',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (client_account_id, user_id)
);

CREATE TABLE public.portal_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_account_id UUID NOT NULL REFERENCES public.client_accounts(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active',
  milestones JSONB NOT NULL DEFAULT '[]',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.portal_deliverables (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  portal_project_id UUID NOT NULL REFERENCES public.portal_projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  file_path TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Events (audit foundation)
CREATE TABLE public.events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  event_name TEXT NOT NULL,
  properties JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_events_created_at ON public.events(created_at DESC);

-- RLS policies
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_features ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.case_studies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resource_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_tool_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_tools ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.founder_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lead_activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.client_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.client_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portal_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portal_deliverables ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;

-- Public read: published content
CREATE POLICY "Public read published services" ON public.services FOR SELECT USING (status = 'published');
CREATE POLICY "Public read service features" ON public.service_features FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.services s WHERE s.id = service_id AND s.status = 'published')
);
CREATE POLICY "Public read published projects" ON public.projects FOR SELECT USING (status = 'published');
CREATE POLICY "Public read project media" ON public.project_media FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.projects p WHERE p.id = project_id AND p.status = 'published')
);
CREATE POLICY "Public read published case studies" ON public.case_studies FOR SELECT USING (status = 'published');
CREATE POLICY "Public read published blog posts" ON public.blog_posts FOR SELECT USING (status = 'published');
CREATE POLICY "Public read resource categories" ON public.resource_categories FOR SELECT USING (true);
CREATE POLICY "Public read published resources" ON public.resources FOR SELECT USING (status = 'published');
CREATE POLICY "Public read ai tool categories" ON public.ai_tool_categories FOR SELECT USING (true);
CREATE POLICY "Public read published ai tools" ON public.ai_tools FOR SELECT USING (status = 'published');
CREATE POLICY "Public read published founder content" ON public.founder_content FOR SELECT USING (status = 'published');

-- Admin full access on content
CREATE POLICY "Admin manage services" ON public.services FOR ALL USING (public.is_admin());
CREATE POLICY "Admin manage service features" ON public.service_features FOR ALL USING (public.is_admin());
CREATE POLICY "Admin manage projects" ON public.projects FOR ALL USING (public.is_admin());
CREATE POLICY "Admin manage project media" ON public.project_media FOR ALL USING (public.is_admin());
CREATE POLICY "Admin manage case studies" ON public.case_studies FOR ALL USING (public.is_admin());
CREATE POLICY "Admin manage blog posts" ON public.blog_posts FOR ALL USING (public.is_admin());
CREATE POLICY "Admin manage resource categories" ON public.resource_categories FOR ALL USING (public.is_admin());
CREATE POLICY "Admin manage resources" ON public.resources FOR ALL USING (public.is_admin());
CREATE POLICY "Admin manage ai tool categories" ON public.ai_tool_categories FOR ALL USING (public.is_admin());
CREATE POLICY "Admin manage ai tools" ON public.ai_tools FOR ALL USING (public.is_admin());
CREATE POLICY "Admin manage founder content" ON public.founder_content FOR ALL USING (public.is_admin());

-- Blog author can manage own drafts
CREATE POLICY "Authors manage own blog posts" ON public.blog_posts FOR ALL
  USING (author_id = auth.uid() OR public.is_admin());

-- CRM: public insert, admin read/manage
CREATE POLICY "Anyone can submit leads" ON public.leads FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin manage leads" ON public.leads FOR SELECT USING (public.is_admin());
CREATE POLICY "Admin update leads" ON public.leads FOR UPDATE USING (public.is_admin());
CREATE POLICY "Admin manage lead activities" ON public.lead_activities FOR ALL USING (public.is_admin());

CREATE POLICY "Anyone can submit inquiries" ON public.inquiries FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin manage inquiries" ON public.inquiries FOR SELECT USING (public.is_admin());
CREATE POLICY "Admin update inquiries" ON public.inquiries FOR UPDATE USING (public.is_admin());

CREATE POLICY "Anyone can subscribe newsletter" ON public.newsletter_subscribers FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin manage newsletter subscribers" ON public.newsletter_subscribers FOR SELECT USING (public.is_admin());
CREATE POLICY "Admin manage newsletters" ON public.newsletters FOR ALL USING (public.is_admin());

-- Client portal
CREATE POLICY "Members view client accounts" ON public.client_accounts FOR SELECT USING (
  public.is_admin() OR EXISTS (
    SELECT 1 FROM public.client_members cm
    WHERE cm.client_account_id = id AND cm.user_id = auth.uid()
  )
);
CREATE POLICY "Admin manage client accounts" ON public.client_accounts FOR ALL USING (public.is_admin());

CREATE POLICY "Members view own membership" ON public.client_members FOR SELECT USING (
  user_id = auth.uid() OR public.is_admin()
);
CREATE POLICY "Admin manage client members" ON public.client_members FOR ALL USING (public.is_admin());

CREATE POLICY "Members view portal projects" ON public.portal_projects FOR SELECT USING (
  public.is_admin() OR EXISTS (
    SELECT 1 FROM public.client_members cm
    WHERE cm.client_account_id = client_account_id AND cm.user_id = auth.uid()
  )
);
CREATE POLICY "Admin manage portal projects" ON public.portal_projects FOR ALL USING (public.is_admin());

CREATE POLICY "Members view deliverables" ON public.portal_deliverables FOR SELECT USING (
  public.is_admin() OR EXISTS (
    SELECT 1 FROM public.portal_projects pp
    JOIN public.client_members cm ON cm.client_account_id = pp.client_account_id
    WHERE pp.id = portal_project_id AND cm.user_id = auth.uid()
  )
);
CREATE POLICY "Admin manage deliverables" ON public.portal_deliverables FOR ALL USING (public.is_admin());

CREATE POLICY "Admin manage events" ON public.events FOR ALL USING (public.is_admin());
CREATE POLICY "Users insert own events" ON public.events FOR INSERT WITH CHECK (user_id = auth.uid());
