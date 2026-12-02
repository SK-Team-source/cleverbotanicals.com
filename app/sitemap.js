import { locales } from '../lib/i18n';
import { collections, getProducts } from '../lib/shopify';

export default async function sitemap() {
  const base = 'https://cleverbotanicals.com';
  const staticRoutes = ['', '/products', '/about', '/contact', '/legal'];
  const products = await getProducts();
  const collectionRoutes = collections.map((collection) => `/collections/${collection.handle}`);
  const productRoutes = products.map((product) => `/products/${encodeURIComponent(product.handle)}`);
  const routes = [...staticRoutes, ...collectionRoutes, ...productRoutes];

  return routes.flatMap((route) => {
    const entries = locales.map((locale) => ({
      url: `${base}/${locale}${route}`,
      changeFrequency: 'weekly',
      priority: route === '' ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          locales.map((language) => [language, `${base}/${language}${route}`]),
        ),
      },
    }));
    return entries;
  });
}
