import { requireRoleAction } from "@/lib/auth/session";
import { apiError, apiSuccess } from "@/lib/api/route-handler";
import { listInquiriesAdmin } from "@/server/services/admin.service";

export async function GET() {
  try {
    await requireRoleAction(["admin"]);
    const inquiries = await listInquiriesAdmin();
    return apiSuccess(inquiries);
  } catch (error) {
    return apiError(error);
  }
}
