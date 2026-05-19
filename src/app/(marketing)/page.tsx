import { HeroSection } from "@/components/marketing/hero-section";
import { CTASection } from "@/components/marketing/cta-section";
import { Section } from "@/components/shared/section";
import {
  ContentCard,
  ContentGrid,
  ContentGridItem,
} from "@/components/marketing/content-card";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE_DESCRIPTION } from "@/lib/constants/site";
import {
  getPublishedProjects,
  getPublishedServices,
} from "@/server/repositories/content.repository";

export const metadata = buildMetadata({
  description: SITE_DESCRIPTION,
  canonical: "/",
});

export const revalidate = 3600;

export default async function HomePage() {
  let services: Awaited<ReturnType<typeof getPublishedServices>> = [];
  let projects: Awaited<ReturnType<typeof getPublishedProjects>> = [];

  try {
    [services, projects] = await Promise.all([
      getPublishedServices(),
      getPublishedProjects(true),
    ]);
  } catch {
    // Supabase not configured — render with empty data
  }

  return (
    <>
      <HeroSection />

      <Section>
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          What we build
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Premium AI systems, automation, and digital platforms for modern
          businesses.
        </p>
        <ContentGrid>
          {services.length > 0
            ? services.map((service) => (
                <ContentGridItem key={service.id}>
                  <ContentCard
                    title={service.title}
                    description={service.description}
                    href={`/services/${service.slug}`}
                  />
                </ContentGridItem>
              ))
            : [
                { title: "AI Systems", description: "Custom AI agents and intelligent automation.", href: "/services" },
                { title: "Automation", description: "Streamline operations with premium workflows.", href: "/services" },
                { title: "Web Platforms", description: "High-performance digital systems built for growth.", href: "/services" },
              ].map((item) => (
                <ContentGridItem key={item.title}>
                  <ContentCard {...item} />
                </ContentGridItem>
              ))}
        </ContentGrid>
      </Section>

      <Section className="border-t border-border/40 bg-muted/10">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Featured projects
        </h2>
        <ContentGrid>
          {projects.length > 0
            ? projects.slice(0, 3).map((project) => (
                <ContentGridItem key={project.id}>
                  <ContentCard
                    title={project.title}
                    description={project.summary}
                    href={`/projects/${project.slug}`}
                    tags={project.tech_stack}
                    badge="Featured"
                  />
                </ContentGridItem>
              ))
            : [
                { title: "AI Lead Engine", description: "Automated lead qualification for B2B SaaS.", href: "/projects", tags: ["Next.js", "Supabase"] },
                { title: "Voice Support Agent", description: "24/7 AI voice support for e-commerce.", href: "/projects", tags: ["Voice AI"] },
              ].map((item) => (
                <ContentGridItem key={item.title}>
                  <ContentCard {...item} badge="Featured" />
                </ContentGridItem>
              ))}
        </ContentGrid>
      </Section>

      <CTASection />
    </>
  );
}
