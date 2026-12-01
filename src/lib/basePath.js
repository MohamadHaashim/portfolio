// Single source of truth for the GitHub Pages sub-path.
// Set automatically in CI from the repository name (see .github/workflows/deploy.yml).
// Empty string = site served from the domain root (local dev, user site, custom domain).
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const withBase = (path = "") => {
  if (typeof path !== "string") return "";
  if (/^(https?:)?\/\//.test(path) || path.startsWith("data:")) return path;
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
};
