const SAFE_PATH_REGEX = /^\/[a-zA-Z0-9/_-]*$/;

/**
 * Validates internal redirect paths to prevent open redirects.
 * Rejects protocol-relative URLs, absolute URLs, and backslash paths.
 */
export function getSafeRedirectPath(
  path: string | null | undefined,
  fallback = "/dashboard",
): string {
  if (!path) return fallback;

  const trimmed = path.trim();

  if (
    !trimmed.startsWith("/") ||
    trimmed.startsWith("//") ||
    trimmed.includes("\\") ||
    trimmed.includes(":") ||
    !SAFE_PATH_REGEX.test(trimmed)
  ) {
    return fallback;
  }

  return trimmed;
}
