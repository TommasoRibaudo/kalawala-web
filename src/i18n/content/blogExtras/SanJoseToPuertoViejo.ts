import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Distance', value: 'About 210 km' },
    { label: 'Public bus (MEPE)', value: 'About $11–13 per person, 5 to 6 hours' },
    { label: 'Shared shuttle', value: 'About $60–95 per person, around 5 hours' },
    { label: 'Private transfer', value: '$300 for the whole car, about 4.5 hours' },
    { label: 'Fastest', value: 'Fly, then a car from the airport: 2.5 to 3 hours' },
  ],
  es: [
    { label: 'Distancia', value: 'Unos 210 km' },
    { label: 'Bus público (MEPE)', value: 'Unos $11–13 por persona, de 5 a 6 horas' },
    { label: 'Shuttle compartido', value: 'Unos $60–95 por persona, cerca de 5 horas' },
    { label: 'Transfer privado', value: '$300 por el carro completo, unas 4,5 horas' },
    { label: 'Lo más rápido', value: 'Volar y luego carro desde el aeropuerto: de 2,5 a 3 horas' },
  ],
  de: [
    { label: 'Entfernung', value: 'Etwa 210 km' },
    { label: 'Öffentlicher Bus (MEPE)', value: 'Etwa $11–13 pro Person, 5 bis 6 Stunden' },
    { label: 'Sammelshuttle', value: 'Etwa $60–95 pro Person, rund 5 Stunden' },
    { label: 'Privattransfer', value: '$300 für das ganze Auto, etwa 4,5 Stunden' },
    { label: 'Am schnellsten', value: 'Fliegen, dann mit dem Auto ab dem Flughafen: 2,5 bis 3 Stunden' },
  ],
  fr: [
    { label: 'Distance', value: 'Environ 210 km' },
    { label: 'Bus public (MEPE)', value: 'Environ $11–13 par personne, 5 à 6 heures' },
    { label: 'Navette partagée', value: 'Environ $60–95 par personne, autour de 5 heures' },
    { label: 'Transfert privé', value: '$300 pour toute la voiture, environ 4 h 30' },
    { label: 'Le plus rapide', value: 'L’avion, puis une voiture depuis l’aéroport : 2 h 30 à 3 heures' },
  ],
  it: [
    { label: 'Distanza', value: 'Circa 210 km' },
    { label: 'Bus pubblico (MEPE)', value: 'Circa $11-13 a persona, da 5 a 6 ore' },
    { label: 'Navetta condivisa', value: 'Circa $60-95 a persona, intorno alle 5 ore' },
    { label: 'Transfer privato', value: '$300 per tutta l’auto, circa 4 ore e mezza' },
    { label: 'Il più veloce', value: 'Volo e poi auto dall’aeroporto: da 2 ore e mezza a 3 ore' },
  ],
  pt: [
    { label: 'Distância', value: 'Cerca de 210 km' },
    { label: 'Ônibus público (MEPE)', value: 'Cerca de $11–13 por pessoa, de 5 a 6 horas' },
    { label: 'Shuttle compartilhado', value: 'Cerca de $60–95 por pessoa, umas 5 horas' },
    { label: 'Transfer privado', value: '$300 pelo carro todo, cerca de 4,5 horas' },
    { label: 'O mais rápido', value: 'Voar e depois pegar um carro no aeroporto: de 2,5 a 3 horas' },
  ],
  he: [
    { label: 'מרחק', value: 'כ-210 ק"מ' },
    { label: 'אוטובוס ציבורי (MEPE)', value: 'בערך $11–13 לאדם, 5 עד 6 שעות' },
    { label: 'שאטל משותף', value: 'בערך $60–95 לאדם, כ-5 שעות' },
    { label: 'הסעה פרטית', value: '$300 לכל הרכב, כ-4.5 שעות' },
    { label: 'הדרך המהירה ביותר', value: 'טיסה ואז רכב משדה התעופה: שעתיים וחצי עד 3 שעות' },
  ],
  hi: [
    { label: 'दूरी', value: 'लगभग 210 किमी' },
    { label: 'सार्वजनिक बस (MEPE)', value: 'प्रति व्यक्ति लगभग $11–13, 5 से 6 घंटे' },
    { label: 'साझा शटल', value: 'प्रति व्यक्ति लगभग $60–95, करीब 5 घंटे' },
    { label: 'निजी ट्रांसफर', value: 'पूरी गाड़ी के $300, लगभग 4.5 घंटे' },
    { label: 'सबसे तेज़ तरीका', value: 'फ्लाइट, फिर एयरपोर्ट से कार: 2.5 से 3 घंटे' },
  ],
  nl: [
    { label: 'Afstand', value: 'Zo’n 210 km' },
    { label: 'Openbare bus (MEPE)', value: 'Ongeveer $11–13 per persoon, 5 tot 6 uur' },
    { label: 'Gedeelde shuttle', value: 'Ongeveer $60–95 per persoon, zo’n 5 uur' },
    { label: 'Privétransfer', value: '$300 voor de hele auto, ongeveer 4,5 uur' },
    { label: 'Snelste optie', value: 'Vliegen en daarna een auto vanaf de luchthaven: 2,5 tot 3 uur' },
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
