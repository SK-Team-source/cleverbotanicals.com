import { locales } from '../lib/i18n';

export default function sitemap() {
  const base = 'https://cleverbotanicals.com';
  const routes = ['', '/products', '/about', '/contact', '/legal'];
  return locales.flatMap((locale) =>
    routes.map((route) => ({
      url: `${base}/${locale}${route}`,
      changeFrequency: 'weekly',
      priority: route === '' ? 1 : 0.7,
    })),
  );
}
