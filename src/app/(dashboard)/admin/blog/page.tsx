import { PageHeader } from "@/components/shared/page-header";
import { requireRole } from "@/lib/auth/session";
import { BlogPostForm } from "@/features/admin/components/blog-post-form";
import { listBlogPostsAdmin } from "@/server/services/admin.service";
import { Badge } from "@/components/ui/badge";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Blog CMS",
  noIndex: true,
});

export default async function AdminBlogPage() {
  await requireRole(["admin", "founder"]);

  let posts: Awaited<ReturnType<typeof listBlogPostsAdmin>> = [];

  try {
    posts = await listBlogPostsAdmin();
  } catch {
    // not configured
  }

  return (
    <div>
      <PageHeader
        title="Blog CMS"
        description="Create and manage blog posts."
      />
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 text-lg font-semibold">Create Post</h2>
          <BlogPostForm />
        </div>
        <div>
          <h2 className="mb-4 text-lg font-semibold">Existing Posts</h2>
          <ul className="space-y-3">
            {posts.map((post) => (
              <li
                key={post.id}
                className="flex items-center justify-between rounded-lg border border-border/40 p-4"
              >
                <span className="font-medium">{post.title}</span>
                <Badge variant="secondary">{post.status}</Badge>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
