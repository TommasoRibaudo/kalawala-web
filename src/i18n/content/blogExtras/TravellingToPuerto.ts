import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Direct bus', value: 'MEPE, about 5 hours' },
    { label: 'Where it leaves from', value: 'Avenida 9 and Calle 12, San José' },
    { label: 'Tickets', value: 'Can\'t be booked in advance' },
    { label: 'Going via Limón', value: 'The last bus from Limón to Puerto Viejo is at 8 p.m.' },
  ],
  es: [
    { label: 'Bus directo', value: 'MEPE, unas 5 horas' },
    { label: 'De dónde sale', value: 'Avenida 9 y calle 12, San José' },
    { label: 'Boletos', value: 'No se pueden reservar con anticipación' },
    { label: 'Pasando por Limón', value: 'El último bus de Limón a Puerto Viejo sale a las 8 p. m.' },
  ],
  de: [
    { label: 'Direktbus', value: 'MEPE, etwa 5 Stunden' },
    { label: 'Wo er abfährt', value: 'Avenida 9 und Calle 12, San José' },
    { label: 'Tickets', value: 'Lassen sich nicht im Voraus reservieren' },
    { label: 'Über Limón', value: 'Der letzte Bus von Limón nach Puerto Viejo fährt um 20 Uhr' },
  ],
  fr: [
    { label: 'Bus direct', value: 'MEPE, environ 5 heures' },
    { label: 'Lieu de départ', value: 'À l’angle de l’avenue 9 et de la rue 12, à San José' },
    { label: 'Billets', value: 'Impossible de les réserver à l’avance' },
    { label: 'En passant par Limón', value: 'Le dernier bus de Limón pour Puerto Viejo part à 20h' },
  ],
  it: [
    { label: 'Autobus diretto', value: 'MEPE, circa 5 ore' },
    { label: 'Da dove parte', value: 'Avenida 9 e Calle 12, San José' },
    { label: 'Biglietti', value: 'Non si possono prenotare in anticipo' },
    { label: 'Passando per Limón', value: 'L’ultimo autobus da Limón a Puerto Viejo parte alle 20:00' },
  ],
  pt: [
    { label: 'Autocarro direto', value: 'MEPE, cerca de 5 horas' },
    { label: 'De onde parte', value: 'Avenida 9 com a Calle 12, San José' },
    { label: 'Bilhetes', value: 'Não é possível reservá-los com antecedência' },
    { label: 'Passando por Limón', value: 'O último autocarro de Limón para Puerto Viejo sai às 20h' },
  ],
  he: [
    { label: 'אוטובוס ישיר', value: 'MEPE, כחמש שעות' },
    { label: 'מאיפה הוא יוצא', value: 'שדרה 9 פינת רחוב 12, סן חוזה' },
    { label: 'כרטיסים', value: 'אי אפשר להזמין מראש' },
    { label: 'דרך לימון', value: 'האוטובוס האחרון מלימון לפוארטו ויחו יוצא ב-20:00' },
  ],
  hi: [
    { label: 'सीधी बस', value: 'MEPE, लगभग 5 घंटे' },
    { label: 'बस कहाँ से निकलती है', value: 'एवेनिडा 9 और कैले 12, सान होज़े' },
    { label: 'टिकट', value: 'पहले से बुक नहीं किए जा सकते' },
    { label: 'लिमोन होकर', value: 'लिमोन से प्वेर्तो वियेहो की आखिरी बस रात 8 बजे निकलती है' },
  ],
  nl: [
    { label: 'Rechtstreekse bus', value: 'MEPE, ongeveer 5 uur' },
    { label: 'Waar hij vertrekt', value: 'Hoek Avenida 9 en Calle 12, San José' },
    { label: 'Kaartjes', value: 'Niet vooraf te boeken' },
    { label: 'Via Limón', value: 'De laatste bus van Limón naar Puerto Viejo vertrekt om 20.00 uur' },
  ],
};

export const photos: Record<string, BlogPhoto> = {
  limonMarket: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Puerto_Limon_Market.JPG/960px-Puerto_Limon_Market.JPG',
    width: 960,
    height: 720,
    credit: 'Robert Schediwy, CC BY-SA 4.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Puerto_Limon_Market.JPG',
    alt: {
      en: 'Fruit and vegetable stalls in the central market of Limón',
      es: 'Puestos de frutas y verduras en el mercado central de Limón',
      de: 'Obst- und Gemüsestände in der Markthalle von Limón',
      fr: 'Étals de fruits et légumes au marché central de Limón',
      it: 'Banchi di frutta e verdura nel mercato centrale di Limón',
      pt: 'Bancas de frutas e legumes no mercado central de Limón',
      he: 'דוכני פירות וירקות בשוק המרכזי של לימון',
      hi: 'लिमोन के सेंट्रल मार्केट में फल और सब्ज़ियों की दुकानें',
      nl: 'Groente- en fruitkraampjes in de centrale markt van Limón',
    },
  },
};
