/**
 * Must match basePath in next.config.ts.
 * Empty in development, prefixed in production (e.g. GitHub Pages).
 */
export const BASE_PATH =
  process.env.NODE_ENV === "production" ? "/cti_spe_hftc_2025_meeting" : "";

export function assetPath(path: string): string {
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}
