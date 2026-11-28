import { t } from '../../../lib/i18n';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const d = t(locale);
  return {
    title: d.aboutTitle,
    description: d.aboutParagraph1,
    alternates: {
      canonical: `https://cleverbotanicals.com/${locale}/about`,
      languages: Object.fromEntries(['en','fr','de','es','pt','pl'].map((language) => [language, `https://cleverbotanicals.com/${language}/about`])),
    },
  };
}

export default async function About({ params }) {
  const { locale } = await params;
  const d = t(locale);

  return (
    <section className="section page-section">
      <div className="container prose">
        <span className="eyebrow">{d.aboutEyebrow}</span>
        <h1>{d.aboutTitle}</h1>
        <p>{d.aboutParagraph1}</p>
        <p>{d.aboutParagraph2}</p>
        <a
          className="btn btn-dark"
          href="https://cleverbotanics.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          {d.visitStore} ↗
        </a>
      </div>
    </section>
  );
}
