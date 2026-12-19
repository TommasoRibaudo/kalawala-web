import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Distance', value: 'About 210 km' },
    { label: 'Bus (MEPE)', value: '~$11–13, ~5–6 hrs' },
    { label: 'Shared shuttle', value: '~$60–95, ~5 hrs' },
    { label: 'Private transfer', value: '$300 per vehicle, ~4.5 hrs' },
    { label: 'Fastest', value: 'Flight + transfer, ~2.5–3 hrs' },
  ],
  es: [
    { label: 'Distancia', value: 'Unos 210 km' },
    { label: 'Bus (MEPE)', value: '~$11–13, ~5–6 h' },
    { label: 'Shuttle compartido', value: '~$60–95, ~5 h' },
    { label: 'Transfer privado', value: '$300 por vehículo, ~4.5 h' },
    { label: 'Lo más rápido', value: 'Vuelo + transfer, ~2.5–3 h' },
  ],
  de: [
    { label: 'Entfernung', value: 'Etwa 210 km' },
    { label: 'Bus (MEPE)', value: '~$11–13, ~5–6 Std.' },
    { label: 'Sammelshuttle', value: '~$60–95, ~5 Std.' },
    { label: 'Privattransfer', value: '$300 pro Fahrzeug, ~4.5 Std.' },
    { label: 'Am schnellsten', value: 'Flug + Transfer, ~2.5–3 Std.' },
  ],
  fr: [
    { label: 'Distance', value: 'Environ 210 km' },
    { label: 'Bus (MEPE)', value: '~$11–13, ~5–6 h' },
    { label: 'Navette partagée', value: '~$60–95, ~5 h' },
    { label: 'Transfert privé', value: '$300 par véhicule, ~4.5 h' },
    { label: 'Le plus rapide', value: 'Vol + transfert, ~2.5–3 h' },
  ],
  it: [
    { label: 'Distanza', value: 'Circa 210 km' },
    { label: 'Bus (MEPE)', value: '~$11–13, ~5–6 h' },
    { label: 'Navetta condivisa', value: '~$60–95, ~5 h' },
    { label: 'Transfer privato', value: '$300 a veicolo, ~4.5 h' },
    { label: 'Più veloce', value: 'Volo + transfer, ~2.5–3 h' },
  ],
  pt: [
    { label: 'Distância', value: 'Cerca de 210 km' },
    { label: 'Ônibus (MEPE)', value: '~$11–13, ~5–6 h' },
    { label: 'Shuttle compartilhado', value: '~$60–95, ~5 h' },
    { label: 'Transfer privado', value: '$300 por veículo, ~4.5 h' },
    { label: 'Mais rápido', value: 'Voo + transfer, ~2.5–3 h' },
  ],
  he: [
    { label: 'מרחק', value: 'כ-210 ק"מ' },
    { label: 'אוטובוס (MEPE)', value: '~$11–13, ~5–6 שעות' },
    { label: 'שאטל משותף', value: '~$60–95, ~5 שעות' },
    { label: 'הסעה פרטית', value: '$300 לרכב, ~4.5 שעות' },
    { label: 'הכי מהיר', value: 'טיסה + הסעה, ~2.5–3 שעות' },
  ],
  hi: [
    { label: 'दूरी', value: 'लगभग 210 किमी' },
    { label: 'बस (MEPE)', value: '~$11–13, ~5–6 घंटे' },
    { label: 'साझा शटल', value: '~$60–95, ~5 घंटे' },
    { label: 'निजी ट्रांसफर', value: '$300 प्रति वाहन, ~4.5 घंटे' },
    { label: 'सबसे तेज़', value: 'फ्लाइट + ट्रांसफर, ~2.5–3 घंटे' },
  ],
  nl: [
    { label: 'Afstand', value: 'Zo’n 210 km' },
    { label: 'Bus (MEPE)', value: '~$11–13, ~5–6 u' },
    { label: 'Gedeelde shuttle', value: '~$60–95, ~5 u' },
    { label: 'Privétransfer', value: '$300 per voertuig, ~4.5 u' },
    { label: 'Snelst', value: 'Vlucht + transfer, ~2.5–3 u' },
  ],
};

export const photos: Record<string, BlogPhoto> = {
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
  limonAirport: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Costa-Rica-invertir%C3%A1-26-millones-de-d%C3%B3lares-para-habilitar-aeropuerto-en-el-Caribe.jpg',
    width: 960,
    height: 510,
    credit: 'Juan Céspedes, CC BY-SA 4.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Costa-Rica-invertir%C3%A1-26-millones-de-d%C3%B3lares-para-habilitar-aeropuerto-en-el-Caribe.jpg',
    alt: {
      en: 'A small plane outside the terminal at Limón International Airport (LIO)',
      es: 'Una avioneta frente a la terminal del Aeropuerto Internacional de Limón (LIO)',
      de: 'Ein kleines Flugzeug vor dem Terminal des Flughafens Limón (LIO)',
      fr: 'Un petit avion devant le terminal de l’aéroport international de Limón (LIO)',
      it: 'Un piccolo aereo davanti al terminal dell’aeroporto internazionale di Limón (LIO)',
      pt: 'Um avião pequeno em frente ao terminal do Aeroporto Internacional de Limón (LIO)',
      he: 'מטוס קטן מול הטרמינל בנמל התעופה הבינלאומי של לימון (LIO)',
      hi: 'लिमोन अंतरराष्ट्रीय हवाई अड्डे (LIO) के टर्मिनल के बाहर एक छोटा विमान',
      nl: 'Een klein vliegtuig voor de terminal van de internationale luchthaven van Limón (LIO)',
    },
  },
};
