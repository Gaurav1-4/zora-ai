import { notFound } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Badge } from "@/components/ui/badge";
import { buildMetadata } from "@/lib/seo/metadata";
import { getProjectBySlug } from "@/server/repositories/content.repository";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug).catch(() => null);
  if (!project) return {};
  return buildMetadata({
    title: project.title,
    description: project.summary,
    canonical: `/projects/${slug}`,
  });
}

export const revalidate = 3600;

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  let project = null;

  try {
    project = await getProjectBySlug(slug);
  } catch {
    // not configured
  }

  if (!project) notFound();

  return (
    <Section>
      <PageHeader title={project.title} description={project.summary} />
      <div className="flex flex-wrap gap-2">
        {project.tech_stack.map((tech) => (
          <Badge key={tech} variant="secondary">
            {tech}
          </Badge>
        ))}
      </div>
      {project.body && (
        <div className="prose prose-invert mt-8 max-w-none">
          <p className="text-muted-foreground whitespace-pre-wrap">{project.body}</p>
        </div>
      )}
    </Section>
  );
}
