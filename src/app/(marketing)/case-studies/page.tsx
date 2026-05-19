import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { CTASection } from "@/components/marketing/cta-section";
import { buildMetadata } from "@/lib/seo/metadata";
import { getPublishedCaseStudies } from "@/server/repositories/content.repository";
import {
  ContentCard,
  ContentGrid,
  ContentGridItem,
} from "@/components/marketing/content-card";

export const metadata = buildMetadata({
  title: "Case Studies",
  description: "Real results from AI systems and business modernization projects.",
  canonical: "/case-studies",
});

export const revalidate = 3600;

export default async function CaseStudiesPage() {
  let caseStudies: Awaited<ReturnType<typeof getPublishedCaseStudies>> = [];

  try {
    caseStudies = await getPublishedCaseStudies();
  } catch {
    // fallback
  }

  return (
    <>
      <Section>
        <PageHeader
          title="Case Studies"
          description="How we've helped businesses transform with AI and automation."
        />
        <ContentGrid>
          {caseStudies.map((study) => (
            <ContentGridItem key={study.id}>
              <ContentCard
                title={study.client_name}
                description={study.challenge}
                href={`/case-studies/${study.slug}`}
                badge="Case Study"
              />
            </ContentGridItem>
          ))}
        </ContentGrid>
      </Section>
      <CTASection />
    </>
  );
}
