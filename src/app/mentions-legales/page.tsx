import { readContent } from '@/lib/admin/content';
import Link from "next/link";
import NavBar2 from "../components/NavBar2";

export default async function MentionsLegalesPage() {
  const { mentions: [copy] } = await readContent();
  return (
    <main>
      <NavBar2></NavBar2>
      {/* Hero visuel */}
      <section className="section">
        <div className="container legal-hero">
          <h1>{copy.titrePrincipal}</h1>
          <p className="subtitle">{copy.texte}</p>
        </div>
      </section>

      {/* Cartes de contenus */}
      <section className="section">
        <div className="container legal-page">
          <div className="legal-grid">
            <article className="legal-card">
              <h2>{copy.titreSection}</h2>
              <p>
                <strong>{copy.intitule}</strong> {copy.texte_2}<br />
                <strong>{copy.intitule_2}</strong> {copy.texte_3}<br />
                <strong>{copy.intitule_3}</strong> {copy.texte_4} <Link href={copy.lien}>{copy.bouton}</Link>
              </p>
              <p><strong>{copy.intitule_4}</strong> {copy.texte_5}</p>
            </article>

            <article className="legal-card">
              <h2>{copy.titreSection_2}</h2>
              <p>
                {copy.texte_6}
              </p>
            </article>

            <article className="legal-card">
              <h2>{copy.titreSection_3}</h2>
              <p>
                {copy.texte_7}
              </p>
              <ul>
                <li><strong>{copy.intitule_5}</strong> {copy.texte_8}</li>
                <li><strong>{copy.intitule_6}</strong> {copy.texte_9}</li>
                <li><strong>{copy.intitule_7}</strong> {copy.texte_10}</li>
              </ul>
              <p>
                {copy.texte_11} <Link href={copy.lien_2}>{copy.bouton_2}</Link>.
              </p>
            </article>

            <article className="legal-card">
              <h2>{copy.titreSection_4}</h2>
              <p>
                {copy.texte_12}
              </p>
            </article>

            <article className="legal-card">
              <h2>{copy.titreSection_5}</h2>
              <p>
                {copy.texte_13}
              </p>
            </article>

            <article className="legal-card">
              <h2>{copy.titreSection_6}</h2>
              <p>
                {copy.texte_14}
              </p>
            </article>
          </div>

          <p className="legal-updated">{copy.texte_15}</p>
        </div>
      </section>
    </main>
  );
}
