import { readContent } from '@/lib/admin/content';
import Link from "next/link";
import { FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default async function Footer() {
  const { footer: [copy], navigation } = await readContent();
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="footer-top">
        <div className="footer-col brand">
          <h3 className="footer-title">{copy.sousTitre}</h3>
          <p className="footer-tagline">{copy.texte}</p>
        </div>
        <nav aria-label="Pied de page" className="footer-col">
          <h4 className="footer-heading-1">{copy.rubrique}</h4>
          <ul className="footer-links">
            {navigation.map(({ title, buttonLink }, index) => <li key={index}><Link href={buttonLink}>{title}</Link></li>)}
          </ul>
        </nav>
        <div className="footer-col">
          <h4 className="footer-heading">{copy.rubrique_2}</h4>
          <ul className="footer-contact">
            <li><FaEnvelope aria-hidden="true" /> <Link href={copy.lien}>{copy.bouton}</Link></li>
            <li><FaEnvelope aria-hidden="true" /> <Link href={copy.lien_2}>{copy.bouton_2}</Link></li>
            <li><FaMapMarkerAlt aria-hidden="true" /> {copy.texte_2}</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {year} {copy.texte_3}</p>
        <p className="footer-legal"><Link href={copy.lien_3}>{copy.bouton_3}</Link></p>
      </div>
    </footer>
  );
}
