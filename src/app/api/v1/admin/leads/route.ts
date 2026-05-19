import { requireRoleAction } from "@/lib/auth/session";
import { apiError, apiSuccess } from "@/lib/api/route-handler";
import { listLeadsAdmin } from "@/server/services/admin.service";

export async function GET() {
  try {
    await requireRoleAction(["admin"]);
    const leads = await listLeadsAdmin();
    return apiSuccess(leads);
  } catch (error) {
    return apiError(error);
  }
}
