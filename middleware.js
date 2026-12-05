import { NextResponse } from 'next/server';

const locales = ['en', 'fr', 'de', 'es', 'pt', 'pl'];
const collectionHandles = [
  'oil-concentrates',
  'cbd-flowers-herbs',
  'outlet',
  'cosmetics-skin-care',
  'wellness',
  'most-popular',
  'all',
];

function getLegacyLocale(value = '') {
  const language = String(value).toLowerCase().replace('_', '-');
  if (/^fr(?:-[a-z]{2})?$/.test(language)) return 'fr';
  if (/^de(?:-[a-z]{2})?$/.test(language)) return 'de';
  if (/^es(?:-[a-z]{2})?$/.test(language)) return 'es';
  if (/^(?:sv|nl)(?:-[a-z]{2})?$/.test(language)) return 'en';
  return null;
}

function isValidStorefrontPath(segments) {
  const [locale, section, detail] = segments;
  if (!locales.includes(locale)) return false;
  if (segments.length === 1) return true;
  if (['about', 'contact', 'legal'].includes(section)) return segments.length === 2;
  if (section === 'products') return segments.length <= 3;
  if (section === 'collections') {
    return segments.length === 3 && collectionHandles.includes(detail);
  }
  return false;
}

export function middleware(request) {
  const { pathname, searchParams } = request.nextUrl;
  const segments = pathname.split('/').filter(Boolean);

  if (
    pathname.startsWith('/_next/') ||
    /\.(?:avif|gif|jpe?g|png|svg|webp|ico|css|js|map|woff2?)$/i.test(pathname) ||
    ['/favicon.ico', '/icon.svg', '/robots.txt', '/sitemap.xml'].includes(pathname)
  ) {
    return NextResponse.next();
  }

  if (isValidStorefrontPath(segments)) return NextResponse.next();

  const legacyLocale = getLegacyLocale(segments[0]);
  const queryLocale = [
    searchParams.get('locale'),
    searchParams.get('language'),
    searchParams.get('lang'),
  ].map(getLegacyLocale).find(Boolean);

  return NextResponse.redirect(
    new URL(`/${legacyLocale || queryLocale || 'en'}`, request.url),
    301,
  );
}

export const config = {
  matcher: '/:path*',
};
