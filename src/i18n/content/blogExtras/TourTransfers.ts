import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Shuttle', value: '$65 + IVA per person' },
    { label: 'Goes to', value: 'San José, Arenal, Tortuguero' },
    { label: 'Pick-up', value: 'About 5:20-6:30 a.m.' },
    { label: 'Private', value: 'Per vehicle, door to door' },
    { label: 'To San José', value: '$300 private, up to 4 people' },
  ],
  es: [
    { label: 'Shuttle', value: '$65 + IVA por persona' },
    { label: 'Destinos', value: 'San José, Arenal, Tortuguero' },
    { label: 'Recogida', value: '5:20-6:30 a. m. aprox.' },
    { label: 'Privado', value: 'Por vehículo, puerta a puerta' },
    { label: 'A San José', value: '$300 privado, hasta 4 personas' },
  ],
};

/** Keyed by the index of the section the photo sits above. */
export const photos: Record<number, BlogPhoto> = {
  1: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Arenal_Volcano_seen_from_La_Fortuna%2C_Costa_Rica.jpg/960px-Arenal_Volcano_seen_from_La_Fortuna%2C_Costa_Rica.jpg',
    width: 960,
    height: 638,
    credit: 'Central Intelligence Agency, Public domain, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Arenal_Volcano_seen_from_La_Fortuna,_Costa_Rica.jpg',
    alt: {
      en: 'The Arenal volcano behind the church and park in the centre of La Fortuna',
      es: 'El volcán Arenal detrás de la iglesia y el parque en el centro de La Fortuna',
    },
  },
};
