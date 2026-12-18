import Image from 'next/image';
import Link from 'next/link';
import NavBar2 from '../../components/NavBar2';
import { readContent } from '@/lib/admin/content';

export const dynamic = 'force-dynamic';

export default async function AltaiTripPage() {
  const { altai: [trip], gallery } = await readContent();
  const itinerary = (trip.itinerary || '').split('\n').filter(Boolean).map((entry) => {
    const [title, ...description] = entry.split('|');
    return { title, description: description.join('|') };
  });
  const highlights = (trip.highlights || '').split('\n').filter(Boolean);
  return (
    <main className="trip-detail-page">
      <NavBar2 />
      <section className="trip-detail-hero"><div className="trip-detail-hero-copy">
        <Link className="trip-back-link" href={trip.lien}>{trip.bouton}</Link>
        <span className="home-eyebrow">{trip.eyebrow}</span><h1>{trip.title}</h1><p>{trip.description}</p>
        <div className="trip-detail-facts"><div><span>{trip.mention}</span><strong>{trip.dates}</strong></div><div><span>{trip.mention_2}</span><strong>{trip.duration}</strong></div><div><span>{trip.mention_3}</span><strong>{trip.price}</strong></div><div><span>{trip.mention_4}</span><strong>{trip.group}</strong></div></div>
        <Link href={trip.lien_2} className="btn btn-primary">{trip.bouton_2}</Link>
      </div><div className="trip-detail-cover"><Image src={trip.image || '/mongolie/Mongolie_8.jpeg'} alt={trip.imageAlt} fill priority sizes="(max-width: 800px) 100vw, 46vw" /></div></section>
      <section className="trip-detail-section">
        <div className="trip-gallery">
          {gallery.map(({ image: src, imageAlt: alt }, index) => (
              <a key={index} href={src}>
                <Image src={src} alt={alt} fill sizes={`(max-width: 640px) ${[0, 7, 16].includes(index) ? '100vw' : '50vw'}, ${[0, 7, 15].includes(index) ? 'min(66vw, 660px)' : 'min(33vw, 330px)'}`} />
              </a>
            ))}
        </div>
        <div className="trip-itinerary">{itinerary.map((stage, index) => <article className="trip-itinerary-card" key={`${index}-${stage.title}`}><span className="trip-step-number">{String(index + 1).padStart(2, '0')}</span><div><h3>{stage.title}</h3><p>{stage.description}</p></div></article>)}</div>
      </section>
      <section className="trip-detail-section trip-detail-two-col">
        <article className="trip-info-panel"><span className="home-eyebrow">{trip.mention_5}</span><h2>{trip.titreSection}</h2><ul>{highlights.map((item, index) => <li key={`${index}-${item}`}>{item}</li>)}</ul></article>
        <article className="trip-info-panel trip-info-panel-muted"><span className="home-eyebrow">{trip.mention_6}</span><h2>{trip.titreSection_2}</h2>{(trip.practical || '').split('\n\n').filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</article>
      </section>
      <section className="trip-detail-cta"><h2>{trip.titreSection_3}</h2><p>{trip.texte}</p><div><Link href={trip.lien_3} className="btn btn-primary">{trip.bouton_3}</Link></div></section>
    </main>
  );
}
