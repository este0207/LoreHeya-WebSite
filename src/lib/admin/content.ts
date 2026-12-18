import { cache } from 'react';
import { readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

export type ContentRecord = Record<string, string>;
export type ContentStore = Record<string, ContentRecord[]>;
export const contentPath = path.join(process.cwd(), 'src/data/site-content.json');

export const readContent = cache(async (): Promise<ContentStore> => {
  const raw = await readFile(contentPath, 'utf8');
  return JSON.parse(raw) as ContentStore;
});

export async function writeContent(content: ContentStore) {
  const temporaryPath = `${contentPath}.${randomUUID()}.tmp`;
  await writeFile(temporaryPath, `${JSON.stringify(content, null, 2)}\n`, 'utf8');
  await rename(temporaryPath, contentPath);
}

export const contentLabels: Record<string, string> = {
  site: 'Identité et référencement',
  navigation: 'Menu et liens du pied de page',
  footer: 'Pied de page',
  presentation: 'Accueil — présentation',
  accueil: 'Accueil — cartes',
  formations: 'Formations',
  soins: 'Guidances',
  mongolie: 'Mongolie',
  voyages: 'Voyages',
  altai: 'Détail — Altaï',
  gallery: 'Photothèque Altaï',
  stages: 'Stages',
  retraites: 'Retraites',
  faq: 'Questions fréquentes',
  avis: 'FAQ et avis — textes',
  contact: 'Contact',
  merci: 'Remerciements',
  mentions: 'Mentions légales',
};
