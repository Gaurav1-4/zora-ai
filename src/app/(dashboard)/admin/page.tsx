import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { requireRole } from "@/lib/auth/session";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Admin",
  description: "ZORAI AI admin panel.",
  noIndex: true,
});

const ADMIN_LINKS = [
  { href: "/admin/leads", title: "Leads", description: "Manage incoming leads" },
  { href: "/admin/inquiries", title: "Inquiries", description: "Review contact form submissions" },
  { href: "/admin/blog", title: "Blog CMS", description: "Create and manage blog posts" },
];

export default async function AdminPage() {
  await requireRole(["admin"]);

  return (
    <div>
      <PageHeader
        title="Admin"
        description="Manage content, leads, and platform settings."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ADMIN_LINKS.map((link) => (
          <Link key={link.href} href={link.href}>
            <Card className="transition-colors hover:border-primary/50">
              <CardHeader>
                <CardTitle>{link.title}</CardTitle>
                <CardDescription>{link.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
