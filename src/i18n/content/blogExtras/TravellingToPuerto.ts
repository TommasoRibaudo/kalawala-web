import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Direct bus', value: 'MEPE, about 5 hours' },
    { label: 'Leaves from', value: 'Avenida 9 & Calle 12, San José' },
    { label: 'Tickets', value: 'No advance booking' },
    { label: 'Via Limón', value: 'Last bus to Puerto Viejo 8pm' },
  ],
  es: [
    { label: 'Bus directo', value: 'MEPE, unas 5 horas' },
    { label: 'Sale de', value: 'Avenida 9 y calle 12, San José' },
    { label: 'Boletos', value: 'No se reservan con anticipación' },
    { label: 'Vía Limón', value: 'Último bus a Puerto Viejo 8 p. m.' },
  ],
  de: [
    { label: 'Direktbus', value: 'MEPE, etwa 5 Stunden' },
    { label: 'Abfahrt', value: 'Avenida 9 / Calle 12, San José' },
    { label: 'Tickets', value: 'Keine Reservierung im Voraus' },
    { label: 'Über Limón', value: 'Letzter Bus nach Puerto Viejo 20 Uhr' },
  ],
  fr: [
    { label: 'Bus direct', value: 'MEPE, environ 5 heures' },
    { label: 'Départ', value: 'Avenue 9 et rue 12, San José' },
    { label: 'Billets', value: 'Pas de réservation à l’avance' },
    { label: 'Via Limón', value: 'Dernier bus pour Puerto Viejo à 20h' },
  ],
  it: [
    { label: 'Bus diretto', value: 'MEPE, circa 5 ore' },
    { label: 'Partenza', value: 'Avenida 9 e Calle 12, San José' },
    { label: 'Biglietti', value: 'Niente prenotazione in anticipo' },
    { label: 'Via Limón', value: 'Ultimo bus per Puerto Viejo alle 20:00' },
  ],
  pt: [
    { label: 'Autocarro direto', value: 'MEPE, cerca de 5 horas' },
    { label: 'Parte de', value: 'Avenida 9 com Calle 12, San José' },
    { label: 'Bilhetes', value: 'Sem reserva antecipada' },
    { label: 'Via Limón', value: 'Último para Puerto Viejo às 20h' },
  ],
  he: [
    { label: 'אוטובוס ישיר', value: 'MEPE, כחמש שעות' },
    { label: 'יוצא מ', value: 'שדרה 9 פינת רחוב 12, סן חוזה' },
    { label: 'כרטיסים', value: 'אין הזמנה מראש' },
    { label: 'דרך לימון', value: 'אחרון לפוארטו ויחו ב-20:00' },
  ],
  hi: [
    { label: 'सीधी बस', value: 'MEPE, लगभग 5 घंटे' },
    { label: 'कहाँ से', value: 'एवेनिडा 9 और कैले 12, सान होज़े' },
    { label: 'टिकट', value: 'पहले से बुकिंग नहीं' },
    { label: 'लिमोन होकर', value: 'प्वेर्तो वियेहो की आखिरी बस रात 8 बजे' },
  ],
  nl: [
    { label: 'Directe bus', value: 'MEPE, ongeveer 5 uur' },
    { label: 'Vertrekt van', value: 'Avenida 9 en Calle 12, San José' },
    { label: 'Kaartjes', value: 'Niet vooraf te boeken' },
    { label: 'Via Limón', value: 'Laatste bus naar Puerto Viejo 20.00 uur' },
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
