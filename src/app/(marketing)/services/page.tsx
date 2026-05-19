import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { CTASection } from "@/components/marketing/cta-section";
import { buildMetadata } from "@/lib/seo/metadata";
import { getPublishedServices } from "@/server/repositories/content.repository";
import {
  ContentCard,
  ContentGrid,
  ContentGridItem,
} from "@/components/marketing/content-card";

export const metadata = buildMetadata({
  title: "Services",
  description: "AI systems, automation, web platforms, and voice AI services.",
  canonical: "/services",
});

export const revalidate = 3600;

export default async function ServicesPage() {
  let services: Awaited<ReturnType<typeof getPublishedServices>> = [];

  try {
    services = await getPublishedServices();
  } catch {
    // fallback below
  }

  return (
    <>
      <Section>
        <PageHeader
          title="Services"
          description="End-to-end AI systems and digital modernization for ambitious businesses."
        />
        <ContentGrid>
          {services.length > 0 ? (
            services.map((service) => (
              <ContentGridItem key={service.id}>
                <ContentCard
                  title={service.title}
                  description={service.description}
                  href={`/services/${service.slug}`}
                />
              </ContentGridItem>
            ))
          ) : (
            <ContentGridItem>
              <ContentCard
                title="Configure Supabase"
                description="Connect your Supabase project to load services from the database."
                href="/contact"
              />
            </ContentGridItem>
          )}
        </ContentGrid>
      </Section>
      <CTASection />
    </>
  );
}
