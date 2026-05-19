import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { buildMetadata } from "@/lib/seo/metadata";
import { getPublishedBlogPosts } from "@/server/repositories/content.repository";
import {
  ContentCard,
  ContentGrid,
  ContentGridItem,
} from "@/components/marketing/content-card";
import { NewsletterForm } from "@/features/leads/components/newsletter-form";

export const metadata = buildMetadata({
  title: "Blog",
  description: "Insights on AI systems, automation, and business modernization.",
  canonical: "/blog",
});

export const revalidate = 3600;

export default async function BlogPage() {
  let posts: Awaited<ReturnType<typeof getPublishedBlogPosts>> = [];

  try {
    posts = await getPublishedBlogPosts();
  } catch {
    // fallback
  }

  return (
    <>
      <Section>
        <PageHeader
          title="Blog"
          description="Thoughts on AI, automation, and building for the future."
        />
        <ContentGrid>
          {posts.map((post) => (
            <ContentGridItem key={post.id}>
              <ContentCard
                title={post.title}
                description={post.excerpt ?? ""}
                href={`/blog/${post.slug}`}
                tags={post.tags}
              />
            </ContentGridItem>
          ))}
        </ContentGrid>
        <div className="mt-16 rounded-lg border border-border/40 p-8">
          <h3 className="text-lg font-semibold">Stay updated</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Subscribe to our newsletter for the latest insights.
          </p>
          <div className="mt-4">
            <NewsletterForm />
          </div>
        </div>
      </Section>
    </>
  );
}
