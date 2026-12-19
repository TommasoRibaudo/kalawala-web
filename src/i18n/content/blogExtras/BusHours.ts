import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Bus to San José', value: '4 to 5 hours' },
    { label: 'Bus to Limón', value: 'About 1 hour, with a bus roughly every hour' },
    { label: 'Where to catch it', value: 'The stop by the basketball court in the centre' },
    { label: 'How to pay', value: 'Cash, in colones' },
  ],
  es: [
    { label: 'Bus a San José', value: 'De 4 a 5 horas' },
    { label: 'Bus a Limón', value: 'Cerca de 1 hora; sale uno más o menos cada hora' },
    { label: 'Dónde tomarlo', value: 'En la parada junto a la cancha de baloncesto, en el centro' },
    { label: 'Cómo pagar', value: 'En efectivo, en colones' },
  ],
  de: [
    { label: 'Bus nach San José', value: '4 bis 5 Stunden' },
    { label: 'Bus nach Limón', value: 'Etwa 1 Stunde, ungefähr jede Stunde ein Bus' },
    { label: 'Wo der Bus abfährt', value: 'An der Haltestelle beim Basketballplatz im Zentrum' },
    { label: 'Bezahlung', value: 'Bar, in Colones' },
  ],
  fr: [
    { label: 'Bus pour San José', value: '4 à 5 heures' },
    { label: 'Bus pour Limón', value: 'Environ 1 heure, avec un bus à peu près toutes les heures' },
    { label: 'Où le prendre', value: 'À l’arrêt près du terrain de basket, dans le centre' },
    { label: 'Comment payer', value: 'En espèces, en colones' },
  ],
  it: [
    { label: 'Autobus per San José', value: 'Da 4 a 5 ore' },
    { label: 'Autobus per Limón', value: 'Circa 1 ora, con un autobus più o meno ogni ora' },
    { label: 'Dove prenderlo', value: 'Alla fermata vicino al campo da basket, in centro' },
    { label: 'Come pagare', value: 'In contanti, in colones' },
  ],
  pt: [
    { label: 'Autocarro para San José', value: '4 a 5 horas' },
    { label: 'Autocarro para Limón', value: 'Cerca de 1 hora, com um autocarro mais ou menos de hora a hora' },
    { label: 'Onde apanhar', value: 'Na paragem junto ao campo de basquetebol, no centro' },
    { label: 'Como pagar', value: 'Em dinheiro, em colones' },
  ],
  he: [
    { label: 'אוטובוס לסן חוזה', value: '4 עד 5 שעות' },
    { label: 'אוטובוס ללימון', value: 'כשעה, עם אוטובוס בערך כל שעה' },
    { label: 'איפה עולים', value: 'בתחנה ליד מגרש הכדורסל במרכז' },
    { label: 'איך משלמים', value: 'במזומן, בקולונים' },
  ],
  hi: [
    { label: 'सान होज़े की बस', value: '4 से 5 घंटे' },
    { label: 'लिमोन की बस', value: 'लगभग 1 घंटा, लगभग हर घंटे एक बस' },
    { label: 'बस कहाँ से पकड़ें', value: 'केंद्र में बास्केटबॉल कोर्ट के पास वाले स्टॉप से' },
    { label: 'भुगतान कैसे करें', value: 'नकद, कोलोन में' },
  ],
  nl: [
    { label: 'Bus naar San José', value: '4 tot 5 uur' },
    { label: 'Bus naar Limón', value: 'Ongeveer 1 uur, met ongeveer elk uur een bus' },
    { label: 'Waar je instapt', value: 'Bij de halte naast het basketbalveld in het centrum' },
    { label: 'Betalen', value: 'Contant, in colones' },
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
