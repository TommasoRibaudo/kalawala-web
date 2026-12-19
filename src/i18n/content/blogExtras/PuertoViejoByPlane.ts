import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Nearest airport', value: 'Limón (LIO), about 1 hour away' },
    { label: 'Flight from SJO', value: 'Sansa, about 45 minutes' },
    { label: 'One-way fare', value: 'Often US$100–150' },
    { label: 'Transfer', value: 'About US$100 from Limón' },
    { label: 'Total from SJO', value: 'About 2.5 hours' },
  ],
  es: [
    { label: 'Aeropuerto más cercano', value: 'Limón (LIO), a 1 hora' },
    { label: 'Vuelo desde SJO', value: 'Sansa, unos 45 minutos' },
    { label: 'Tarifa de ida', value: 'Suele rondar US$100–150' },
    { label: 'Traslado', value: 'Unos US$100 desde Limón' },
    { label: 'Total desde SJO', value: 'Unas 2,5 horas' },
  ],
  de: [
    { label: 'Nächster Flughafen', value: 'Limón (LIO), etwa 1 Stunde entfernt' },
    { label: 'Flug ab SJO', value: 'Sansa, etwa 45 Minuten' },
    { label: 'Einfache Strecke', value: 'Oft 100–150 USD' },
    { label: 'Transfer', value: 'Etwa 100 USD ab Limón' },
    { label: 'Gesamt ab SJO', value: 'Etwa 2,5 Stunden' },
  ],
  fr: [
    { label: 'Aéroport le plus proche', value: 'Limón (LIO), à environ 1 h' },
    { label: 'Vol depuis SJO', value: 'Sansa, environ 45 minutes' },
    { label: 'Aller simple', value: 'Souvent 100–150 USD' },
    { label: 'Transfert', value: 'Environ 100 USD depuis Limón' },
    { label: 'Total depuis SJO', value: 'Environ 2 h 30' },
  ],
  it: [
    { label: 'Aeroporto più vicino', value: 'Limón (LIO), a circa 1 ora' },
    { label: 'Volo da SJO', value: 'Sansa, circa 45 minuti' },
    { label: 'Solo andata', value: 'Spesso 100–150 USD' },
    { label: 'Transfer', value: 'Circa 100 USD da Limón' },
    { label: 'Totale da SJO', value: 'Circa 2 ore e mezza' },
  ],
  pt: [
    { label: 'Aeroporto mais próximo', value: 'Limón (LIO), a cerca de 1 hora' },
    { label: 'Voo a partir de SJO', value: 'Sansa, cerca de 45 minutos' },
    { label: 'Só de ida', value: 'Muitas vezes 100–150 USD' },
    { label: 'Transfer', value: 'Cerca de 100 USD a partir de Limón' },
    { label: 'Total desde SJO', value: 'Cerca de 2h30' },
  ],
  he: [
    { label: 'שדה התעופה הקרוב', value: 'לימון (LIO), כשעה נסיעה' },
    { label: 'טיסה מ-SJO', value: 'Sansa, כ-45 דקות' },
    { label: 'כיוון אחד', value: 'לרוב 100–150 דולר' },
    { label: 'הסעה', value: 'כ-100 דולר מלימון' },
    { label: 'סה"כ מ-SJO', value: 'כשעתיים וחצי' },
  ],
  hi: [
    { label: 'नज़दीकी हवाई अड्डा', value: 'लिमोन (LIO), लगभग 1 घंटा दूर' },
    { label: 'SJO से उड़ान', value: 'Sansa, लगभग 45 मिनट' },
    { label: 'एक तरफ़ का किराया', value: 'अक्सर 100–150 USD' },
    { label: 'ट्रांसफर', value: 'लिमोन से लगभग 100 USD' },
    { label: 'SJO से कुल समय', value: 'लगभग 2.5 घंटे' },
  ],
  nl: [
    { label: 'Dichtstbijzijnde luchthaven', value: 'Limón (LIO), zo’n 1 uur rijden' },
    { label: 'Vlucht vanaf SJO', value: 'Sansa, ongeveer 45 minuten' },
    { label: 'Enkele reis', value: 'Vaak 100–150 USD' },
    { label: 'Transfer', value: 'Ongeveer 100 USD vanaf Limón' },
    { label: 'Totaal vanaf SJO', value: 'Ongeveer 2,5 uur' },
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
