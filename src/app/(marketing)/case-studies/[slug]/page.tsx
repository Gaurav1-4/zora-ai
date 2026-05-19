import { notFound } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { buildMetadata } from "@/lib/seo/metadata";
import { getCaseStudyBySlug } from "@/server/repositories/content.repository";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const study = await getCaseStudyBySlug(slug).catch(() => null);
  if (!study) return {};
  return buildMetadata({
    title: study.client_name,
    description: study.challenge,
    canonical: `/case-studies/${slug}`,
  });
}

export const revalidate = 3600;

export default async function CaseStudyDetailPage({ params }: Props) {
  const { slug } = await params;
  let study = null;

  try {
    study = await getCaseStudyBySlug(slug);
  } catch {
    // not configured
  }

  if (!study) notFound();

  const results = study.results as Record<string, string>;

  return (
    <Section>
      <PageHeader title={study.client_name} description={study.challenge} />
      <div className="mt-8 space-y-8">
        <div>
          <h2 className="text-lg font-semibold">Challenge</h2>
          <p className="mt-2 text-muted-foreground">{study.challenge}</p>
        </div>
        <div>
          <h2 className="text-lg font-semibold">Solution</h2>
          <p className="mt-2 text-muted-foreground">{study.solution}</p>
        </div>
        {Object.keys(results).length > 0 && (
          <div>
            <h2 className="text-lg font-semibold">Results</h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              {Object.entries(results).map(([key, value]) => (
                <div key={key} className="rounded-lg border border-border/40 p-4">
                  <dt className="text-sm text-muted-foreground capitalize">
                    {key.replace(/_/g, " ")}
                  </dt>
                  <dd className="mt-1 text-2xl font-bold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </Section>
  );
}
