import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Time needed', value: '3 days; 5 to 7 for more' },
    { label: 'Getting around', value: 'By bike' },
    { label: 'Salsa Brava', value: 'Experienced surfers, Dec to Feb' },
    { label: 'Rentals', value: 'Scooter from $30/day, quad $60' },
  ],
  es: [
    { label: 'Tiempo', value: '3 días; 5 a 7 para más' },
    { label: 'Moverse', value: 'En bici' },
    { label: 'Salsa Brava', value: 'Surfistas expertos, dic. a feb.' },
    { label: 'Alquiler', value: 'Scooter desde $30/día, cuadra $60' },
  ],
  de: [
    { label: 'Zeitbedarf', value: '3 Tage; 5 bis 7 für mehr' },
    { label: 'Unterwegs', value: 'Mit dem Fahrrad' },
    { label: 'Salsa Brava', value: 'Erfahrene Surfer, Dez. bis Feb.' },
    { label: 'Mieten', value: 'Roller ab 30 $/Tag, Quad 60 $' },
  ],
  fr: [
    { label: 'Durée', value: '3 jours ; 5 à 7 pour plus' },
    { label: 'Se déplacer', value: 'À vélo' },
    { label: 'Salsa Brava', value: 'Surfeurs confirmés, déc. à fév.' },
    { label: 'Location', value: 'Scooter dès 30 $/jour, quad 60 $' },
  ],
  it: [
    { label: 'Durata', value: '3 giorni; da 5 a 7 per di più' },
    { label: 'Spostarsi', value: 'In bici' },
    { label: 'Salsa Brava', value: 'Surfisti esperti, dic.-feb.' },
    { label: 'Noleggio', value: 'Scooter da 30 $/giorno, quad 60 $' },
  ],
  pt: [
    { label: 'Duração', value: '3 dias; 5 a 7 para mais' },
    { label: 'Deslocações', value: 'De bicicleta' },
    { label: 'Salsa Brava', value: 'Surfistas experientes, dez. a fev.' },
    { label: 'Aluguer', value: 'Scooter desde US$ 30/dia, quad US$ 60' },
  ],
  he: [
    { label: 'זמן', value: '3 ימים; 5 עד 7 ליותר' },
    { label: 'התניידות', value: 'באופניים' },
    { label: 'Salsa Brava', value: 'לגולשים מנוסים, דצמבר עד פברואר' },
    { label: 'השכרה', value: 'קטנוע מ-30$ ליום, טרקטורון 60$' },
  ],
  hi: [
    { label: 'समय', value: '3 दिन; ज़्यादा के लिए 5 से 7' },
    { label: 'घूमना', value: 'साइकिल से' },
    { label: 'Salsa Brava', value: 'अनुभवी सर्फ़र, दिसंबर से फ़रवरी' },
    { label: 'किराया', value: 'स्कूटर $30/दिन से, क्वाड $60' },
  ],
  nl: [
    { label: 'Tijd nodig', value: '3 dagen; 5 tot 7 voor meer' },
    { label: 'Vervoer', value: 'Op de fiets' },
    { label: 'Salsa Brava', value: 'Ervaren surfers, dec. tot feb.' },
    { label: 'Huur', value: 'Scooter vanaf $30/dag, quad $60' },
  ],
};

export const photos: Record<string, BlogPhoto> = {
  cahuitaSloth: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Bradypus_variegatus.jpg/960px-Bradypus_variegatus.jpg',
    width: 960,
    height: 640,
    credit: 'Christian Mehlführer (User:Chmehl), CC BY 2.5, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Bradypus_variegatus.jpg',
    alt: {
      en: 'A three-toed sloth eating leaves in Cahuita National Park',
      es: 'Un perezoso de tres dedos comiendo hojas en el Parque Nacional Cahuita',
      de: 'Ein Dreifingerfaultier frisst Blätter im Nationalpark Cahuita',
      fr: 'Un paresseux à trois doigts mangeant des feuilles dans le parc national de Cahuita',
      it: 'Un bradipo tridattilo che mangia foglie nel Parco Nazionale di Cahuita',
      pt: 'Uma preguiça-de-três-dedos a comer folhas no Parque Nacional de Cahuita',
      he: 'עצלן תלת-אצבעי אוכל עלים בפארק הלאומי קאוויטה',
      hi: 'काहुइटा राष्ट्रीय उद्यान में पत्तियाँ खाता हुआ तीन उँगलियों वाला स्लॉथ',
      nl: 'Een drievingerige luiaard eet bladeren in Nationaal Park Cahuita',
    },
  },
  rescueCentre: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Spider_monkey_at_JRC.jpg/960px-Spider_monkey_at_JRC.jpg',
    width: 960,
    height: 720,
    credit: 'Wawewo, CC BY-SA 4.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Spider_monkey_at_JRC.jpg',
    alt: {
      en: 'A spider monkey recovering at the Jaguar Rescue Center near Puerto Viejo',
      es: 'Un mono araña en recuperación en el Jaguar Rescue Center, cerca de Puerto Viejo',
      de: 'Ein Klammeraffe in Pflege im Jaguar Rescue Center bei Puerto Viejo',
      fr: 'Un singe-araignée en convalescence au Jaguar Rescue Center, près de Puerto Viejo',
      it: 'Una scimmia ragno in recupero al Jaguar Rescue Center, vicino a Puerto Viejo',
      pt: 'Um macaco-aranha em recuperação no Jaguar Rescue Center, perto de Puerto Viejo',
      he: 'קוף עכביש בשיקום ב-Jaguar Rescue Center ליד Puerto Viejo',
      hi: 'Puerto Viejo के पास Jaguar Rescue Center में ठीक हो रहा एक स्पाइडर बंदर',
      nl: 'Een slingeraap die herstelt in het Jaguar Rescue Center bij Puerto Viejo',
    },
  },
};
