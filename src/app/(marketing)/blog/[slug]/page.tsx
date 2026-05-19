import { notFound } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Badge } from "@/components/ui/badge";
import { buildMetadata } from "@/lib/seo/metadata";
import { articleJsonLd } from "@/lib/seo/json-ld";
import { SITE_URL } from "@/lib/constants/site";
import { getBlogPostBySlug } from "@/server/repositories/content.repository";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug).catch(() => null);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.excerpt ?? undefined,
    canonical: `/blog/${slug}`,
  });
}

export const revalidate = 3600;

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  let post = null;

  try {
    post = await getBlogPostBySlug(slug);
  } catch {
    // not configured
  }

  if (!post) notFound();

  const jsonLd = articleJsonLd({
    title: post.title,
    description: post.excerpt ?? "",
    url: `${SITE_URL}/blog/${slug}`,
    publishedAt: post.published_at ?? post.created_at,
  });

  return (
    <Section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeader title={post.title} description={post.excerpt ?? undefined} />
      <div className="flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <Badge key={tag} variant="outline">
            {tag}
          </Badge>
        ))}
      </div>
      <article className="prose prose-invert mt-8 max-w-none">
        <p className="whitespace-pre-wrap text-muted-foreground">{post.content}</p>
      </article>
    </Section>
  );
}
