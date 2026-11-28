export default function robots() {
  const isProduction = process.env.VERCEL_ENV === 'production' || !process.env.VERCEL_ENV;
  return {
    rules: isProduction
      ? { userAgent: '*', allow: '/' }
      : { userAgent: '*', disallow: '/' },
    sitemap: 'https://cleverbotanicals.com/sitemap.xml',
  };
}
