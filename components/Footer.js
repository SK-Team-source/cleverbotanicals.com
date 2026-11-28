import Link from 'next/link';
import { t } from '../lib/i18n';

export default function Footer({ locale }) {
  const d = t(locale);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href={`/${locale}`} className="footer-logo">
              <img
                className="footer-brand-logo"
                src="/clever-botanics-footer-logo.webp"
                alt="Clever Botanics"
              />
            </Link>
            <p>{d.footerDescription}</p>
          </div>
          <div>
            <h2>{d.explore}</h2>
            <Link href={`/${locale}/products`}>{d.all}</Link>
            <Link href={`/${locale}/collections/most-popular`}>{d.mostPopular}</Link>
            <Link href={`/${locale}/about`}>{d.about}</Link>
            <Link href={`/${locale}/contact`}>{d.contact}</Link>
          </div>
          <div>
            <h2>{d.store}</h2>
            <a href="https://cleverbotanics.com/" target="_blank" rel="noopener noreferrer">
              {d.shopifyStore} ↗
            </a>
            <a
              href="https://cleverbotanics.com/policies/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
            >
              {d.privacyPolicy} ↗
            </a>
            <Link href={`/${locale}/legal`}>{d.legal || 'Legal / Imprint'}</Link>
            <a href="mailto:sales@cleverbotanics.com">sales@cleverbotanics.com</a>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-bottom-cell">
            <span className="footer-bottom-label">Company</span>
            <span>The Greensome Ltd · No. 11743419</span>
          </div>
          <div className="footer-bottom-cell">
            <span className="footer-bottom-label">Registered office</span>
            <span>41 Brushfield Way, Knaphill, Woking, Surrey, GU21 2TQ, United Kingdom</span>
          </div>
          <div className="footer-bottom-cell footer-bottom-notes">
            <span>© {new Date().getFullYear()} Clever Botanics</span>
            <span>{d.footerNotice} {d.footerAgeNotice}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
