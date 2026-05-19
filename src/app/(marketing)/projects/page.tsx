import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { CTASection } from "@/components/marketing/cta-section";
import { buildMetadata } from "@/lib/seo/metadata";
import { getPublishedProjects } from "@/server/repositories/content.repository";
import {
  ContentCard,
  ContentGrid,
  ContentGridItem,
} from "@/components/marketing/content-card";

export const metadata = buildMetadata({
  title: "Projects",
  description: "Explore our portfolio of AI systems and digital platforms.",
  canonical: "/projects",
});

export const revalidate = 3600;

export default async function ProjectsPage() {
  let projects: Awaited<ReturnType<typeof getPublishedProjects>> = [];

  try {
    projects = await getPublishedProjects();
  } catch {
    // fallback
  }

  return (
    <>
      <Section>
        <PageHeader
          title="Projects"
          description="Production-grade systems we've built for forward-thinking businesses."
        />
        <ContentGrid>
          {projects.map((project) => (
            <ContentGridItem key={project.id}>
              <ContentCard
                title={project.title}
                description={project.summary}
                href={`/projects/${project.slug}`}
                tags={project.tech_stack}
                badge={project.featured ? "Featured" : undefined}
              />
            </ContentGridItem>
          ))}
        </ContentGrid>
      </Section>
      <CTASection />
    </>
  );
}
