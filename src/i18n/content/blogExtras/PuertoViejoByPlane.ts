import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Nearest airport', value: 'Limón (LIO), about 1 hour by car from Puerto Viejo' },
    { label: 'Flight from San José (SJO)', value: 'Sansa, about 45 minutes' },
    { label: 'One-way fare', value: 'Usually US$100–150 per person' },
    { label: 'Car from Limón airport', value: 'About US$100' },
    { label: 'Total from SJO', value: 'About 2.5 hours, flight plus drive' },
  ],
  es: [
    { label: 'Aeropuerto más cercano', value: 'Limón (LIO), a 1 hora en carro de Puerto Viejo' },
    { label: 'Vuelo desde San José (SJO)', value: 'Sansa, unos 45 minutos' },
    { label: 'Tarifa de ida', value: 'Suele costar US$100–150 por persona' },
    { label: 'Carro desde el aeropuerto de Limón', value: 'Unos US$100' },
    { label: 'Total desde SJO', value: 'Unas 2,5 horas, vuelo más carretera' },
  ],
  de: [
    { label: 'Nächster Flughafen', value: 'Limón (LIO), etwa 1 Autostunde von Puerto Viejo entfernt' },
    { label: 'Flug ab San José (SJO)', value: 'Mit Sansa, etwa 45 Minuten' },
    { label: 'Preis für die einfache Strecke', value: 'Meist 100–150 USD pro Person' },
    { label: 'Auto ab dem Flughafen Limón', value: 'Etwa 100 USD' },
    { label: 'Gesamtzeit ab SJO', value: 'Etwa 2,5 Stunden, Flug und Fahrt zusammen' },
  ],
  fr: [
    { label: 'Aéroport le plus proche', value: 'Limón (LIO), à environ 1 heure de route de Puerto Viejo' },
    { label: 'Vol depuis San José (SJO)', value: 'Avec Sansa, environ 45 minutes' },
    { label: 'Prix de l’aller simple', value: 'En général 100–150 USD par personne' },
    { label: 'Voiture depuis l’aéroport de Limón', value: 'Environ 100 USD' },
    { label: 'Durée totale depuis SJO', value: 'Environ 2 h 30, vol et route compris' },
  ],
  it: [
    { label: 'Aeroporto più vicino', value: 'Limón (LIO), a circa 1 ora d’auto da Puerto Viejo' },
    { label: 'Volo da San José (SJO)', value: 'Con Sansa, circa 45 minuti' },
    { label: 'Tariffa di sola andata', value: 'Di solito 100–150 USD a persona' },
    { label: 'Auto dall’aeroporto di Limón', value: 'Circa 100 USD' },
    { label: 'Tempo totale da SJO', value: 'Circa 2 ore e mezza, tra volo e strada' },
  ],
  pt: [
    { label: 'Aeroporto mais próximo', value: 'Limón (LIO), a cerca de 1 hora de carro de Puerto Viejo' },
    { label: 'Voo a partir de San José (SJO)', value: 'Com a Sansa, cerca de 45 minutos' },
    { label: 'Tarifa só de ida', value: 'Normalmente 100–150 USD por pessoa' },
    { label: 'Carro a partir do aeroporto de Limón', value: 'Cerca de 100 USD' },
    { label: 'Tempo total a partir de SJO', value: 'Cerca de duas horas e meia, entre voo e estrada' },
  ],
  he: [
    { label: 'שדה התעופה הקרוב ביותר', value: 'לימון (LIO), כשעת נסיעה מפוארטו ויחו' },
    { label: 'טיסה מסן חוזה (SJO)', value: 'עם Sansa, כ-45 דקות' },
    { label: 'מחיר לכיוון אחד', value: 'לרוב 100–150 דולר לאדם' },
    { label: 'רכב משדה התעופה של לימון', value: 'כ-100 דולר' },
    { label: 'זמן כולל מ-SJO', value: 'כשעתיים וחצי, טיסה ונסיעה יחד' },
  ],
  hi: [
    { label: 'सबसे नज़दीकी हवाई अड्डा', value: 'लिमोन (LIO), प्वेर्तो वियेहो से कार से लगभग 1 घंटा' },
    { label: 'सान होज़े (SJO) से उड़ान', value: 'Sansa से, लगभग 45 मिनट' },
    { label: 'एक तरफ़ का किराया', value: 'आम तौर पर प्रति व्यक्ति 100–150 USD' },
    { label: 'लिमोन हवाई अड्डे से कार', value: 'लगभग 100 USD' },
    { label: 'SJO से कुल समय', value: 'उड़ान और सड़क मिलाकर लगभग 2.5 घंटे' },
  ],
  nl: [
    { label: 'Dichtstbijzijnde luchthaven', value: 'Limón (LIO), ongeveer 1 uur rijden van Puerto Viejo' },
    { label: 'Vlucht vanaf San José (SJO)', value: 'Met Sansa, ongeveer 45 minuten' },
    { label: 'Prijs enkele reis', value: 'Meestal 100–150 USD per persoon' },
    { label: 'Auto vanaf de luchthaven van Limón', value: 'Ongeveer 100 USD' },
    { label: 'Totale reistijd vanaf SJO', value: 'Ongeveer 2,5 uur, vlucht en rit samen' },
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
