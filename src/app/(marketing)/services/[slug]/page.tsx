import { notFound } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { CTASection } from "@/components/marketing/cta-section";
import { buildMetadata } from "@/lib/seo/metadata";
import { getServiceBySlug } from "@/server/repositories/content.repository";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug).catch(() => null);
  if (!service) return {};
  return buildMetadata({
    title: service.title,
    description: service.description,
    canonical: `/services/${slug}`,
  });
}

export const revalidate = 3600;

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  let service = null;

  try {
    service = await getServiceBySlug(slug);
  } catch {
    // not configured
  }

  if (!service) notFound();

  const features = (service as { service_features?: { title: string; description: string }[] })
    .service_features ?? [];

  return (
    <>
      <Section>
        <PageHeader title={service.title} description={service.description} />
        {features.length > 0 && (
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-lg border border-border/40 p-6"
              >
                <h3 className="font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </Section>
      <CTASection title={`Ready to get started with ${service.title}?`} />
    </>
  );
}
