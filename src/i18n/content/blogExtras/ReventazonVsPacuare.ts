import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Price', value: '$99 + IVA on either river' },
    { label: 'Pacuare', value: 'Class III-IV, ages 12 and up' },
    { label: 'Reventazón', value: 'Class II-III, for families' },
    { label: 'Pick-up', value: '5:20-6:30 a.m. on the coast' },
  ],
  es: [
    { label: 'Precio', value: '$99 + IVA en cualquiera de los dos' },
    { label: 'Pacuare', value: 'Clase III-IV, desde 12 años' },
    { label: 'Reventazón', value: 'Clase II-III, para familias' },
    { label: 'Recogida', value: '5:20-6:30 a. m. en la costa' },
  ],
};

/** Keyed by the index of the section the photo sits above. */
export const photos: Record<number, BlogPhoto> = {
  1: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Pacuareriverrafting.jpg/960px-Pacuareriverrafting.jpg',
    width: 960,
    height: 640,
    credit: 'Autentico Adventures Costa Rica, CC BY-SA 3.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Pacuareriverrafting.jpg',
    alt: {
      en: 'A raft with helmeted paddlers punching through a whitewater rapid on the Pacuare River',
      es: 'Una balsa con remeros con casco atravesando un rápido de aguas bravas en el río Pacuare',
    },
  },
};
