import { requireRoleAction } from "@/lib/auth/session";
import { apiError, apiSuccess } from "@/lib/api/route-handler";
import { getPortalProjectsForUser } from "@/server/services/portal.service";

type Params = { params: Promise<{ accountId: string }> };

export async function GET(_request: Request, { params }: Params) {
  try {
    const profile = await requireRoleAction(["admin", "client"]);
    const { accountId } = await params;
    const projects = await getPortalProjectsForUser(profile.id, accountId);
    return apiSuccess(projects);
  } catch (error) {
    return apiError(error);
  }
}
