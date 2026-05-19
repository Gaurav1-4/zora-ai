import { PageHeader } from "@/components/shared/page-header";
import { requireRole } from "@/lib/auth/session";
import { LeadsTable } from "@/features/admin/components/leads-table";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Leads",
  noIndex: true,
});

export default async function AdminLeadsPage() {
  await requireRole(["admin"]);

  return (
    <div>
      <PageHeader title="Leads" description="Incoming leads from the website." />
      <LeadsTable />
    </div>
  );
}
