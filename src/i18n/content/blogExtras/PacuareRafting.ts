import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Price', value: '$99 per person + 13% IVA' },
    { label: 'Duration', value: 'The whole day' },
    { label: 'Rapids', value: 'Class III-IV' },
    { label: 'Minimum age', value: '12' },
    { label: 'Pick-up', value: '5:20-6:30 a.m. on the coast' },
  ],
  es: [
    { label: 'Precio', value: '$99 por persona + 13 % de IVA' },
    { label: 'Duración', value: 'El día entero' },
    { label: 'Rápidos', value: 'Clase III-IV' },
    { label: 'Edad mínima', value: '12 años' },
    { label: 'Recogida', value: '5:20-6:30 a. m. en la costa' },
  ],
};

/** Keyed by the index of the section the photo sits above. */
export const photos: Record<number, BlogPhoto> = {
  2: {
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
