import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Bus to Cahuita', value: '8:20 a.m., about 30 minutes' },
    { label: 'Park hours', value: '8 a.m. to 4 p.m.' },
    { label: 'Entry', value: 'Free at Playa Blanca; donations welcome' },
    { label: 'Bus back', value: '5:15 p.m. to Puerto Viejo' },
  ],
  es: [
    { label: 'Bus a Cahuita', value: '8:20 a. m., unos 30 minutos' },
    { label: 'Horario del parque', value: 'De 8 a. m. a 4 p. m.' },
    { label: 'Entrada', value: 'Gratis en Playa Blanca; se agradece una donación' },
    { label: 'Bus de vuelta', value: '5:15 p. m. hacia Puerto Viejo' },
  ],
  de: [
    { label: 'Bus nach Cahuita', value: 'Um 8:20 Uhr, etwa 30 Minuten Fahrt' },
    { label: 'Öffnungszeiten des Parks', value: 'Von 8 bis 16 Uhr' },
    { label: 'Eintritt', value: 'Frei bei Playa Blanca, Spenden sind willkommen' },
    { label: 'Bus zurück', value: 'Um 17:15 Uhr nach Puerto Viejo' },
  ],
  fr: [
    { label: 'Bus pour Cahuita', value: 'À 8h20, environ 30 minutes de trajet' },
    { label: 'Horaires du parc', value: 'De 8h à 16h' },
    { label: 'Entrée', value: 'Gratuite à Playa Blanca, les dons sont bienvenus' },
    { label: 'Bus du retour', value: 'À 17h15 vers Puerto Viejo' },
  ],
  it: [
    { label: 'Autobus per Cahuita', value: 'Alle 8:20, circa 30 minuti di viaggio' },
    { label: 'Orari del parco', value: 'Dalle 8:00 alle 16:00' },
    { label: 'Ingresso', value: 'Gratuito a Playa Blanca, le offerte sono gradite' },
    { label: 'Autobus di ritorno', value: 'Alle 17:15 per Puerto Viejo' },
  ],
  pt: [
    { label: 'Autocarro para Cahuita', value: 'Às 8h20, cerca de 30 minutos de viagem' },
    { label: 'Horário do parque', value: 'Das 8h às 16h' },
    { label: 'Entrada', value: 'Gratuita em Playa Blanca, aceita-se um contributo voluntário' },
    { label: 'Autocarro de regresso', value: 'Às 17h15 para Puerto Viejo' },
  ],
  he: [
    { label: 'אוטובוס לקאוויטה', value: 'ב-8:20 בבוקר, בערך 30 דקות נסיעה' },
    { label: 'שעות הפארק', value: 'מ-8 בבוקר עד 4 אחר הצהריים' },
    { label: 'כניסה', value: 'חינם בפלאיה בלנקה, תרומה תתקבל בברכה' },
    { label: 'אוטובוס חזרה', value: 'ב-5:15 אחר הצהריים לפוארטו ויחו' },
  ],
  hi: [
    { label: 'काहुइटा के लिए बस', value: 'सुबह 8:20 बजे, लगभग 30 मिनट का सफ़र' },
    { label: 'पार्क का समय', value: 'सुबह 8 बजे से शाम 4 बजे तक' },
    { label: 'प्रवेश', value: 'प्लाया ब्लांका में निःशुल्क, स्वैच्छिक दान का स्वागत है' },
    { label: 'वापसी की बस', value: 'शाम 5:15 बजे प्वेर्तो वियेहो के लिए' },
  ],
  nl: [
    { label: 'Bus naar Cahuita', value: 'Om 8:20 uur, ongeveer 30 minuten rijden' },
    { label: 'Openingstijden van het park', value: 'Van 8 tot 16 uur' },
    { label: 'Toegang', value: 'Gratis bij Playa Blanca, een vrijwillige bijdrage is welkom' },
    { label: 'Bus terug', value: 'Om 17:15 uur naar Puerto Viejo' },
  ],
};

export const photos: Record<string, BlogPhoto> = {
  parkBeach: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Cahuita_national_park%2C_Costa_Rica.jpg/960px-Cahuita_national_park%2C_Costa_Rica.jpg',
    width: 960,
    height: 649,
    credit: 'Haakon S. Krohn, CC BY-SA 3.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Cahuita_national_park,_Costa_Rica.jpg',
    alt: {
      en: 'Palm-lined beach and surf in Cahuita National Park',
      es: 'Playa bordeada de palmeras y oleaje en el Parque Nacional Cahuita',
      de: 'Palmengesäumter Strand und Brandung im Nationalpark Cahuita',
      fr: 'Plage bordée de palmiers et vagues dans le parc national de Cahuita',
      it: 'Spiaggia orlata di palme e onde nel Parco Nazionale di Cahuita',
      pt: 'Praia com palmeiras e ondas no Parque Nacional de Cahuita',
      he: 'חוף עם עצי דקל וגלים בפארק הלאומי קאוויטה',
      hi: 'काहुइटा राष्ट्रीय उद्यान में ताड़ के पेड़ों से घिरा समुद्र तट और लहरें',
      nl: 'Strand met palmbomen en branding in Nationaal Park Cahuita',
    },
  },
  howler: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Alouatta_palliata_%28feeding%29.jpg/960px-Alouatta_palliata_%28feeding%29.jpg',
    width: 960,
    height: 720,
    credit: 'Hans Hillewaert, CC BY-SA 3.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Alouatta_palliata_(feeding).jpg',
    alt: {
      en: 'A mantled howler monkey feeding on leaves in Cahuita National Park',
      es: 'Un mono congo comiendo hojas en el Parque Nacional Cahuita',
      de: 'Ein Mantelbrüllaffe frisst Blätter im Nationalpark Cahuita',
      fr: 'Un singe hurleur à manteau mangeant des feuilles dans le parc national de Cahuita',
      it: 'Una scimmia urlatrice dal mantello mentre mangia foglie nel Parco Nazionale di Cahuita',
      pt: 'Um bugio-de-manto a comer folhas no Parque Nacional de Cahuita',
      he: 'קוף מיילל אוכל עלים בפארק הלאומי קאוויטה',
      hi: 'काहुइटा राष्ट्रीय उद्यान में पत्तियाँ खाता हुआ एक हाउलर बंदर',
      nl: 'Een mantelbrulaap eet bladeren in Nationaal Park Cahuita',
    },
  },
};
