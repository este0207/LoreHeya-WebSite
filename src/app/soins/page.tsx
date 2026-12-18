import { readContent } from '@/lib/admin/content';
import Card from "../components/Card";
import Link from "next/link";
import NavBar2 from "../components/NavBar2";

export default async function SoinsPage() {
  const { soins: [copy] } = await readContent();
  return (
    <main>
      <NavBar2 />
      {/* Hero */}
      <section className="soins-hero">
        <h1>{copy.titrePrincipal}</h1>
        <p>
          {copy.texte}
        </p>
        <div className="soins-hero-actions">
          <a href={copy.lien} className="btn btn-primary">{copy.bouton}</a>
          <Link href={copy.lien_2} className="btn btn-ghost">{copy.bouton_2}</Link>
        </div>
        <div className="badges">
          <span className="pill">{copy.mention}</span>
          <span className="pill">{copy.mention_2}</span>
        </div>
      </section>

      {/* Types de soins */}
      <section className="section">
        <div className="container">
          <div className="CardContainer">
            <Card
              title={copy.titre}
              description={copy.description}
              buttonText={copy.bouton_3}
              buttonLink={copy.lien_3}
              isDark={true}
              backgroundImage={copy.image}
            />
          </div>
        </div>
      </section>

      {/* Déroulement d’une séance */}
      <section className="section">
        <div className="container flow">
          <h2>{copy.titreSection}</h2>
          <ol className="steps">
            <li>
              <strong>{copy.intitule}</strong> {copy.texte_2}
            </li>
            <li>
              <strong>{copy.intitule_2}</strong> {copy.texte_3}
            </li>
            <li>
              <strong>{copy.intitule_3}</strong> {copy.texte_4}
            </li>
            <li>
              <strong>{copy.intitule_4}</strong> {copy.texte_5}
            </li>
          </ol>
        </div>
      </section>

      {/* Tarifs & durée */}
      <section className="section">
        <div className="container">
          <h2>{copy.titreSection_2}</h2>
          <div className="price-grid">
            <div className="price-card">
              <h3>{copy.sousTitre}</h3>
              <p className="price">{copy.texte_6}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recommandations & contre-indications */}
      <section className="section">
        <div className="container grid-2">
          <div>
            <h2>{copy.titreSection_3}</h2>
            <ul className="list">{copy.liste.split('\n').filter(Boolean).map((line, i) => <li key={i}>{line}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* FAQ simple */}
      <section className="section">
        <div className="container">
          <h2>{copy.titreSection_4}</h2>
          <div className="faq">
            <details>
              <summary>{copy.question}</summary>
              <p>{copy.texte_7}</p>
            </details>
            <details>
              <summary>{copy.question_2}</summary>
              <p>{copy.texte_8}</p>
            </details>
            <details>
              <summary>{copy.question_3}</summary>
              <p>{copy.texte_9}</p>
            </details>
          </div>
        </div>
      </section>

      {/* Bandeau prise de rendez-vous */}
      <section className="section">
        <div className="container cta-banner">
          <div className="cta-banner-content">
            <h3>{copy.sousTitre_2}</h3>
            <p>{copy.texte_10}</p>
          </div>
          <a href={copy.lien_4} className="btn btn-primary">{copy.bouton_4}</a>
        </div>
      </section>
    </main>
  );
}
