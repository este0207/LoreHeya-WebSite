export const collections: Record<string, Record<string, string>> = {
  navigation: { title: '', buttonLink: '' },
  accueil: { title: '', description: '', buttonText: '', buttonLink: '', image: '' },
  voyages: { name: '', title: '', dates: '', duration: '', image: '', description: '', detailHref: '', highlights: '', imageAlt: '' },
  gallery: { image: '', imageAlt: '' },
  faq: { id: '', question: '', answer: '' },
};

export function isImageField(key: string) {
  return /image(_\d+)?$/i.test(key);
}
