import { ButtonLink } from "@/components/shared/button-link";
import { PageHeader } from "@/components/shared/page-header";

export default function UnauthorizedPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <PageHeader
        title="Unauthorized"
        description="You don't have permission to access this page."
        className="text-center"
      />
      <ButtonLink href="/dashboard">Back to Dashboard</ButtonLink>
    </div>
  );
}
