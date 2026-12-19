import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Bus there', value: '8:20 am, about 30 minutes' },
    { label: 'Park hours', value: '8 am to 4 pm' },
    { label: 'Entry', value: 'Free at Playa Blanca, donations welcome' },
    { label: 'Bus back', value: '5:15 pm to Puerto Viejo' },
  ],
  es: [
    { label: 'Bus de ida', value: '8:20 am, unos 30 minutos' },
    { label: 'Horario', value: 'De 8 am a 4 pm' },
    { label: 'Entrada', value: 'Gratis en Playa Blanca, con aporte voluntario' },
    { label: 'Bus de vuelta', value: '5:15 pm hacia Puerto Viejo' },
  ],
  de: [
    { label: 'Hinfahrt', value: '8:20 Uhr, etwa 30 Minuten' },
    { label: 'Öffnungszeiten', value: '8 bis 16 Uhr' },
    { label: 'Eintritt', value: 'Frei in Playa Blanca, Spende willkommen' },
    { label: 'Rückfahrt', value: '17:15 Uhr nach Puerto Viejo' },
  ],
  fr: [
    { label: 'Bus aller', value: '8h20, environ 30 minutes' },
    { label: 'Horaires', value: 'De 8h à 16h' },
    { label: 'Entrée', value: 'Gratuite à Playa Blanca, contribution libre' },
    { label: 'Bus retour', value: '17h15 vers Puerto Viejo' },
  ],
  it: [
    { label: 'Bus andata', value: '8:20, circa 30 minuti' },
    { label: 'Orari', value: 'Dalle 8:00 alle 16:00' },
    { label: 'Ingresso', value: 'Gratuito a Playa Blanca, offerta libera' },
    { label: 'Bus ritorno', value: '17:15 per Puerto Viejo' },
  ],
  pt: [
    { label: 'Ida', value: 'Autocarro às 8h20, cerca de 30 minutos' },
    { label: 'Horário', value: 'Das 8h às 16h' },
    { label: 'Entrada', value: 'Gratuita em Playa Blanca, contributo voluntário' },
    { label: 'Regresso', value: 'Autocarro das 17h15 para Puerto Viejo' },
  ],
  he: [
    { label: 'אוטובוס הלוך', value: '8:20 בבוקר, כ-30 דקות' },
    { label: 'שעות הפארק', value: '8 בבוקר עד 4 אחר הצהריים' },
    { label: 'כניסה', value: 'חינם בפלאיה בלנקה, תרומה מרצון' },
    { label: 'אוטובוס חזור', value: '5:15 אחר הצהריים' },
  ],
  hi: [
    { label: 'जाने की बस', value: 'सुबह 8:20 बजे, लगभग 30 मिनट' },
    { label: 'पार्क का समय', value: 'सुबह 8 से शाम 4 बजे तक' },
    { label: 'प्रवेश', value: 'प्लाया ब्लांका में निःशुल्क, स्वैच्छिक योगदान' },
    { label: 'वापसी की बस', value: 'शाम 5:15 बजे' },
  ],
  nl: [
    { label: 'Bus heen', value: '8:20 uur, ongeveer 30 minuten' },
    { label: 'Openingstijden', value: '8 tot 16 uur' },
    { label: 'Toegang', value: 'Gratis bij Playa Blanca, bijdrage welkom' },
    { label: 'Bus terug', value: '17:15 uur naar Puerto Viejo' },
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
