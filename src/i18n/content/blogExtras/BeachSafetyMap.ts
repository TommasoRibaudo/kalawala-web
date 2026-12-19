import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Map cost', value: 'Free, works offline once saved' },
    { label: 'Calmest swim', value: 'Punta Uva, away from the east channel' },
    { label: 'Lifeguards', value: 'Playa Cocles, 9:00 to 17:00' },
    { label: 'Stay out', value: 'Salsa Brava reef; Chiquita at low tide' },
    { label: 'Emergency', value: 'Call 911' },
  ],
  es: [
    { label: 'El mapa', value: 'Gratis, abre sin señal si lo guardas' },
    { label: 'Agua tranquila', value: 'Punta Uva, lejos del canal del este' },
    { label: 'Guardavidas', value: 'Playa Cocles, de 9:00 a 17:00' },
    { label: 'No entres', value: 'Salsa Brava; Chiquita con marea baja' },
    { label: 'Emergencias', value: 'Llama al 911' },
  ],
};

export const photos: Record<string, BlogPhoto> = {
  playaNegra: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Playa_Negra%2C_Puerto_Viejo.jpg/960px-Playa_Negra%2C_Puerto_Viejo.jpg',
    width: 960,
    height: 720,
    credit: 'Jsfouche, CC BY-SA 3.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Playa_Negra,_Puerto_Viejo.jpg',
    alt: {
      en: 'Black sand and a calm sea at Playa Negra, Puerto Viejo',
      es: 'Arena negra y mar tranquilo en Playa Negra, Puerto Viejo',
    },
  },
};
