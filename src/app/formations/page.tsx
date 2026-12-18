import { readContent } from '@/lib/admin/content';
import Link from 'next/link';
import NavBar2 from '../components/NavBar2';
import Card from '../components/Card';

export default async function FormationsPage() {
  const { formations: [copy] } = await readContent();
  return (
    <main>
      <NavBar2 />

      {/* Hero */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 style={{ margin: 0 }}>{copy.titrePrincipal}</h1>
          <p style={{ margin: '8px 0 0' }}>
            {copy.texte}
          </p>
          <div className="soins-hero-actions" style={{ justifyContent: 'center', marginTop: 12 }}>
            <a href={copy.lien} className="btn btn-primary">{copy.bouton}</a>
            <Link href={copy.lien_2} className="btn btn-ghost">{copy.bouton_2}</Link>
          </div>
          <div className="badges" style={{ marginTop: 10 }}>
            <span className="pill">{copy.mention}</span>
            <span className="pill">{copy.mention_2}</span>
            <span className="pill">{copy.mention_3}</span>
          </div>
        </div>
      </section>

      {/* 3 façons de suivre l'enseignement */}
      <section className="section">
        <div className="container flow">
          <h2>{copy.titreSection}</h2>
          <ul className="list">
            <li>{copy.texte_2}</li>
            <li>
              {copy.texte_3} <a href={copy.lien_3}>{copy.bouton_3}</a>.
            </li>
            <li>{copy.texte_4}</li>
          </ul>
          <p>
            {copy.texte_5}
          </p>
          <p>
            {copy.texte_6}
          </p>
        </div>
      </section>

      {/* Les 3 formes de chamanisme (cartes visuelles) */}
      <section className="section">
        <div className="container">
          <div className="CardContainer">
            <Card
              title={copy.titre}
              description={copy.description}
              buttonText={copy.bouton_4}
              buttonLink={copy.lien_4}
              isDark
              backgroundImage={copy.image}
            />
            <Card
              title={copy.titre_2}
              description={copy.description_2}
              buttonText={copy.bouton_5}
              buttonLink={copy.lien_5}
              isDark={false}
              backgroundImage={copy.image_2}
            />
            <Card
              title={copy.titre_3}
              description={copy.description_3}
              buttonText={copy.bouton_6}
              buttonLink={copy.lien_6}
              isDark
              backgroundImage={copy.image_3}
            />
          </div>
        </div>
      </section>

      {/* Modalités */}
      <section className="section">
        <div className="container grid-2">
          <div className="flow">
            <h2>{copy.titreSection_2}</h2>
            <ul className="list">{copy.liste.split('\n').filter(Boolean).map((line, i) => <li key={i}>{line}</li>)}</ul>
          </div>
          <div className="flow">
            <h2>{copy.titreSection_3}</h2>
            <ul className="list">{copy.liste_2.split('\n').filter(Boolean).map((line, i) => <li key={i}>{line}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* Programmes détaillés */}
      <section className="section" id="programme">
        <div className="container flow">
          <h2 id="programme-blanc">{copy.titreSection_4}</h2>
          <p><em>{copy.texte_7}</em></p>

          <h3>{copy.sousTitre}</h3>
          <ul className="list">{copy.liste_3.split('\n').filter(Boolean).map((line, i) => <li key={i}>{line}</li>)}</ul>

          <h3>{copy.sousTitre_2}</h3>
          <ul className="list">{copy.liste_4.split('\n').filter(Boolean).map((line, i) => <li key={i}>{line}</li>)}</ul>

          <h3>{copy.sousTitre_3}</h3>
          <ul className="list">{copy.liste_5.split('\n').filter(Boolean).map((line, i) => <li key={i}>{line}</li>)}</ul>

          <h3>{copy.sousTitre_4}</h3>
          <ul className="list">{copy.liste_6.split('\n').filter(Boolean).map((line, i) => <li key={i}>{line}</li>)}</ul>

          <h3>{copy.sousTitre_5}</h3>
          <ul className="list">{copy.liste_7.split('\n').filter(Boolean).map((line, i) => <li key={i}>{line}</li>)}</ul>

          <h3>{copy.sousTitre_6}</h3>
          <ul className="list">{copy.liste_8.split('\n').filter(Boolean).map((line, i) => <li key={i}>{line}</li>)}</ul>

          <h3>{copy.sousTitre_7}</h3>
          <ul className="list">{copy.liste_9.split('\n').filter(Boolean).map((line, i) => <li key={i}>{line}</li>)}</ul>

          <h3>{copy.sousTitre_8}</h3>
          <ul className="list">{copy.liste_10.split('\n').filter(Boolean).map((line, i) => <li key={i}>{line}</li>)}</ul>

          <h3>{copy.sousTitre_9}</h3>
          <ul className="list">{copy.liste_11.split('\n').filter(Boolean).map((line, i) => <li key={i}>{line}</li>)}</ul>
          <p><strong>{copy.intitule}</strong></p>
          <p><strong>{copy.intitule_2}</strong></p>


          <hr />

          <h2 id="programme-vert">{copy.titreSection_5}</h2>
          <p>{copy.texte_8}</p>
          <h3>{copy.sousTitre_10}</h3>
          <ul className="list">{copy.liste_12.split('\n').filter(Boolean).map((line, i) => <li key={i}>{line}</li>)}</ul>
          <h3>{copy.sousTitre_11}</h3>
          <ul className="list">{copy.liste_13.split('\n').filter(Boolean).map((line, i) => <li key={i}>{line}</li>)}</ul>
          <h3>{copy.sousTitre_12}</h3>
          <ul className="list">{copy.liste_14.split('\n').filter(Boolean).map((line, i) => <li key={i}>{line}</li>)}</ul>
          <h3>{copy.sousTitre_13}</h3>
          <ul className="list">{copy.liste_15.split('\n').filter(Boolean).map((line, i) => <li key={i}>{line}</li>)}</ul>
          <p><strong>{copy.intitule_3}</strong></p>

          <hr />

          <h2 id="programme-avance">{copy.titreSection_6}</h2>
          <p>{copy.texte_9}</p>
          <h3>{copy.sousTitre_14}</h3>
          <ul className="list">{copy.liste_16.split('\n').filter(Boolean).map((line, i) => <li key={i}>{line}</li>)}</ul>
          <h3>{copy.sousTitre_15}</h3>
          <ul className="list">{copy.liste_17.split('\n').filter(Boolean).map((line, i) => <li key={i}>{line}</li>)}</ul>
          <h3>{copy.sousTitre_16}</h3>
          <ul className="list">{copy.liste_18.split('\n').filter(Boolean).map((line, i) => <li key={i}>{line}</li>)}</ul>
          <h3>{copy.sousTitre_17}</h3>
          <ul className="list">{copy.liste_19.split('\n').filter(Boolean).map((line, i) => <li key={i}>{line}</li>)}</ul>
          <h3>{copy.sousTitre_18}</h3>
          <ul className="list">{copy.liste_20.split('\n').filter(Boolean).map((line, i) => <li key={i}>{line}</li>)}</ul>
          <p><strong>{copy.intitule_4}</strong></p>

          <div className="CardContainer">
            <Card
              title={copy.titre_4}
              description={copy.description_4}
              isDark={false}
              isCentered
            />
          </div>

          <p>
            {copy.texte_10}
          </p>
        </div>
      </section>

      {/* Calendrier (exemple) */}
      <section className="section">
        <div className="container">
          <h2>{copy.titreSection_7}</h2>
          <div className="faq" style={{ marginTop: 8 }}>
            <details>
              <summary>{copy.question}</summary>
              <p>{copy.texte_11}</p>
            </details>
          </div>
        </div>
      </section>


      {/* Questions fréquentes */}
      <section className="section">
        <div className="container">
          <h2>{copy.titreSection_8}</h2>
          <div className="faq">
            <details>
              <summary>{copy.question_2}</summary>
              <p>{copy.texte_12}</p>
            </details>
            <details>
              <summary>{copy.question_3}</summary>
              <p>{copy.texte_13}</p>
            </details>
            <details>
              <summary>{copy.question_4}</summary>
              <p>{copy.texte_14}</p>
            </details>
          </div>
        </div>
      </section>

      {/* Bandeau CTA */}
      <section className="section">
        <div className="container cta-banner">
          <div className="cta-banner-content">
            <h3>{copy.sousTitre_19}</h3>
            <p>{copy.texte_15}</p>
          </div>
          <a href={copy.lien_7} className="btn btn-primary">{copy.bouton_7}</a>
        </div>
      </section>
    </main>
  );
}
