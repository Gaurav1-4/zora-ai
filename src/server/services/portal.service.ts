import "server-only";

import { AppError, ErrorCodes } from "@/lib/api/errors";
import {
  getClientAccountsForUser,
  getPortalProjects,
} from "@/server/repositories/content.repository";
import type { Tables } from "@/types/database";

export async function getPortalProjectsForUser(
  userId: string,
  accountId: string,
): Promise<Tables<"portal_projects">[]> {
  const memberships = await getClientAccountsForUser(userId);
  const isMember = memberships.some(
    (m) => m.client_account_id === accountId,
  );

  if (!isMember) {
    throw new AppError("Forbidden", ErrorCodes.FORBIDDEN, 403);
  }

  return getPortalProjects(accountId);
}
