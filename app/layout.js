import './globals.css';
import './storefront.css';
import { SITE_URL } from '../lib/site-url';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  robots: process.env.VERCEL_ENV === 'production'
    ? { index: true, follow: true }
    : { index: false, follow: false },
  title: {
    default: 'Clever Botanics | Botanical Discovery',
    template: '%s | Clever Botanics',
  },
  description:
    'Explore the Clever Botanics product collection. Browse products and complete purchases on the official Shopify store.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
