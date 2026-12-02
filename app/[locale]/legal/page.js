import Link from 'next/link';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const legalCopy = {
    en: ['Legal & company details', 'Legal entity, registered address and contact information.'],
    fr: ['Mentions legales', 'Entité juridique, adresse du siège social et coordonnées.'],
    de: ['Impressum', 'Rechtsträger, Anschrift und Kontaktdaten.'],
    es: ['Información legal', 'Entidad jurídica, dirección registrada y datos de contacto.'],
    pt: ['Informação legal', 'Entidade jurídica, morada registada e contactos.'],
    pl: ['Informacje prawne', 'Podmiot prawny, adres siedziby i dane kontaktowe.'],
  }[locale] || ['Legal & company details', 'Legal entity, registered address and contact information.'];
  return {
    title: legalCopy[0],
    description: legalCopy[1],
    alternates: {
      canonical: `https://cleverbotanicals.com/${locale}/legal`,
      languages: Object.fromEntries(['en','fr','de','es','pt','pl'].map((language) => [language, `https://cleverbotanicals.com/${language}/legal`])),
    },
  };
}

export default async function Legal({ params }) {
  const { locale } = await params;

  return (
    <section className="section page-section">
      <div className="container prose">
        <span className="eyebrow">CLEVER BOTANICS</span>
        <h1>{locale === 'de' ? 'Impressum' : 'Legal & company details'}</h1>
        <p><strong>The Greensome Ltd</strong></p>
        <p>Company no. 11743419</p>
        <p>Registered office:<br />41 Brushfield Way, Knaphill, Woking, Surrey, GU21 2TQ, United Kingdom</p>
        <p>Email: <a href="mailto:sales@cleverbotanics.com">sales@cleverbotanics.com</a></p>
        <p>
          <Link className="text-link" href={`/${locale}/contact`}>Contact page</Link>
        </p>
      </div>
    </section>
  );
}
