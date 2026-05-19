import { PageHeader } from "@/components/shared/page-header";
import { getProfile } from "@/lib/auth/session";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Dashboard",
  description: "Your ZORAI AI dashboard.",
  noIndex: true,
});

export default async function DashboardPage() {
  const profile = await getProfile();

  return (
    <div>
      <PageHeader
        title={`Welcome${profile?.full_name ? `, ${profile.full_name}` : ""}`}
        description="Your command center for projects, portal access, and more."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Role</CardTitle>
            <CardDescription>Your account role</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold capitalize">{profile?.role ?? "—"}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Client Portal</CardTitle>
            <CardDescription>View your projects</CardDescription>
          </CardHeader>
          <CardContent>
            <a href="/portal" className="text-sm text-primary hover:underline">
              Go to portal →
            </a>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Admin</CardTitle>
            <CardDescription>Manage content and leads</CardDescription>
          </CardHeader>
          <CardContent>
            <a href="/admin" className="text-sm text-primary hover:underline">
              Go to admin →
            </a>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
