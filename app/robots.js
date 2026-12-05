import { siteUrl } from '../lib/site-url';

export default function robots() {
  const isProduction = process.env.VERCEL_ENV === 'production';
  return {
    rules: { userAgent: '*', allow: '/' },
    ...(isProduction ? { sitemap: siteUrl('/sitemap.xml') } : {}),
  };
}
