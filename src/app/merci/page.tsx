import { readContent } from '@/lib/admin/content';
import NavBar2 from '../components/NavBar2';

export default async function MerciPage() {
  const { merci: [copy] } = await readContent();
  return (
    <main>
      <NavBar2 />
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 style={{ margin: 0 }}>{copy.titrePrincipal}</h1>
          <p style={{ margin: '8px 0 0' }}>
            {copy.texte}
          </p>
          <div style={{ marginTop: 16 }}>
            <a href={copy.lien} className="btn btn-primary">{copy.bouton}</a>
          </div>
        </div>
      </section>
    </main>
  );
}
