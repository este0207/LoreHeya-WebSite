import Image from 'next/image';
import Link from 'next/link';
import NavBar2 from '../components/NavBar2';
import { readContent } from '@/lib/admin/content';


export const dynamic = 'force-dynamic';

export default async function VoyageMongoliePage() {
  const content = await readContent();
  const copy = content.mongolie[0];
  const trips = content.voyages || [];
  return (
    <main className="voyage-2027-page">
      <NavBar2 />

      <section className="voyage-2027-hero">
        <span className="home-eyebrow">{copy.mention}</span>
        <h1>{copy.titrePrincipal}</h1>
        <p>{copy.texte}</p>
        <a href={copy.lien} className="btn btn-primary">{copy.bouton}</a>
      </section>

      <section className="voyage-2027-section" id="voyages-2027">
        <div className="voyage-2027-intro">
          <span className="home-eyebrow">{copy.mention_2}</span>
          <h2>{copy.titreSection}</h2>
          <p>{copy.texte_2}</p>
        </div>

        <div className="voyage-2027-grid">
          {trips.map((trip) => (
            <article className="voyage-trip-card" key={trip.name}>
              <div className="voyage-trip-image">
                <Image src={trip.image} alt={trip.imageAlt || trip.name} fill sizes="(max-width: 800px) 100vw, 50vw" />
                <span className="voyage-trip-tag">{trip.name}</span>
              </div>
              <div className="voyage-trip-content">
                <div className="voyage-trip-date">
                  <span>{trip.dates}</span><span>{trip.duration}</span>
                </div>
                <h3>{trip.title}</h3>
                {trip.description && <p>{trip.description}</p>}
                <h4>{copy.rubrique}</h4>
                <ul className="list">
                  {trip.highlights.split('\n').filter(Boolean).map((highlight, index) => <li key={`${index}-${highlight}`}>{highlight}</li>)}
                </ul>
                <Link className="btn btn-primary voyage-program-link" href={trip.detailHref}>
                  {copy.bouton_2} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container cta-banner">
          <div className="cta-banner-content">
            <h3>{copy.sousTitre}</h3>
            <p>{copy.texte_3}</p>
          </div>
          <Link href={copy.lien_2} className="btn btn-primary">{copy.bouton_3}</Link>
        </div>
      </section>
    </main>
  );
}
