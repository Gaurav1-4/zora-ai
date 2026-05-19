import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { buildMetadata } from "@/lib/seo/metadata";
import { getPublishedResources } from "@/server/repositories/content.repository";
import {
  ContentCard,
  ContentGrid,
  ContentGridItem,
} from "@/components/marketing/content-card";
import { EmptyState } from "@/components/shared/empty-state";

export const metadata = buildMetadata({
  title: "Resources",
  description: "Guides, templates, and tools for AI adoption.",
  canonical: "/resources",
});

export const revalidate = 3600;

export default async function ResourcesPage() {
  let resources: Awaited<ReturnType<typeof getPublishedResources>> = [];

  try {
    resources = await getPublishedResources();
  } catch {
    // fallback
  }

  return (
    <Section>
      <PageHeader
        title="Resources"
        description="Guides, templates, and tools to accelerate your AI journey."
      />
      {resources.length > 0 ? (
        <ContentGrid>
          {resources.map((resource) => (
            <ContentGridItem key={resource.id}>
              <ContentCard
                title={resource.title}
                description={resource.description ?? resource.type}
                href={resource.url ?? `/resources/${resource.slug}`}
                badge={resource.type}
              />
            </ContentGridItem>
          ))}
        </ContentGrid>
      ) : (
        <EmptyState
          title="No resources yet"
          description="Connect Supabase and run seed data to populate resources."
        />
      )}
    </Section>
  );
}
