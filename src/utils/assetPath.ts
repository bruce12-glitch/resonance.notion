/**
 * Subpath-safe base URL helpers so the app runs cleanly both at root `/`
 * (local dev / AI Studio preview) and under a GitHub Pages subpath like
 * `/resonance.notion/`.
 */

export function normalizeBasePath(rawBase: string | undefined): string {
  if (!rawBase || rawBase === '/' || rawBase === './') return '';
  const withLeading = rawBase.startsWith('/') ? rawBase : `/${rawBase}`;
  return withLeading.replace(/\/+$/, '');
}

const RUNTIME_BASE = normalizeBasePath(
  (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL
);

export function withBasePath(
  assetPath: string,
  baseOverride?: string
): string {
  if (!assetPath) return assetPath;
  // Leave absolute external URLs, data URIs, and already-prefixed paths intact
  if (/^(https?:|data:|blob:)/i.test(assetPath)) return assetPath;
  const base =
    baseOverride !== undefined ? normalizeBasePath(baseOverride) : RUNTIME_BASE;
  if (!base) return assetPath;
  if (assetPath === base || assetPath.startsWith(`${base}/`)) {
    return assetPath;
  }
  const normalizedAsset = assetPath.startsWith('/')
    ? assetPath
    : `/${assetPath}`;
  return `${base}${normalizedAsset}`;
}

export function stripBasePath(
  pathname: string,
  baseOverride?: string
): string {
  const base =
    baseOverride !== undefined ? normalizeBasePath(baseOverride) : RUNTIME_BASE;
  const raw = pathname || '/';
  if (!base) return raw;
  if (raw === base || raw === `${base}/`) return '/';
  if (raw.startsWith(`${base}/`)) {
    return raw.slice(base.length) || '/';
  }
  return raw;
}

export function toHistoryUrl(appUrl: string, baseOverride?: string): string {
  const base =
    baseOverride !== undefined ? normalizeBasePath(baseOverride) : RUNTIME_BASE;
  const normalized = appUrl
    ? appUrl.startsWith('/')
      ? appUrl
      : `/${appUrl}`
    : '/';
  if (!base) return normalized;
  if (normalized === base || normalized.startsWith(`${base}/`)) {
    return normalized;
  }
  return normalized === '/' ? `${base}/` : `${base}${normalized}`;
}
