import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'To San José', value: '4 to 5 hours' },
    { label: 'To Limón', value: 'About 1 hour, buses hourly' },
    { label: 'Bus stop', value: 'By the basketball court' },
    { label: 'Fares', value: 'Cash, in colones' },
  ],
  es: [
    { label: 'A San José', value: 'De 4 a 5 horas' },
    { label: 'A Limón', value: '1 hora, bus cada hora aprox.' },
    { label: 'Parada', value: 'Junto a la cancha de baloncesto' },
    { label: 'Pasaje', value: 'En efectivo, en colones' },
  ],
  de: [
    { label: 'Nach San José', value: '4 bis 5 Stunden' },
    { label: 'Nach Limón', value: 'Etwa 1 Std., etwa stündlich' },
    { label: 'Haltestelle', value: 'Beim Basketballplatz' },
    { label: 'Fahrpreis', value: 'Bar, in Colones' },
  ],
  fr: [
    { label: 'Vers San José', value: '4 à 5 heures' },
    { label: 'Vers Limón', value: 'Env. 1 h, bus toutes les heures' },
    { label: 'Arrêt', value: 'Près du terrain de basket' },
    { label: 'Billets', value: 'En espèces, en colones' },
  ],
  it: [
    { label: 'Per San José', value: 'Da 4 a 5 ore' },
    { label: 'Per Limón', value: 'Circa 1 ora, bus ogni ora' },
    { label: 'Fermata', value: 'Vicino al campo da basket' },
    { label: 'Biglietto', value: 'In contanti, in colones' },
  ],
  pt: [
    { label: 'Para San José', value: '4 a 5 horas' },
    { label: 'Para Limón', value: 'Cerca de 1 hora, de hora a hora' },
    { label: 'Paragem', value: 'Junto ao campo de basquetebol' },
    { label: 'Bilhete', value: 'Em dinheiro, em colones' },
  ],
  he: [
    { label: 'לסן חוזה', value: '4 עד 5 שעות' },
    { label: 'ללימון', value: 'כשעה, אוטובוס בערך כל שעה' },
    { label: 'תחנה', value: 'ליד מגרש הכדורסל' },
    { label: 'תשלום', value: 'מזומן, בקולונים' },
  ],
  hi: [
    { label: 'सान होज़े तक', value: '4 से 5 घंटे' },
    { label: 'लिमोन तक', value: 'लगभग 1 घंटा, लगभग हर घंटे बस' },
    { label: 'बस स्टॉप', value: 'बास्केटबॉल कोर्ट के पास' },
    { label: 'किराया', value: 'नकद, कोलोन में' },
  ],
  nl: [
    { label: 'Naar San José', value: '4 tot 5 uur' },
    { label: 'Naar Limón', value: 'Ca. 1 uur, ongeveer elk uur' },
    { label: 'Halte', value: 'Bij het basketbalveld' },
    { label: 'Ritprijs', value: 'Contant, in colones' },
  ],
};

export const photos: Record<string, BlogPhoto> = {
  limon: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/CR-puerto-limon-stadt.jpg/960px-CR-puerto-limon-stadt.jpg',
    width: 960,
    height: 636,
    credit: 'Balou46, CC BY-SA 4.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:CR-puerto-limon-stadt.jpg',
    alt: {
      en: 'The city of Puerto Limón seen from the port',
      es: 'La ciudad de Puerto Limón vista desde el puerto',
      de: 'Die Stadt Puerto Limón vom Hafen aus gesehen',
      fr: 'La ville de Puerto Limón vue depuis le port',
      it: 'La città di Puerto Limón vista dal porto',
      pt: 'A cidade de Puerto Limón vista do porto',
      he: 'העיר פוארטו לימון במבט מהנמל',
      hi: 'बंदरगाह से दिखता प्वेर्तो लिमोन शहर',
      nl: 'De stad Puerto Limón gezien vanaf de haven',
    },
  },
  sixaola: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/R%C3%ADo_Sixaola.jpg/960px-R%C3%ADo_Sixaola.jpg',
    width: 960,
    height: 640,
    credit: 'dave massie, CC BY 2.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:R%C3%ADo_Sixaola.jpg',
    alt: {
      en: 'The Sixaola River, the border between Costa Rica and Panama',
      es: 'El río Sixaola, frontera entre Costa Rica y Panamá',
      de: 'Der Fluss Sixaola, die Grenze zwischen Costa Rica und Panama',
      fr: 'Le fleuve Sixaola, frontière entre le Costa Rica et le Panama',
      it: 'Il fiume Sixaola, confine tra Costa Rica e Panama',
      pt: 'O rio Sixaola, fronteira entre a Costa Rica e o Panamá',
      he: 'נהר סיקסאולה, הגבול בין קוסטה ריקה לפנמה',
      hi: 'सिक्सोला नदी, कोस्टा रिका और पनामा के बीच की सीमा',
      nl: 'De rivier de Sixaola, de grens tussen Costa Rica en Panama',
    },
  },
  route32: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Costa_Rica_-_Parc_national_Braulio_Carrillo_02.jpg/960px-Costa_Rica_-_Parc_national_Braulio_Carrillo_02.jpg',
    width: 960,
    height: 707,
    credit: 'Wayne77, CC BY-SA 4.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Costa_Rica_-_Parc_national_Braulio_Carrillo_02.jpg',
    alt: {
      en: 'The Río Sucio meeting the Río Hondura beside Route 32 in Braulio Carrillo National Park',
      es: 'El río Sucio se une al río Hondura junto a la Ruta 32, en el Parque Nacional Braulio Carrillo',
      de: 'Der Río Sucio trifft an der Route 32 im Nationalpark Braulio Carrillo auf den Río Hondura',
      fr: 'Le Río Sucio rejoint le Río Hondura au bord de la route 32, dans le parc national Braulio Carrillo',
      it: 'Il Río Sucio incontra il Río Hondura accanto alla Ruta 32, nel Parco Nazionale Braulio Carrillo',
      pt: 'O rio Sucio encontra o rio Hondura junto à Ruta 32, no Parque Nacional Braulio Carrillo',
      he: 'נהר סוסיו פוגש את נהר הונדורה ליד כביש 32 בפארק הלאומי בראוליו קרייו',
      hi: 'ब्राउलियो कारिय्यो नेशनल पार्क में Route 32 के पास रियो सूसियो और रियो ओंडुरा का संगम',
      nl: 'De Río Sucio komt samen met de Río Hondura langs Route 32 in nationaal park Braulio Carrillo',
    },
  },
};
