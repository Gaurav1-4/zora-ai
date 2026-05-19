import { PageHeader } from "@/components/shared/page-header";
import { requireRole } from "@/lib/auth/session";
import { getClientAccountsForUser } from "@/server/repositories/content.repository";
import { PortalProjects } from "@/features/client-portal/components/portal-projects";
import { EmptyState } from "@/components/shared/empty-state";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Client Portal",
  description: "Access your projects and deliverables.",
  noIndex: true,
});

export default async function PortalPage() {
  const profile = await requireRole(["admin", "client"]);
  let memberships: Awaited<ReturnType<typeof getClientAccountsForUser>> = [];

  try {
    memberships = await getClientAccountsForUser(profile.id);
  } catch {
    // not configured
  }

  const firstAccount = memberships[0]?.client_accounts as
    | { id: string; name: string; slug: string }
    | null
    | undefined;

  return (
    <div>
      <PageHeader
        title="Client Portal"
        description={
          firstAccount
            ? `Projects for ${firstAccount.name}`
            : "Your client project workspace."
        }
      />
      {firstAccount ? (
        <PortalProjects accountId={firstAccount.id} />
      ) : (
        <EmptyState
          title="No client accounts"
          description="You haven't been assigned to a client account yet."
        />
      )}
    </div>
  );
}
