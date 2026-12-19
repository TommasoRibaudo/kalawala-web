import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Fare', value: 'About US$11–13 per person, paid in colones' },
    { label: 'Journey time', value: 'About 4 to 5 hours' },
    { label: 'Departures', value: '5 a day, 6 at weekends' },
    { label: 'Where to buy tickets', value: 'At the MEPE booth next to the stop' },
  ],
  es: [
    { label: 'Precio', value: 'Unos US$11–13 por persona, en colones' },
    { label: 'Duración del viaje', value: 'De 4 a 5 horas' },
    { label: 'Salidas', value: '5 al día, 6 los fines de semana' },
    { label: 'Dónde comprar boletos', value: 'En la caseta de MEPE junto a la parada' },
  ],
  de: [
    { label: 'Fahrpreis', value: 'Etwa US$11–13 pro Person, bezahlt in Colones' },
    { label: 'Fahrzeit', value: 'Etwa 4 bis 5 Stunden' },
    { label: 'Abfahrten', value: '5 am Tag, am Wochenende 6' },
    { label: 'Wo es Tickets gibt', value: 'Am MEPE-Schalter neben der Haltestelle' },
  ],
  fr: [
    { label: 'Prix du billet', value: 'Environ 11 à 13 US$ par personne, payé en colones' },
    { label: 'Durée du trajet', value: 'Environ 4 à 5 heures' },
    { label: 'Départs', value: '5 par jour, 6 le week-end' },
    { label: 'Où acheter les billets', value: 'Au guichet MEPE à côté de l’arrêt' },
  ],
  it: [
    { label: 'Prezzo', value: 'Circa US$11-13 a persona, da pagare in colones' },
    { label: 'Durata del viaggio', value: 'Circa 4-5 ore' },
    { label: 'Partenze', value: '5 al giorno, 6 nel weekend' },
    { label: 'Dove comprare i biglietti', value: 'Alla biglietteria MEPE accanto alla fermata' },
  ],
  pt: [
    { label: 'Preço', value: 'Cerca de US$11–13 por pessoa, pago em colones' },
    { label: 'Duração da viagem', value: 'Cerca de 4 a 5 horas' },
    { label: 'Saídas', value: '5 por dia, 6 nos fins de semana' },
    { label: 'Onde comprar a passagem', value: 'No guichê da MEPE ao lado do ponto' },
  ],
  he: [
    { label: 'מחיר', value: 'כ-US$11–13 לאדם, תשלום בקולונים' },
    { label: 'משך הנסיעה', value: 'כ-4 עד 5 שעות' },
    { label: 'יציאות', value: '5 ביום, 6 בסופי שבוע' },
    { label: 'איפה קונים כרטיסים', value: 'בקופה של MEPE ליד התחנה' },
  ],
  hi: [
    { label: 'किराया', value: 'प्रति व्यक्ति लगभग US$11–13, भुगतान कोलोन में' },
    { label: 'सफ़र का समय', value: 'लगभग 4 से 5 घंटे' },
    { label: 'बसें कब चलती हैं', value: 'रोज़ 5 बार, वीकेंड पर 6 बार' },
    { label: 'टिकट कहाँ लें', value: 'स्टॉप के पास वाले MEPE बूथ पर' },
  ],
  nl: [
    { label: 'Prijs', value: 'Ongeveer US$11–13 per persoon, te betalen in colones' },
    { label: 'Reistijd', value: 'Zo’n 4 tot 5 uur' },
    { label: 'Vertrekken', value: '5 per dag, 6 in het weekend' },
    { label: 'Waar je tickets koopt', value: 'Bij het MEPE-loket naast de halte' },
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
