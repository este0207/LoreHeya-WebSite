import { collections, isImageField } from '@/lib/admin/fields';
import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin/auth';
import { contentLabels, readContent, writeContent, type ContentStore } from '@/lib/admin/content';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  if (!await isAdminAuthenticated()) return NextResponse.json({ error: 'Accès non autorisé.' }, { status: 401 });
  return NextResponse.json({ content: await readContent(), labels: contentLabels });
}

export async function PUT(request: Request) {
  if (!await isAdminAuthenticated()) return NextResponse.json({ error: 'Accès non autorisé.' }, { status: 401 });
  let body: { content?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Données JSON invalides.' }, { status: 400 });
  }

  const content = body.content;
  if (!content || typeof content !== 'object' || Array.isArray(content)) {
    return NextResponse.json({ error: 'Contenu invalide.' }, { status: 400 });
  }
  const allowed = new Set(Object.keys(contentLabels));
  const entries = Object.entries(content as Record<string, unknown>);
  if (entries.some(([key, value]) => !allowed.has(key) || !Array.isArray(value))) {
    return NextResponse.json({ error: 'Une rubrique ou une liste est invalide.' }, { status: 400 });
  }
  if (entries.length !== allowed.size) {
    return NextResponse.json({ error: 'Rubriques manquantes. Rechargez la page.' }, { status: 400 });
  }
  const current = await readContent();
  const normalized: ContentStore = {};
  for (const [key, value] of entries) {
    if ((value as unknown[]).length > 250) return NextResponse.json({ error: 'Une rubrique contient trop d’éléments.' }, { status: 400 });
    const template = collections[key] || current[key][0];
    if (!collections[key] && (value as unknown[]).length !== 1) {
      return NextResponse.json({ error: `Une seule fiche est requise pour ${contentLabels[key]}.` }, { status: 400 });
    }
    const records: Record<string, string>[] = [];
    for (const item of value as unknown[]) {
      if (!item || typeof item !== 'object' || Array.isArray(item)) return NextResponse.json({ error: 'Un élément est invalide.' }, { status: 400 });
      const fields = Object.entries(item as Record<string, unknown>);
      if (fields.length !== Object.keys(template).length || fields.some(([field, fieldValue]) => !Object.hasOwn(template, field) || typeof fieldValue !== 'string' || fieldValue.length > 20000)) {
        return NextResponse.json({ error: 'Un champ est invalide ou trop long.' }, { status: 400 });
      }
      const record = item as Record<string, string>;
      for (const [field, text] of Object.entries(record)) {
        const invalid = (reason: string) => NextResponse.json({
          error: `${contentLabels[key]} · élément ${records.length + 1} · ${field} — ${reason}`,
        }, { status: 400 });
        if (isImageField(field) && (text || key === 'gallery' || key === 'voyages')) {
          if (!/^\/(?!\/)[^?#\\]+\.(?:png|jpe?g|webp|avif)$/i.test(text) || text.includes('..')) {
            return invalid('Importez une image locale.');
          }
        }
        if (/^lien|link$|href$/i.test(field) && (text || key === 'navigation' || field === 'detailHref')) {
          if (!/^(?:\/(?!\/)|#|https?:\/\/[^/]|mailto:|tel:)/i.test(text) || /[\s\\]/.test(text)) {
            return invalid('Lien invalide.');
          }
        }
        if (field === 'email' && !/^[^\s@?#&]+@[^\s@?#&]+\.[^\s@?#&]+$/.test(text)) {
          return invalid('Adresse e-mail invalide.');
        }
      }
      records.push(record);
    }
    normalized[key] = records;
  }
  await writeContent(normalized);
  return NextResponse.json({ ok: true, savedAt: new Date().toISOString() });
}
