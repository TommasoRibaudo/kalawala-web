import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'San José or SJO airport ↔ Puerto Viejo', value: 'US$300 for the whole car (up to 4 people), about 4.5 hours' },
    { label: 'Limón airport (LIO) ↔ Puerto Viejo', value: 'About US$100, about 1 hour' },
    { label: 'More than 4 people', value: 'Choose the number in the form and we quote your group' },
    { label: 'Pick-up', value: 'At your door, at the time you choose' },
  ],
  es: [
    { label: 'San José o aeropuerto SJO ↔ Puerto Viejo', value: 'US$300 por el carro completo (hasta 4 personas), unas 4,5 horas' },
    { label: 'Aeropuerto de Limón (LIO) ↔ Puerto Viejo', value: 'Unos US$100, cerca de 1 hora' },
    { label: 'Más de 4 personas', value: 'Elige el número en el formulario y cotizamos para tu grupo' },
    { label: 'Recogida', value: 'En tu puerta, a la hora que elijas' },
  ],
  de: [
    { label: 'San José oder Flughafen SJO ↔ Puerto Viejo', value: 'US$300 für das ganze Auto (bis zu 4 Personen), etwa 4,5 Stunden' },
    { label: 'Flughafen Limón (LIO) ↔ Puerto Viejo', value: 'Etwa US$100, etwa 1 Stunde' },
    { label: 'Mehr als 4 Personen', value: 'Wähl die Anzahl im Formular, und wir machen dir ein Angebot für deine Gruppe' },
    { label: 'Abholung', value: 'An deiner Tür, zu der Uhrzeit, die du wählst' },
  ],
  fr: [
    { label: 'San José ou aéroport SJO ↔ Puerto Viejo', value: 'US$300 pour toute la voiture (jusqu’à 4 personnes), environ 4 h 30' },
    { label: 'Aéroport de Limón (LIO) ↔ Puerto Viejo', value: 'Environ US$100, environ 1 heure' },
    { label: 'Plus de 4 personnes', value: 'Indiquez le nombre dans le formulaire, et nous vous ferons un devis pour votre groupe' },
    { label: 'Prise en charge', value: 'À votre porte, à l’heure que vous choisissez' },
  ],
  it: [
    { label: 'San José o aeroporto SJO ↔ Puerto Viejo', value: 'US$300 per tutta l’auto (fino a 4 persone), circa 4,5 ore' },
    { label: 'Aeroporto di Limón (LIO) ↔ Puerto Viejo', value: 'Circa US$100, circa 1 ora' },
    { label: 'Più di 4 persone', value: 'Scegli il numero nel modulo e ti facciamo un preventivo per il tuo gruppo' },
    { label: 'Ritiro', value: 'Alla tua porta, all’ora che scegli tu' },
  ],
  pt: [
    { label: 'San José ou aeroporto SJO ↔ Puerto Viejo', value: 'US$300 pelo carro todo (até 4 pessoas), cerca de 4,5 horas' },
    { label: 'Aeroporto de Limón (LIO) ↔ Puerto Viejo', value: 'Cerca de US$100, cerca de 1 hora' },
    { label: 'Mais de 4 pessoas', value: 'Escolha o número no formulário e fazemos a cotação para o seu grupo' },
    { label: 'Busca', value: 'Na sua porta, no horário que você escolher' },
  ],
  he: [
    { label: 'San José או שדה התעופה SJO ↔ Puerto Viejo', value: 'US$300 לכל הרכב (עד 4 אנשים), כ-4.5 שעות' },
    { label: 'שדה התעופה של Limón (LIO) ↔ Puerto Viejo', value: 'כ-US$100, כשעה' },
    { label: 'יותר מ-4 אנשים', value: 'בחרו את המספר בטופס, ונשלח לכם הצעת מחיר לקבוצה שלכם' },
    { label: 'איסוף', value: 'מהדלת שלכם, בשעה שאתם בוחרים' },
  ],
  hi: [
    { label: 'San José या SJO एयरपोर्ट ↔ Puerto Viejo', value: 'पूरी गाड़ी के US$300 (4 लोगों तक), लगभग 4.5 घंटे' },
    { label: 'Limón एयरपोर्ट (LIO) ↔ Puerto Viejo', value: 'लगभग US$100, लगभग 1 घंटा' },
    { label: '4 से ज़्यादा लोग', value: 'फ़ॉर्म में संख्या चुनें, और हम आपके ग्रुप के लिए कोटेशन देंगे' },
    { label: 'पिकअप', value: 'आपके दरवाज़े से, आपके चुने हुए समय पर' },
  ],
  nl: [
    { label: 'San José of luchthaven SJO ↔ Puerto Viejo', value: 'US$300 voor de hele auto (tot 4 personen), ongeveer 4,5 uur' },
    { label: 'Luchthaven Limón (LIO) ↔ Puerto Viejo', value: 'Ongeveer US$100, ongeveer 1 uur' },
    { label: 'Meer dan 4 personen', value: 'Kies het aantal in het formulier, dan maken we een offerte voor je groep' },
    { label: 'Ophalen', value: 'Bij je deur, op het tijdstip dat jij kiest' },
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
