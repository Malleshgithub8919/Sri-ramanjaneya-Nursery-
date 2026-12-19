export const SITE_URL = __SITE_URL__

export function absoluteUrl(path) {
  return new URL(path, SITE_URL).href
}
