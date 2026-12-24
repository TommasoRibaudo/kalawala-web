import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'How long to stay', value: 'At least 3 days; 5 to 7 if you can' },
    { label: 'Getting around', value: 'Easiest by bike' },
    { label: 'Salsa Brava', value: 'For experienced surfers, best December to February' },
    { label: 'Rentals', value: 'Scooters from $30 a day, quads from $60' },
  ],
  es: [
    { label: 'Cuánto quedarse', value: 'Al menos 3 días; de 5 a 7 si puedes' },
    { label: 'Cómo moverse', value: 'Lo más fácil, en bici' },
    { label: 'Salsa Brava', value: 'Para surfistas con experiencia, mejor de diciembre a febrero' },
    { label: 'Alquiler', value: 'Scooters desde $30 al día, cuadraciclos desde $60' },
  ],
  de: [
    { label: 'Aufenthaltsdauer', value: 'Mindestens 3 Tage, besser 5 bis 7' },
    { label: 'Unterwegs vor Ort', value: 'Am einfachsten mit dem Fahrrad' },
    { label: 'Salsa Brava', value: 'Für erfahrene Surfer, am besten von Dezember bis Februar' },
    { label: 'Verleih', value: 'Roller ab 30 $ pro Tag, Quads ab 60 $' },
  ],
  fr: [
    { label: 'Durée du séjour', value: 'Au moins 3 jours, 5 à 7 si possible' },
    { label: 'Se déplacer', value: 'Le plus simple, c\'est à vélo' },
    { label: 'Salsa Brava', value: 'Pour surfeurs expérimentés, idéal de décembre à février' },
    { label: 'Location', value: 'Scooters à partir de 30 $ par jour, quads à partir de 60 $' },
  ],
  it: [
    { label: 'Quanto restare', value: 'Almeno 3 giorni, da 5 a 7 se puoi' },
    { label: 'Come spostarsi', value: 'In bicicletta è la cosa più semplice' },
    { label: 'Salsa Brava', value: 'Per surfisti esperti, al meglio da dicembre a febbraio' },
    { label: 'Noleggio', value: 'Scooter da 30 $ al giorno, quad da 60 $' },
  ],
  pt: [
    { label: 'Quanto tempo ficar', value: 'Pelo menos 3 dias, 5 a 7 se puder' },
    { label: 'Como se deslocar', value: 'O mais fácil é de bicicleta' },
    { label: 'Salsa Brava', value: 'Para surfistas experientes, melhor de dezembro a fevereiro' },
    { label: 'Aluguer', value: 'Scooters a partir de US$ 30 por dia, quadriciclos a partir de US$ 60' },
  ],
  he: [
    { label: 'כמה זמן להישאר', value: 'לפחות 3 ימים, ו-5 עד 7 אם אפשר' },
    { label: 'איך להתנייד', value: 'הכי נוח באופניים' },
    { label: 'Salsa Brava', value: 'לגולשים מנוסים, הכי טוב מדצמבר עד פברואר' },
    { label: 'השכרה', value: 'קטנועים החל מ-30$ ליום, טרקטורונים החל מ-60$' },
  ],
  hi: [
    { label: 'कितने दिन रुकें', value: 'कम से कम 3 दिन, हो सके तो 5 से 7' },
    { label: 'घूमने-फिरने का तरीका', value: 'साइकिल से सबसे आसान' },
    { label: 'Salsa Brava', value: 'अनुभवी सर्फ़रों के लिए, दिसंबर से फ़रवरी में सबसे अच्छी' },
    { label: 'किराये पर', value: 'स्कूटर $30 प्रति दिन से, क्वाड $60 से' },
  ],
  nl: [
    { label: 'Hoe lang blijven', value: 'Minstens 3 dagen, 5 tot 7 als het kan' },
    { label: 'Vervoer ter plaatse', value: 'Het makkelijkst per fiets' },
    { label: 'Salsa Brava', value: 'Voor ervaren surfers, op zijn best van december tot februari' },
    { label: 'Verhuur', value: 'Scooters vanaf $30 per dag, quads vanaf $60' },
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
