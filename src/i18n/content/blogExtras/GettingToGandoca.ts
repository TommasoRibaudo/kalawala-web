import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Distance', value: '14 km south of Puerto Viejo' },
    { label: 'Cheapest', value: 'Local bus from the town centre' },
    { label: 'Scooter or 4x4', value: 'From $30' },
    { label: 'Parking', value: 'Outside the reserve, small fee' },
  ],
  es: [
    { label: 'Distancia', value: '14 km al sur de Puerto Viejo' },
    { label: 'Lo más barato', value: 'Bus local desde el centro' },
    { label: 'Scooter o 4x4', value: 'Desde $30' },
    { label: 'Parqueo', value: 'Fuera de la reserva, pequeña tarifa' },
  ],
  de: [
    { label: 'Entfernung', value: '14 km südlich von Puerto Viejo' },
    { label: 'Am günstigsten', value: 'Linienbus ab dem Zentrum' },
    { label: 'Roller oder 4x4', value: 'Ab 30 $' },
    { label: 'Parken', value: 'Außerhalb des Schutzgebiets, kleine Gebühr' },
  ],
  fr: [
    { label: 'Distance', value: '14 km au sud de Puerto Viejo' },
    { label: 'Le moins cher', value: 'Bus local depuis le centre' },
    { label: 'Scooter ou 4x4', value: 'À partir de 30 $' },
    { label: 'Stationnement', value: 'Hors de la réserve, petit tarif' },
  ],
  it: [
    { label: 'Distanza', value: '14 km a sud di Puerto Viejo' },
    { label: 'Più economico', value: 'Bus locale dal centro' },
    { label: 'Scooter o 4x4', value: 'Da 30 dollari' },
    { label: 'Parcheggio', value: 'Fuori dalla riserva, piccola tariffa' },
  ],
  pt: [
    { label: 'Distância', value: '14 km a sul de Puerto Viejo' },
    { label: 'Mais barato', value: 'Autocarro local a partir do centro' },
    { label: 'Scooter ou 4x4', value: 'A partir de 30 USD' },
    { label: 'Estacionamento', value: 'Fora da reserva, pequena taxa' },
  ],
  he: [
    { label: 'מרחק', value: '14 ק"מ דרומית לפוארטו ויחו' },
    { label: 'הכי זול', value: 'אוטובוס מקומי ממרכז העיירה' },
    { label: 'קטנוע או 4x4', value: 'החל מ-30 דולר' },
    { label: 'חניה', value: 'מחוץ לשמורה, בתשלום קטן' },
  ],
  hi: [
    { label: 'दूरी', value: 'प्वेर्तो वियेहो से 14 किमी दक्षिण' },
    { label: 'सबसे सस्ता', value: 'केंद्र से लोकल बस' },
    { label: 'स्कूटर या 4x4', value: '$30 से' },
    { label: 'पार्किंग', value: 'रिज़र्व के बाहर, छोटी फ़ीस' },
  ],
  nl: [
    { label: 'Afstand', value: '14 km ten zuiden van Puerto Viejo' },
    { label: 'Goedkoopst', value: 'Lokale bus vanuit het centrum' },
    { label: 'Scooter of 4x4', value: 'Vanaf 30 dollar' },
    { label: 'Parkeren', value: 'Buiten het reservaat, kleine vergoeding' },
  ],
};

export const photos: Record<string, BlogPhoto> = {
  coast: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Manzanillo_%288448685521%29.jpg/960px-Manzanillo_%288448685521%29.jpg',
    width: 960,
    height: 720,
    credit: 'Bernal Saborio from Costa Rica, CC BY-SA 2.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Manzanillo_(8448685521).jpg',
    alt: {
      en: 'Manzanillo beach and its coral reef from the air',
      es: 'La playa de Manzanillo y su arrecife de coral desde el aire',
      de: 'Der Strand von Manzanillo und sein Korallenriff aus der Luft',
      fr: 'La plage de Manzanillo et son récif corallien vus du ciel',
      it: 'La spiaggia di Manzanillo e la sua barriera corallina dall’alto',
      pt: 'A praia de Manzanillo e o seu recife de coral vistos do ar',
      he: 'חוף מנסניו ושונית האלמוגים שלו ממבט אווירי',
      hi: 'ऊपर से दिखता मानसानियो का समुद्र तट और उसकी मूंगा चट्टान',
      nl: 'Het strand van Manzanillo en het koraalrif vanuit de lucht',
    },
  },
  beach: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Manzanillo_strand.jpg/960px-Manzanillo_strand.jpg',
    width: 960,
    height: 720,
    credit: 'Haakon S. Krohn, CC BY-SA 3.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Manzanillo_strand.jpg',
    alt: {
      en: 'Palm trees leaning over the beach in Manzanillo',
      es: 'Palmeras inclinadas sobre la playa de Manzanillo',
      de: 'Palmen neigen sich über den Strand von Manzanillo',
      fr: 'Palmiers penchés sur la plage de Manzanillo',
      it: 'Palme inclinate sulla spiaggia di Manzanillo',
      pt: 'Coqueiros inclinados sobre a praia de Manzanillo',
      he: 'עצי דקל נוטים מעל החוף במנסניו',
      hi: 'मानसानियो के समुद्र तट पर झुके ताड़ के पेड़',
      nl: 'Palmbomen die over het strand van Manzanillo hangen',
    },
  },
};
