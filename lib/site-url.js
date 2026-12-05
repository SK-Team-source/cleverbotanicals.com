const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://cleverbotanicals.com';

export const SITE_URL = new URL(configuredSiteUrl).origin;

export function siteUrl(path = '/') {
  return new URL(path, `${SITE_URL}/`).toString();
}
