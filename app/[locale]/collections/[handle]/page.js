import {notFound,redirect} from 'next/navigation';
import ProductBrowser from '../../../../components/ProductBrowser';
import {collections,getProducts} from '../../../../lib/shopify';
import {getCollectionText,t} from '../../../../lib/i18n';
import {siteUrl} from '../../../../lib/site-url';

export async function generateMetadata({params}) {
 const {locale,handle}=await params;
 const d=t(locale);
 const col=collections.find(c=>c.handle===handle);
 const copy=col?getCollectionText(locale,handle,col):null;
 return {
  title:copy?.title||d.all,
  description:copy?.description||d.collectionIntro,
  alternates:{
   canonical:siteUrl(`/${locale}/collections/${handle}`),
   languages:Object.fromEntries(['en','fr','de','es','pt','pl'].map(language=>[language,siteUrl(`/${language}/collections/${handle}`)]))
  }
 };
}

export default async function Collection({params}) {
  const {locale,handle}=await params;
  const col=collections.find(c=>c.handle===handle);
  if(!col)notFound();
  const d=t(locale);
  const isMostPopular = handle === 'most-popular';
  const collectionText=getCollectionText(locale,handle,col);
  const all=await getProducts();
  const products=handle==='all'?all:all.filter(p=>(p.collections||[p.collection]).includes(handle));
  if(handle==='cbd-flowers-herbs'&&!products.length)redirect(`/${locale}/products`);

  return (
    <section className={`section page-section collection-page${isMostPopular ? ' collection-page-most-popular' : ''}`}>
      <div className="container">
        <div className={`collection-intro ${isMostPopular ? 'collection-intro-most-popular' : ''}`}>
          {col.image && (
            <div className="collection-intro-media img-fallback-slot">
              <img
                src={isMostPopular ? '/most-popular-hero.jpg' : col.image}
                alt=""
                className="collection-intro-image"
              />
            </div>
          )}
          <div className="collection-intro-copy">
            {!isMostPopular && <span className="eyebrow">{d.collectionLabel}</span>}
            <h1>{collectionText.title}</h1>
            <p>{collectionText.description}</p>
            {isMostPopular && (
              <a className="btn btn-dark" href="#collection-products">
                {d.browse} <span aria-hidden="true">↓</span>
              </a>
            )}
          </div>
        </div>
        <div id={isMostPopular ? 'collection-products' : undefined}>
          <ProductBrowser products={products} locale={locale}/>
        </div>
        <p className="notice">
          {d.collectionNotice}{' '}
          <a href={`https://cleverbotanics.com/collections/${handle}`} target="_blank" rel="noopener noreferrer">
            {d.shopifyStore} ↗
          </a>.
        </p>
      </div>
    </section>
  );
}
