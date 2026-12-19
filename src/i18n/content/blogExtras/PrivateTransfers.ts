import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'From San José', value: 'US$300 per car, up to four people' },
    { label: 'Drive time', value: 'About 4.5 hours' },
    { label: 'From Limón (LIO)', value: 'About US$100, about 1 hour' },
    { label: 'Booking', value: 'Price and booking on WhatsApp' },
  ],
  es: [
    { label: 'Desde San José', value: 'US$300 por vehículo, hasta cuatro' },
    { label: 'Duración', value: 'Unas 4,5 horas' },
    { label: 'Desde Limón (LIO)', value: 'Unos US$100, una hora' },
    { label: 'Reserva', value: 'Precio y reserva por WhatsApp' },
  ],
  de: [
    { label: 'Ab San José', value: 'US$300 pro Fahrzeug, bis zu vier' },
    { label: 'Fahrzeit', value: 'Etwa 4,5 Stunden' },
    { label: 'Ab Limón (LIO)', value: 'Etwa US$100, etwa 1 Stunde' },
    { label: 'Buchung', value: 'Preis und Buchung per WhatsApp' },
  ],
  fr: [
    { label: 'Depuis San José', value: 'US$300 par véhicule, 4 pers. max' },
    { label: 'Trajet', value: 'Environ 4 h 30' },
    { label: 'Depuis Limón (LIO)', value: 'Environ US$100, environ 1 heure' },
    { label: 'Réservation', value: 'Prix et réservation sur WhatsApp' },
  ],
  it: [
    { label: 'Da San José', value: 'US$300 a veicolo, fino a quattro' },
    { label: 'Durata', value: 'Circa 4,5 ore' },
    { label: 'Da Limón (LIO)', value: 'Circa US$100, circa 1 ora' },
    { label: 'Prenotazione', value: 'Prezzo e prenotazione su WhatsApp' },
  ],
  pt: [
    { label: 'De San José', value: 'US$300 por veículo, até quatro' },
    { label: 'Duração', value: 'Cerca de 4,5 horas' },
    { label: 'De Limón (LIO)', value: 'Cerca de US$100, cerca de 1 hora' },
    { label: 'Reserva', value: 'Preço e reserva pelo WhatsApp' },
  ],
  he: [
    { label: 'מ-San José', value: 'US$300 לרכב, עד ארבעה אנשים' },
    { label: 'משך הנסיעה', value: 'כ-4.5 שעות' },
    { label: 'מ-Limón (LIO)', value: 'כ-US$100, כשעה' },
    { label: 'הזמנה', value: 'מחיר והזמנה בוואטסאפ' },
  ],
  hi: [
    { label: 'San José से', value: 'प्रति वाहन US$300, चार लोगों तक' },
    { label: 'सफ़र का समय', value: 'लगभग 4.5 घंटे' },
    { label: 'Limón (LIO) से', value: 'लगभग US$100, लगभग 1 घंटा' },
    { label: 'बुकिंग', value: 'WhatsApp पर कीमत और बुकिंग' },
  ],
  nl: [
    { label: 'Vanaf San José', value: 'US$300 per voertuig, tot vier' },
    { label: 'Reistijd', value: 'Ongeveer 4,5 uur' },
    { label: 'Vanaf Limón (LIO)', value: 'Ongeveer US$100, ongeveer 1 uur' },
    { label: 'Boeken', value: 'Prijs en boeking via WhatsApp' },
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
