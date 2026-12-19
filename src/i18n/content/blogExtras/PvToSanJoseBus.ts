import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Fare', value: 'About US$11–13, paid in colones' },
    { label: 'Journey time', value: 'About 4 to 5 hours' },
    { label: 'Departures', value: '5 a day, 6 at weekends' },
    { label: 'Tickets', value: 'MEPE booth next to the stop' },
  ],
  es: [
    { label: 'Precio', value: 'Unos US$11–13, en colones' },
    { label: 'Duración', value: 'Unas 4 a 5 horas' },
    { label: 'Salidas', value: '5 al día, 6 los fines de semana' },
    { label: 'Boletos', value: 'Caseta de MEPE junto a la parada' },
  ],
  de: [
    { label: 'Preis', value: 'Etwa US$11–13, in Colones' },
    { label: 'Fahrzeit', value: 'Etwa 4 bis 5 Stunden' },
    { label: 'Abfahrten', value: '5 pro Tag, am Wochenende 6' },
    { label: 'Tickets', value: 'MEPE-Schalter an der Haltestelle' },
  ],
  fr: [
    { label: 'Prix', value: 'Environ 11–13 US$, en colones' },
    { label: 'Durée', value: 'Environ 4 à 5 heures' },
    { label: 'Départs', value: '5 par jour, 6 le week-end' },
    { label: 'Billets', value: 'Guichet MEPE à côté de l’arrêt' },
  ],
  it: [
    { label: 'Prezzo', value: 'Circa US$11-13, in colones' },
    { label: 'Durata', value: 'Circa 4-5 ore' },
    { label: 'Partenze', value: '5 al giorno, 6 nel weekend' },
    { label: 'Biglietti', value: 'Biglietteria MEPE accanto alla fermata' },
  ],
  pt: [
    { label: 'Preço', value: 'Cerca de US$11–13, em colones' },
    { label: 'Duração', value: 'Cerca de 4 a 5 horas' },
    { label: 'Saídas', value: '5 por dia, 6 nos fins de semana' },
    { label: 'Passagens', value: 'Guichê da MEPE ao lado do ponto' },
  ],
  he: [
    { label: 'מחיר', value: 'כ-US$11–13, בקולונים' },
    { label: 'משך הנסיעה', value: 'כ-4 עד 5 שעות' },
    { label: 'יציאות', value: '5 ביום, 6 בסופי שבוע' },
    { label: 'כרטיסים', value: 'בקופה של MEPE ליד התחנה' },
  ],
  hi: [
    { label: 'किराया', value: 'लगभग US$11–13, कोलोन में' },
    { label: 'सफ़र का समय', value: 'लगभग 4 से 5 घंटे' },
    { label: 'रवानगी', value: 'रोज़ 5, वीकेंड पर 6' },
    { label: 'टिकट', value: 'स्टॉप के पास MEPE बूथ पर' },
  ],
  nl: [
    { label: 'Prijs', value: 'Ongeveer US$11–13, in colones' },
    { label: 'Reistijd', value: 'Zo’n 4 tot 5 uur' },
    { label: 'Vertrek', value: '5 per dag, 6 in het weekend' },
    { label: 'Tickets', value: 'MEPE-loket naast de halte' },
  ],
};

export const photos: Record<string, BlogPhoto> = {
  sjo: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Juan_Santamaria_Airport_SJO_12_2009_4900.jpg/960px-Juan_Santamaria_Airport_SJO_12_2009_4900.jpg',
    width: 960,
    height: 640,
    credit: 'Mariordo Mario Roberto Duran Ortiz/Mario Duran Valerio, CC BY-SA 3.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Juan_Santamaria_Airport_SJO_12_2009_4900.jpg',
    alt: {
      en: 'Terminal building and control tower at Juan Santamaría International Airport (SJO)',
      es: 'Terminal y torre de control del Aeropuerto Internacional Juan Santamaría (SJO)',
      de: 'Terminal und Kontrollturm des Flughafens Juan Santamaría (SJO)',
      fr: 'Terminal et tour de contrôle de l’aéroport international Juan Santamaría (SJO)',
      it: 'Terminal e torre di controllo dell’aeroporto internazionale Juan Santamaría (SJO)',
      pt: 'Terminal e torre de controle do Aeroporto Internacional Juan Santamaría (SJO)',
      he: 'הטרמינל ומגדל הפיקוח בנמל התעופה הבינלאומי חואן סנטמריה (SJO)',
      hi: 'हुआन सांतामारिया अंतरराष्ट्रीय हवाई अड्डे (SJO) का टर्मिनल और कंट्रोल टावर',
      nl: 'Terminal en verkeerstoren van de internationale luchthaven Juan Santamaría (SJO)',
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
