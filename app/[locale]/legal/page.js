import Link from 'next/link';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return {
    title: locale === 'de' ? 'Impressum' : 'Legal & company details',
    description: 'Legal entity, registered address and contact information.',
    alternates: { canonical: `https://cleverbotanicals.com/${locale}/legal` },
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
