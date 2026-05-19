export const APP_ROLES = ["admin", "founder", "client", "public"] as const;
export type AppRole = (typeof APP_ROLES)[number];

/**
 * Route access by prefix — longest match wins (sort by path length desc).
 * More specific routes must be listed before broader prefixes in the object,
 * but hasRouteAccess sorts at runtime for safety.
 */
export const ROUTE_ACCESS: Record<string, AppRole[]> = {
  "/admin/blog": ["admin", "founder"],
  "/admin/leads": ["admin"],
  "/admin/inquiries": ["admin"],
  "/admin": ["admin"],
  "/dashboard": ["admin", "founder", "client"],
  "/portal": ["admin", "client"],
};

export function hasRouteAccess(role: AppRole, pathname: string): boolean {
  const entries = Object.entries(ROUTE_ACCESS).sort(
    (a, b) => b[0].length - a[0].length,
  );

  for (const [prefix, roles] of entries) {
    if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
      return roles.includes(role);
    }
  }

  return true;
}

export function getDefaultRedirect(role: AppRole): string {
  switch (role) {
    case "admin":
      return "/admin";
    case "founder":
      return "/dashboard";
    case "client":
      return "/portal";
    default:
      return "/dashboard";
  }
}
