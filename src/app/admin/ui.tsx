'use client';

import { collections, isImageField } from '@/lib/admin/fields';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Activity, ArrowDown, ArrowUp, ArrowUpRight, BarChart3, Check, ChevronDown, CircleHelp, Clock3, ExternalLink, FileText, Globe2, Image as ImageIcon, LayoutDashboard, LogOut, Menu, Plus, Save, Search, Settings2, Sparkles, X } from 'lucide-react';

type RecordItem = Record<string, string>;
type Content = Record<string, RecordItem[]>;
type ApiResult = { content?: Content; labels?: Record<string, string>; error?: string; savedAt?: string };

const fieldLabels: Record<string, string> = {
  title: 'Titre', name: 'Nom / destination', dates: 'Dates', duration: 'Durée', price: 'Tarif', group: 'Taille du groupe',
  image: 'Image', imageAlt: 'Texte alternatif de l’image', description: 'Description', highlights: 'Temps forts (un élément par ligne)',
  detailHref: 'Lien vers la page détaillée', buttonText: 'Texte du bouton', buttonLink: 'Lien du bouton', eyebrow: 'Petit titre',
  heroEyebrow: 'Petit titre du bandeau principal', heroTitle: 'Titre principal', heroSubtitle: 'Texte sous le titre',
  heroPrimary: 'Bouton principal', heroPrimaryLink: 'Lien du bouton principal', heroSecondary: 'Second bouton', heroSecondaryLink: 'Lien du second bouton',
  storyEyebrow: 'Petit titre de la présentation', storyTitle: 'Titre de la présentation', story: 'Texte de présentation (un paragraphe par ligne)',
  offeringsEyebrow: 'Petit titre des cartes', offeringsTitle: 'Titre des cartes', offeringsText: 'Texte des cartes',
  bookImage: 'Image du livre', bookTitle: 'Titre du livre', bookText: 'Texte du livre', bookLinkText: 'Texte du lien du livre', bookLink: 'Lien du livre',
  heroImage: 'Image du bandeau principal', bookImageAlt: 'Texte alternatif du livre', bookEyebrow: 'Petit titre du livre',
  email: 'E-mail public du lien de messagerie', localisation: 'Adresse sur Google Maps',
  itinerary: 'Étapes (une ligne par étape : titre|description)', practical: 'Informations pratiques (séparez les paragraphes par une ligne vide)',
  contactTitle: 'Titre du bloc contact', contactText: 'Texte du bloc contact', noticeTitle: 'Titre de l’annonce', noticeText: 'Texte de l’annonce',
  id: 'Identifiant interne', question: 'Question', answer: 'Réponse',
};

const navIcons: Record<string, typeof FileText> = { presentation: Globe2, accueil: LayoutDashboard, voyages: Sparkles, altai: Globe2, stages: Activity, retraites: ImageIcon, faq: CircleHelp };
const shortLabels: Record<string, string> = { presentation: 'Présentation', accueil: 'Cartes d’accueil', voyages: 'Voyages', altai: 'Altaï', stages: 'Stages', retraites: 'Retraites', faq: 'FAQ' };
const newRecord = (template: RecordItem) => Object.fromEntries(Object.keys(template).map((key) => [key, '']));

function ContentChart({ labels, content }: { labels: Record<string, string>; content: Content }) {
  const rows = Object.keys(labels).map((key) => ({ key, label: shortLabels[key] || labels[key], count: content[key]?.length ?? 0 }));
  const max = Math.max(1, ...rows.map((row) => row.count));
  const points = rows.map((row, index) => `${36 + index * (528 / Math.max(rows.length - 1, 1))},${176 - (row.count / max) * 126}`).join(' ');
  const area = `36,176 ${points} 564,176`;
  return <div className="dash-chart-wrap"><svg className="dash-chart" viewBox="0 0 600 220" role="img" aria-label="Nombre d’éléments par rubrique"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#527b66" stopOpacity=".22"/><stop offset="100%" stopColor="#527b66" stopOpacity="0"/></linearGradient></defs>{[50, 92, 134, 176].map((y) => <g key={y}><line x1="36" x2="564" y1={y} y2={y} stroke="#e9eee8" strokeDasharray="4 6"/><text x="8" y={y + 4} fill="#99a49b" fontSize="11">{Math.round(max * (176 - y) / 126)}</text></g>)}<polygon points={area} fill="url(#chartFill)"/><polyline points={points} fill="none" stroke="#527b66" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>{rows.map((row, index) => { const x = 36 + index * (528 / Math.max(rows.length - 1, 1)); const y = 176 - (row.count / max) * 126; return <g key={row.key}><title>{row.label} · {row.count}</title><circle cx={x} cy={y} r="5" fill="#fff" stroke="#527b66" strokeWidth="3"/><text x={x} y="204" fill="#737f76" textAnchor="middle" fontSize="10">{index + 1}</text></g>; })}</svg></div>;
}

function ContentMix({ content }: { content: Content }) {
  const records = Object.values(content).flat();
  const imageFields = records.reduce((sum, record) => sum + Object.entries(record).filter(([key, value]) => isImageField(key) && Boolean(value)).length, 0);
  const textFields = records.reduce((sum, record) => sum + Object.entries(record).filter(([key, value]) => !isImageField(key) && Boolean(value)).length, 0);
  const total = imageFields + textFields;
  const imageRatio = total ? Math.round(imageFields / total * 100) : 0;
  return <div className="dash-mix-chart"><div className="dash-donut" style={{ '--mix': `${imageRatio}%` } as React.CSSProperties}><span>{imageRatio}<small>%</small></span></div><div className="dash-mix-legend"><strong>Types de contenu</strong><span><i className="mix-text"/>Textes et liens <b>{textFields}</b></span><span><i className="mix-image"/>Images <b>{imageFields}</b></span></div></div>;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [loggedIn, setLoggedIn] = useState(false);
  const [content, setContent] = useState<Content>({});
  const [labels, setLabels] = useState<Record<string, string>>({});
  const [active, setActive] = useState('accueil');
  const [view, setView] = useState<'overview' | 'content'>('overview');
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [message, setMessage] = useState('');
  const [mobileNav, setMobileNav] = useState(false);

  async function loadContent() {
    setLoading(true);
    try {
      const response = await fetch('/api/admin/content', { cache: 'no-store' });
      const result = await response.json() as ApiResult;
      if (response.ok && result.content) { setContent(result.content); setLabels(result.labels || {}); setLoggedIn(true); }
      else if (response.status === 401) { setLoggedIn(false); router.replace('/admin/login'); }
      else setMessage(result.error || 'Impossible de charger les contenus.');
    } catch { setMessage('Le serveur ne répond pas. Réessayez.'); }
    setLoading(false);
  }

  useEffect(() => { void loadContent(); }, []);
  const allRecords = useMemo(() => Object.values(content).reduce((sum, records) => sum + records.length, 0), [content]);
  const imageCount = useMemo(() => Object.values(content).flat().reduce((sum, record) => sum + Object.entries(record).filter(([key, value]) => isImageField(key) && Boolean(value)).length, 0), [content]);
  const filledFields = useMemo(() => Object.values(content).flat().reduce((sum, record) => sum + Object.values(record).filter(Boolean).length, 0), [content]);
  const multiple = Boolean(collections[active]);
  const activeRecords = content[active] || [];
  const fields = useMemo(() => Object.keys(activeRecords[0] || collections[active] || { title: '' })
    .filter(key => active !== 'presentation' || !['eyebrow', 'title'].includes(key)), [active, activeRecords]);

  function updateRecord(index: number, key: string, value: string) {
    setContent((current) => ({ ...current, [active]: (current[active] || []).map((record, recordIndex) => recordIndex === index ? { ...record, [key]: value } : record) }));
    setDirty(true);
  }
  async function uploadImage(index: number, file?: File, field = 'image') {
    if (!file) return;
    setUploading(true);
    try {
      setMessage('Envoi de l’image…');
      const form = new FormData(); form.set('file', file);
      const response = await fetch('/api/admin/upload', { method: 'POST', body: form });
      const result = await response.json() as ApiResult & { path?: string };
      if (!response.ok || !result.path) { setMessage(result.error || 'Envoi de l’image impossible.'); return; }
      if (active === 'stages' && field === 'image' && activeRecords[index].buttonLink === activeRecords[index].image) {
        updateRecord(index, 'buttonLink', result.path);
      }
      updateRecord(index, field, result.path);
      setMessage('Image envoyée. Enregistrez pour publier le chemin.');
    } catch {
      setMessage('Envoi de l’image impossible.');
    } finally {
      setUploading(false);
    }
  }
  function addRecord() {
    const records = content[active] || []; const model = records[0] || collections[active] || { title: '' }; const record = newRecord(model);
    if (active === 'faq') record.id = `question-${Date.now()}`;
    setContent((current) => ({ ...current, [active]: [...(current[active] || []), record] })); setDirty(true);
  }
  function deleteRecord(index: number) {
    if (!window.confirm('Supprimer cet élément ? Cette action sera enregistrée quand vous cliquerez sur Enregistrer.')) return;
    setContent((current) => ({ ...current, [active]: (current[active] || []).filter((_, i) => i !== index) })); setDirty(true);
  }
  function moveRecord(index: number, direction: -1 | 1) {
    const records = [...(content[active] || [])]; const target = index + direction; if (target < 0 || target >= records.length) return;
    [records[index], records[target]] = [records[target], records[index]]; setContent((current) => ({ ...current, [active]: records })); setDirty(true);
  }
  async function save() {
    setSaving(true); setMessage('');
    try {
      const response = await fetch('/api/admin/content', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ content }) });
      const result = await response.json() as ApiResult; if (!response.ok) { setMessage('Enregistrement impossible. ' + (result.error || '')); setSaving(false); return; }
      setDirty(false); setMessage('Modifications enregistrées.');
    } catch { setMessage('Le serveur ne répond pas. Réessayez.'); }
    setSaving(false);
  }
  async function logout() { await fetch('/api/admin/logout', { method: 'POST' }); setLoggedIn(false); setContent({}); setMessage(''); }

  if (!loggedIn) return <main className="admin-shell admin-loading">{loading ? <p>Préparation de votre espace…</p> : <div className="dash-load-error"><span className="dash-empty-icon"><CircleHelp size={22}/></span><h1>Le tableau de bord ne se charge pas</h1><p>{message || 'Votre session a expiré. Connectez-vous de nouveau pour continuer.'}</p><div><button className="dash-primary-button" onClick={() => void loadContent()}>Réessayer</button><a href="/admin/login">Retour à la connexion</a></div></div>}</main>;

  return <main className="admin-shell">
    <aside className={`dash-sidebar ${mobileNav ? 'is-open' : ''}`}>
      <a href="/admin" className="dash-brand" aria-label="Lore Heya administration"><span className="dash-brand-mark">L</span><span>Lore Heya<small>ESPACE ADMIN</small></span></a>
      <div className="dash-side-caption">ESPACE DE TRAVAIL</div>
      <button className={`dash-nav-item ${view === 'overview' ? 'is-active' : ''}`} onClick={() => { setView('overview'); setMobileNav(false); }}><LayoutDashboard size={18}/>Vue d’ensemble</button>
      <div className="dash-side-caption dash-content-caption">CONTENUS DU SITE <span>{Object.keys(labels).length}</span></div>
      <div className="dash-nav-list">{Object.entries(labels).map(([key, label]) => { const Icon = navIcons[key] || FileText; return <button key={key} className={`dash-nav-item ${view === 'content' && active === key ? 'is-active' : ''}`} onClick={() => { setActive(key); setView('content'); setMobileNav(false); }}><Icon size={17}/><span>{shortLabels[key] || label}</span><span className="dash-nav-count">{content[key]?.length ?? 0}</span></button>; })}</div>
      <div className="dash-sidebar-bottom"><a href="/" target="_blank" rel="noreferrer" className="dash-sidebar-site"><Globe2 size={16}/>Voir le site<ExternalLink size={13}/></a><div className="dash-status"><span className="dash-status-dot"/><span>Site en ligne<small>Contenus synchronisés</small></span></div><button onClick={logout} className="dash-logout"><LogOut size={17}/>Se déconnecter</button></div>
    </aside>
    {mobileNav && <button className="dash-backdrop" aria-label="Fermer le menu" onClick={() => setMobileNav(false)}/>}
    <section className="dash-main">
      {view === 'overview' ? <div className="dash-page"><button className="dash-mobile-menu dash-page-menu" aria-label="Ouvrir le menu" onClick={() => setMobileNav(!mobileNav)}>{mobileNav ? <X size={20}/> : <Menu size={20}/>}</button>
        <div className="dash-welcome"><div><div className="dash-eyebrow"><Sparkles size={14}/> VOTRE ESPACE</div><h1>Bonjour, Lore <span>🌿</span></h1><p>Voici un aperçu de votre site et de ses contenus.</p></div><button className="dash-primary-button" onClick={() => { setActive('accueil'); setView('content'); }}><Plus size={17}/>Modifier le site</button></div>
        <div className="dash-stat-grid">
          <article className="dash-stat-card"><div className="dash-stat-head"><span>Rubriques actives</span><span className="dash-stat-icon sage"><LayoutDashboard size={18}/></span></div><strong>{Object.values(content).filter((items) => items.length > 0).length}<small> / {Object.keys(labels).length}</small></strong><div className="dash-stat-note"><span className="dash-note-dot green"/>Rubriques avec du contenu</div></article>
          <article className="dash-stat-card"><div className="dash-stat-head"><span>Éléments publiés</span><span className="dash-stat-icon blue"><FileText size={18}/></span></div><strong>{allRecords}</strong><div className="dash-stat-note"><span className="dash-note-dot blue-dot"/>Cartes, pages et questions</div></article>
          <article className="dash-stat-card"><div className="dash-stat-head"><span>Images configurées</span><span className="dash-stat-icon amber"><ImageIcon size={18}/></span></div><strong>{imageCount}</strong><div className="dash-stat-note"><span className="dash-note-dot amber-dot"/>Dans les contenus du site</div></article>
          <article className="dash-stat-card"><div className="dash-stat-head"><span>Champs renseignés</span><span className="dash-stat-icon violet"><Check size={18}/></span></div><strong>{filledFields}</strong><div className="dash-stat-note"><span className="dash-note-dot violet-dot"/>Textes et liens enregistrés</div></article>
        </div>
        <div className="dash-overview-grid"><article className="dash-panel dash-chart-panel"><div className="dash-panel-heading"><div><h2>Contenus par rubrique</h2><p>Répartition des éléments configurés sur le site</p></div><span className="dash-panel-icon"><BarChart3 size={17}/></span></div><ContentChart labels={labels} content={content}/><div className="dash-chart-legend"><span><i/>Éléments enregistrés</span><span>{allRecords} au total</span></div></article>
          <article className="dash-panel dash-activity-panel"><div className="dash-panel-heading"><div><h2>Types de contenu</h2><p>Textes et médias configurés</p></div><span className="dash-panel-icon"><Activity size={17}/></span></div><ContentMix content={content}/><div className="dash-panel-heading dash-quick-heading"><div><h2>Accès rapide</h2><p>Ouvrir une rubrique à modifier</p></div><button className="dash-icon-button" aria-label="Rechercher"><Search size={17}/></button></div><div className="dash-quick-list">{Object.entries(labels).slice(0, 5).map(([key, label]) => { const Icon = navIcons[key] || FileText; return <button key={key} onClick={() => { setActive(key); setView('content'); }}><span className="dash-quick-icon"><Icon size={17}/></span><span className="dash-quick-label">{shortLabels[key] || label}<small>{content[key]?.length ?? 0} élément{content[key]?.length === 1 ? '' : 's'}</small></span><ArrowUpRight size={16} className="dash-quick-arrow"/></button>; })}</div><button className="dash-text-link" onClick={() => setView('content')}>Voir toutes les rubriques<ArrowUpRight size={15}/></button></article></div>
        <article className="dash-panel dash-status-panel"><span className="dash-status-large"><Check size={19}/></span><div><h2>Tout est prêt</h2><p>Votre espace d’administration est connecté. Les modifications enregistrées sont publiées sur le site.</p></div><span className="dash-updated"><Clock3 size={15}/>Contenus chargés à l’instant</span></article>
        <footer className="dash-footer">Lore Heya · Administration <span>Les chiffres reflètent les contenus enregistrés, sans données de fréquentation.</span></footer>
      </div> : <div className="dash-page dash-content-page"><button className="dash-mobile-menu dash-page-menu" aria-label="Ouvrir le menu" onClick={() => setMobileNav(!mobileNav)}>{mobileNav ? <X size={20}/> : <Menu size={20}/>}</button>
        <div className="dash-welcome dash-content-welcome"><div><div className="dash-eyebrow"><Settings2 size={14}/> ÉDITION DU SITE</div><h1>{labels[active] || active}</h1><p>Gérez les textes, les images et les liens affichés sur votre site.</p></div>{multiple && <button className="dash-primary-button" onClick={addRecord}><Plus size={17}/>Ajouter un élément</button>}</div>
        <nav className="dash-tabs" aria-label="Rubriques à modifier">{Object.entries(labels).map(([key, label]) => <button key={key} className={active === key ? 'is-active' : ''} onClick={() => setActive(key)}>{shortLabels[key] || label}<span>{content[key]?.length ?? 0}</span></button>)}</nav>
        <div className="dash-editor-heading"><div><h2>{shortLabels[active] || labels[active]}</h2><p>{activeRecords.length} élément{activeRecords.length === 1 ? '' : 's'} · Vos changements sont publiés après enregistrement.</p></div><span className={`dash-save-state ${dirty ? 'is-dirty' : ''}`}><span/>{dirty ? 'Modifications non enregistrées' : 'Tout est à jour'}</span></div>
        {loading ? <div className="dash-empty">Chargement des contenus…</div> : activeRecords.length === 0 ? <div className="dash-empty"><span className="dash-empty-icon"><FileText size={22}/></span><h3>Cette rubrique est encore vide</h3><p>Ajoutez un premier élément pour commencer à la remplir.</p><button className="dash-primary-button" onClick={addRecord}><Plus size={17}/>Créer le premier élément</button></div> : <fieldset disabled={uploading || saving} className="dash-record-list" style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}>{activeRecords.map((record, index) => <article className="dash-record" key={`${active}-${index}`}><div className="dash-record-top"><div className="dash-record-title"><span className="dash-record-index">{String(index + 1).padStart(2, '0')}</span><strong>{record.title || record.name || record.question || record.imageAlt || record.titrePrincipal || (!multiple && labels[active]) || `Élément ${index + 1}`}</strong></div>{multiple && <div className="dash-record-actions"><button aria-label="Monter" title="Monter" disabled={index === 0} onClick={() => moveRecord(index, -1)}><ArrowUp size={15}/></button><button aria-label="Descendre" title="Descendre" disabled={index === activeRecords.length - 1} onClick={() => moveRecord(index, 1)}><ArrowDown size={15}/></button><button className="dash-delete" onClick={() => deleteRecord(index)}>Supprimer</button><ChevronDown size={16} className="dash-record-chevron"/></div>}</div><div className="dash-fields">{fields.map((key) => { const value = record[key] || ''; const multiline = value.includes('\n') || value.length > 110 || /liste|description|text|answer|highlight|intro|body|story|practical|itinerary/i.test(key); const label = key.startsWith('liste') ? 'Liste (un élément par ligne)' : (active === 'navigation' && key === 'buttonLink' ? 'Destination' : fieldLabels[key]) || key.replace(/([A-Z])/g, ' $1').replace(/_/g, ' ').replace(/^./, c => c.toUpperCase()); if (isImageField(key)) return <div className="dash-field dash-field-wide" key={key}><label htmlFor={`${active}-${index}-${key}`}>{label}<span className="dash-field-help">PNG, JPG ou WebP</span></label><div className="dash-image-field"><input id={`${active}-${index}-${key}`} value={value} onChange={(event) => updateRecord(index, key, event.target.value)} placeholder="/images/mon-image.jpg"/><label className="dash-upload-button"><ImageIcon size={15}/>Importer<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={(event) => void uploadImage(index, event.target.files?.[0], key)}/></label></div>{value.startsWith('/') && <img className="dash-image-preview" src={value} alt="Aperçu de l’image"/>}</div>; return <label className={`dash-field ${multiline ? 'dash-field-wide' : ''}`} key={key}><span>{label}</span>{multiline ? <textarea rows={Math.max(3, Math.min(9, value.split('\n').length + 1))} value={value} onChange={(event) => updateRecord(index, key, event.target.value)}/> : <input value={value} onChange={(event) => updateRecord(index, key, event.target.value)}/>}</label>; })}</div></article>)}</fieldset>}
        <footer className="dash-savebar">{message && <span className={message.includes('impossible') || message.includes('répond') ? 'is-error' : 'is-success'}>{message}</span>}<button className="dash-primary-button" onClick={save} disabled={saving || uploading || !dirty}><Save size={16}/>{saving ? 'Enregistrement…' : dirty ? 'Enregistrer les modifications' : 'Tout est enregistré'}</button></footer>
      </div>}
    </section>
  </main>;
}
