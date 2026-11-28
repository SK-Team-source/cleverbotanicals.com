import { t } from '../../../lib/i18n';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const d = t(locale);
  return {
    title: d.contact,
    description: d.contactDescription,
    alternates: {
      canonical: `https://cleverbotanicals.com/${locale}/contact`,
      languages: Object.fromEntries(['en','fr','de','es','pt','pl'].map((language) => [language, `https://cleverbotanicals.com/${language}/contact`])),
    },
  };
}

export default async function Contact({ params }) {
  const { locale } = await params;
  const d = t(locale);

  return (
    <section className="section page-section">
      <div className="container prose">
        <span className="eyebrow">{d.contactEyebrow}</span>
        <h1>{d.contactTitle}</h1>
        <p>{d.contactDescription}</p>
        <a
          className="btn btn-dark"
          href="https://cleverbotanics.com/pages/contact-us"
          target="_blank"
          rel="noopener noreferrer"
        >
          {d.contactStore} ↗
        </a>
        <p>
          <a className="text-link" href="mailto:sales@cleverbotanics.com">
            sales@cleverbotanics.com
          </a>
        </p>
      </div>
    </section>
  );
}
