import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { buildMetadata } from "@/lib/seo/metadata";
import { getPublishedAiTools } from "@/server/repositories/content.repository";
import {
  ContentCard,
  ContentGrid,
  ContentGridItem,
} from "@/components/marketing/content-card";

export const metadata = buildMetadata({
  title: "AI Lab",
  description: "Explore AI tools, experiments, and innovation from ZORAI AI.",
  canonical: "/ai-lab",
});

export const revalidate = 3600;

export default async function AiLabPage() {
  let tools: Awaited<ReturnType<typeof getPublishedAiTools>> = [];

  try {
    tools = await getPublishedAiTools();
  } catch {
    // fallback
  }

  return (
    <Section>
      <PageHeader
        title="AI Lab"
        description="Our experimentation space for AI tools, workflows, and innovation."
      />
      <ContentGrid>
        {tools.map((tool) => (
          <ContentGridItem key={tool.id}>
            <ContentCard
              title={tool.name}
              description={tool.description}
              href={tool.url ?? `/ai-lab/${tool.slug}`}
              badge={tool.featured ? "Featured" : undefined}
            />
          </ContentGridItem>
        ))}
      </ContentGrid>
    </Section>
  );
}
