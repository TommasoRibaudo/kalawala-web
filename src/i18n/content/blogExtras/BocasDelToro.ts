import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'DIY route', value: '~$28–33, ~4–5 hrs' },
    { label: 'Shared shuttle', value: '~$35–37, ~4 hrs' },
    { label: 'Border post', value: 'Sixaola, roughly 7am–5pm' },
    { label: 'Bring', value: 'Passport (6+ months), small USD bills' },
  ],
  es: [
    { label: 'Por tu cuenta', value: '~$28–33, ~4–5 h' },
    { label: 'Shuttle compartido', value: '~$35–37, ~4 h' },
    { label: 'Frontera', value: 'Sixaola, aprox. 7am a 5pm' },
    { label: 'Lleva', value: 'Pasaporte (6+ meses), billetes pequeños' },
  ],
  de: [
    { label: 'Selbst organisiert', value: '~$28–33, ~4–5 Std.' },
    { label: 'Sammelshuttle', value: '~$35–37, ~4 Std.' },
    { label: 'Grenzposten', value: 'Sixaola, etwa 7 bis 17 Uhr' },
    { label: 'Mitnehmen', value: 'Reisepass (6+ Monate), kleine Scheine' },
  ],
  fr: [
    { label: 'Par vous-même', value: '~$28–33, ~4–5 h' },
    { label: 'Navette partagée', value: '~$35–37, ~4 h' },
    { label: 'Poste-frontière', value: 'Sixaola, environ 7h–17h' },
    { label: 'À prévoir', value: 'Passeport (6 mois+), petites coupures' },
  ],
  it: [
    { label: 'Fai-da-te', value: '~$28–33, ~4–5 h' },
    { label: 'Navetta condivisa', value: '~$35–37, ~4 h' },
    { label: 'Frontiera', value: 'Sixaola, circa dalle 7 alle 17' },
    { label: 'Da portare', value: 'Passaporto (6+ mesi), banconote piccole' },
  ],
  pt: [
    { label: 'Por conta própria', value: '~$28–33, ~4–5 h' },
    { label: 'Shuttle compartilhado', value: '~$35–37, ~4 h' },
    { label: 'Fronteira', value: 'Sixaola, aprox. 7h às 17h' },
    { label: 'Leve', value: 'Passaporte (6+ meses), notas pequenas' },
  ],
  he: [
    { label: 'עצמאי', value: '~$28–33, ~4–5 שעות' },
    { label: 'שאטל משותף', value: '~$35–37, ~4 שעות' },
    { label: 'מעבר הגבול', value: 'Sixaola, בערך 7:00–17:00' },
    { label: 'להביא', value: 'דרכון (6+ חודשים), שטרות דולר קטנים' },
  ],
  hi: [
    { label: 'खुद से', value: '~$28–33, ~4–5 घंटे' },
    { label: 'साझा शटल', value: '~$35–37, ~4 घंटे' },
    { label: 'बॉर्डर पोस्ट', value: 'Sixaola, लगभग सुबह 7 से शाम 5' },
    { label: 'साथ रखें', value: 'पासपोर्ट (6+ महीने), छोटे USD नोट' },
  ],
  nl: [
    { label: 'Zelf regelen', value: '~$28–33, ~4–5 u' },
    { label: 'Gedeelde shuttle', value: '~$35–37, ~4 u' },
    { label: 'Grenspost', value: 'Sixaola, ongeveer 7 tot 17 uur' },
    { label: 'Meenemen', value: 'Paspoort (6+ maanden), kleine biljetten' },
  ],
};

export const photos: Record<string, BlogPhoto> = {
  sixaola: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/R%C3%ADo_Sixaola.jpg/960px-R%C3%ADo_Sixaola.jpg',
    width: 960,
    height: 640,
    credit: 'dave massie, CC BY 2.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:R%C3%ADo_Sixaola.jpg',
    alt: {
      en: 'The Sixaola River, the border between Costa Rica and Panama',
      es: 'El río Sixaola, frontera entre Costa Rica y Panamá',
      de: 'Der Fluss Sixaola, die Grenze zwischen Costa Rica und Panama',
      fr: 'Le fleuve Sixaola, frontière entre le Costa Rica et le Panama',
      it: 'Il fiume Sixaola, confine tra Costa Rica e Panama',
      pt: 'O rio Sixaola, fronteira entre a Costa Rica e o Panamá',
      he: 'נהר סיקסאולה, הגבול בין קוסטה ריקה לפנמה',
      hi: 'सिक्सोला नदी, कोस्टा रिका और पनामा के बीच की सीमा',
      nl: 'De rivier de Sixaola, de grens tussen Costa Rica en Panama',
    },
  },
  almirante: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Almirante%2C_Panama_20250126190614.jpg/960px-Almirante%2C_Panama_20250126190614.jpg',
    width: 960,
    height: 635,
    credit: 'RB Photo, CC BY 2.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Almirante,_Panama_20250126190614.jpg',
    alt: {
      en: 'Stilt houses over the water in Almirante, where the boats leave for Bocas del Toro',
      es: 'Casas sobre pilotes en el agua en Almirante, de donde salen los botes a Bocas del Toro',
      de: 'Pfahlbauten über dem Wasser in Almirante, wo die Boote nach Bocas del Toro ablegen',
      fr: 'Maisons sur pilotis à Almirante, d’où partent les bateaux pour Bocas del Toro',
      it: 'Case su palafitte ad Almirante, da dove partono le barche per Bocas del Toro',
      pt: 'Casas sobre palafitas em Almirante, de onde saem os barcos para Bocas del Toro',
      he: 'בתים על כלונסאות מעל המים באלמירנטה, משם יוצאות הסירות לבוקס דל טורו',
      hi: 'अल्मिरांते में पानी के ऊपर खंभों पर बने घर, जहाँ से बोकास देल तोरो की नावें चलती हैं',
      nl: 'Paalwoningen boven het water in Almirante, waar de boten naar Bocas del Toro vertrekken',
    },
  },
  bocasTown: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Bocas_del_Toro_Panama.jpg/960px-Bocas_del_Toro_Panama.jpg',
    width: 960,
    height: 539,
    credit: 'Dronepicr, CC BY 3.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Bocas_del_Toro_Panama.jpg',
    alt: {
      en: 'Bocas Town on Isla Colón, Bocas del Toro, from the air',
      es: 'Bocas Town, en Isla Colón (Bocas del Toro), desde el aire',
      de: 'Bocas Town auf der Isla Colón, Bocas del Toro, aus der Luft',
      fr: 'Bocas Town, sur l’île Colón (Bocas del Toro), vue du ciel',
      it: 'Bocas Town, sull’Isla Colón (Bocas del Toro), dall’alto',
      pt: 'Bocas Town, na Isla Colón (Bocas del Toro), vista do ar',
      he: 'בוקס טאון באי קולון, בוקס דל טורו, ממבט אווירי',
      hi: 'ऊपर से दिखता बोकास देल तोरो के इस्ला कोलोन पर बसा बोकास टाउन',
      nl: 'Bocas Town op Isla Colón, Bocas del Toro, vanuit de lucht',
    },
  },
};
