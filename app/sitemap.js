import { locales } from '../lib/i18n';
import { collections, getProducts } from '../lib/shopify';
import { siteUrl } from '../lib/site-url';

export default async function sitemap() {
  const staticRoutes = ['', '/products', '/about', '/contact', '/legal'];
  const products = await getProducts();
  const collectionRoutes = collections
    .filter((collection) => collection.handle !== 'cbd-flowers-herbs' || products.some((product) =>
      (product.collections || [product.collection]).includes(collection.handle)))
    .map((collection) => `/collections/${collection.handle}`);
  const productRoutes = products.map((product) => `/products/${encodeURIComponent(product.handle)}`);
  const routes = [...staticRoutes, ...collectionRoutes, ...productRoutes];

  return routes.flatMap((route) => {
    const entries = locales.map((locale) => ({
      url: siteUrl(`/${locale}${route}`),
      changeFrequency: 'weekly',
      priority: route === '' ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          locales.map((language) => [language, siteUrl(`/${language}${route}`)]),
        ),
      },
    }));
    return entries;
  });
}
