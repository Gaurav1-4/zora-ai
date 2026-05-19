import { PageHeader } from "@/components/shared/page-header";
import { requireRole } from "@/lib/auth/session";
import { InquiriesTable } from "@/features/admin/components/inquiries-table";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Inquiries",
  noIndex: true,
});

export default async function AdminInquiriesPage() {
  await requireRole(["admin"]);

  return (
    <div>
      <PageHeader title="Inquiries" description="Contact form submissions." />
      <InquiriesTable />
    </div>
  );
}
