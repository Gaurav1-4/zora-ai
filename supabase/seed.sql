-- Dev seed data for ZORAI AI

INSERT INTO public.services (slug, title, description, icon, sort_order, status, seo) VALUES
  ('ai-systems', 'AI Systems', 'Custom AI agents, workflows, and intelligent automation for modern businesses.', 'brain', 1, 'published', '{"seo_title": "AI Systems"}'),
  ('automation', 'Business Automation', 'Streamline operations with premium automation ecosystems.', 'zap', 2, 'published', '{}'),
  ('web-platforms', 'Modern Web Platforms', 'High-performance websites and digital systems built for growth.', 'globe', 3, 'published', '{}'),
  ('voice-ai', 'AI Voice Systems', 'Intelligent voice agents and conversational AI for customer engagement.', 'mic', 4, 'published', '{}');

INSERT INTO public.service_features (service_id, title, description, sort_order)
SELECT id, 'Strategy & Architecture', 'End-to-end AI system design aligned with business goals.', 1 FROM public.services WHERE slug = 'ai-systems'
UNION ALL
SELECT id, 'Implementation', 'Production-grade deployment with security-first patterns.', 2 FROM public.services WHERE slug = 'ai-systems';

INSERT INTO public.projects (slug, title, summary, body, tech_stack, featured, status, cover_image) VALUES
  ('ai-lead-engine', 'AI Lead Engine', 'Automated lead qualification and routing system for a B2B SaaS company.', 'Built an intelligent lead scoring pipeline with CRM integration.', ARRAY['Next.js', 'Supabase', 'OpenAI'], true, 'published', NULL),
  ('voice-support-agent', 'Voice Support Agent', '24/7 AI voice agent handling customer support for an e-commerce brand.', 'Reduced support ticket volume by 40% with natural voice interactions.', ARRAY['Vapi', 'Node.js', 'PostgreSQL'], true, 'published', NULL),
  ('modernization-platform', 'Business Modernization Platform', 'Unified dashboard for workflow automation and analytics.', 'Replaced legacy systems with a modern, scalable platform.', ARRAY['Next.js', 'Tailwind', 'Supabase'], false, 'published', NULL);

INSERT INTO public.case_studies (slug, client_name, challenge, solution, results, status, published_at) VALUES
  ('saas-lead-automation', 'TechFlow SaaS', 'Manual lead qualification was slowing sales cycles.', 'Deployed an AI-powered lead engine with automated scoring and routing.', '{"conversion_lift": "35%", "time_saved": "20 hours/week"}', 'published', NOW()),
  ('ecommerce-voice-ai', 'RetailMax', 'High support volume during peak seasons.', 'Built a voice AI agent with seamless human handoff.', '{"ticket_reduction": "40%", "csat": "4.8/5"}', 'published', NOW());

INSERT INTO public.blog_posts (slug, title, excerpt, content, tags, status, published_at) VALUES
  ('future-of-ai-agencies', 'The Future of AI Agencies', 'How AI-first agencies are reshaping business modernization.', 'The landscape of AI agencies is evolving rapidly. Businesses need partners who understand both technology and growth...', ARRAY['AI', 'Strategy'], 'published', NOW()),
  ('building-secure-ai-systems', 'Building Secure AI Systems', 'Security-first patterns for production AI deployments.', 'Security must be foundational, not an afterthought, when building AI systems...', ARRAY['Security', 'AI'], 'published', NOW());

INSERT INTO public.resource_categories (slug, name) VALUES
  ('guides', 'Guides'),
  ('templates', 'Templates'),
  ('tools', 'Tools');

INSERT INTO public.resources (slug, type, title, description, url, category_id, status, published_at)
SELECT 'ai-readiness-guide', 'guide', 'AI Readiness Guide', 'Assess your business readiness for AI adoption.', 'https://example.com/guide', id, 'published', NOW()
FROM public.resource_categories WHERE slug = 'guides';

INSERT INTO public.ai_tool_categories (slug, name) VALUES
  ('automation', 'Automation'),
  ('llm', 'LLM Tools'),
  ('voice', 'Voice AI');

INSERT INTO public.ai_tools (slug, name, description, url, category_id, featured, status, published_at)
SELECT 'workflow-builder', 'Workflow Builder', 'Visual automation builder for business processes.', 'https://example.com', id, true, 'published', NOW()
FROM public.ai_tool_categories WHERE slug = 'automation';

INSERT INTO public.founder_content (section_key, content, status) VALUES
  ('hero', '{"headline": "Building the future of AI-powered business", "subheadline": "ZORAI AI helps businesses grow with intelligent systems, automation, and premium digital experiences."}', 'published'),
  ('story', '{"sections": [{"title": "Our Mission", "body": "We believe every business deserves access to world-class AI systems."}, {"title": "Our Approach", "body": "Security-first, scalable, and designed for long-term growth."}]}', 'published');
