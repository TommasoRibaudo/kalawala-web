import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'On your own (bus, border, boat)', value: 'About $28–33 per person, 4 to 5 hours' },
    { label: 'Shared shuttle', value: 'About $35–37 per person, around 4 hours' },
    { label: 'Border crossing', value: 'At Sixaola, open roughly 7 a.m. to 5 p.m.' },
    { label: 'What to bring', value: 'A passport valid for 6 more months, and small US dollar bills' },
  ],
  es: [
    { label: 'Por tu cuenta (bus, frontera, lancha)', value: 'Unos $28–33 por persona, de 4 a 5 horas' },
    { label: 'Shuttle compartido', value: 'Unos $35–37 por persona, cerca de 4 horas' },
    { label: 'Paso de frontera', value: 'En Sixaola, abierto más o menos de 7 a. m. a 5 p. m.' },
    { label: 'Qué llevar', value: 'Pasaporte con al menos 6 meses de vigencia y billetes pequeños en dólares' },
  ],
  de: [
    { label: 'Auf eigene Faust (Bus, Grenze, Boot)', value: 'Etwa $28–33 pro Person, 4 bis 5 Stunden' },
    { label: 'Geteiltes Shuttle', value: 'Etwa $35–37 pro Person, rund 4 Stunden' },
    { label: 'Grenzübergang', value: 'In Sixaola, ungefähr von 7 bis 17 Uhr geöffnet' },
    { label: 'Was du mitnehmen solltest', value: 'Einen Reisepass, der noch mindestens 6 Monate gültig ist, und kleine US-Dollar-Scheine' },
  ],
  fr: [
    { label: 'Par vous-même (bus, frontière, bateau)', value: 'Environ $28–33 par personne, 4 à 5 heures' },
    { label: 'Navette partagée', value: 'Environ $35–37 par personne, autour de 4 heures' },
    { label: 'Passage de la frontière', value: 'À Sixaola, ouvert à peu près de 7h à 17h' },
    { label: 'À emporter', value: 'Un passeport valide encore au moins 6 mois, et de petites coupures en dollars' },
  ],
  it: [
    { label: 'Fai-da-te (bus, confine, barca)', value: 'Circa $28–33 a persona, da 4 a 5 ore' },
    { label: 'Navetta condivisa', value: 'Circa $35–37 a persona, intorno alle 4 ore' },
    { label: 'Passaggio di frontiera', value: 'A Sixaola, aperto all’incirca dalle 7 alle 17' },
    { label: 'Cosa portare', value: 'Un passaporto valido ancora almeno 6 mesi e banconote da pochi dollari' },
  ],
  pt: [
    { label: 'Por conta própria (ônibus, fronteira, barco)', value: 'Cerca de $28–33 por pessoa, de 4 a 5 horas' },
    { label: 'Shuttle compartilhado', value: 'Cerca de $35–37 por pessoa, umas 4 horas' },
    { label: 'Travessia da fronteira', value: 'Em Sixaola, aberta mais ou menos das 7h às 17h' },
    { label: 'O que levar', value: 'Passaporte válido por pelo menos mais 6 meses e notas pequenas de dólar' },
  ],
  he: [
    { label: 'באופן עצמאי (אוטובוס, גבול, סירה)', value: 'בערך $28–33 לאדם, 4 עד 5 שעות' },
    { label: 'שאטל משותף', value: 'בערך $35–37 לאדם, כ-4 שעות' },
    { label: 'מעבר הגבול', value: 'ב-Sixaola, פתוח בערך בין 7 בבוקר ל-5 אחר הצהריים' },
    { label: 'מה להביא', value: 'דרכון בתוקף לפחות לעוד 6 חודשים, ושטרות דולר קטנים' },
  ],
  hi: [
    { label: 'खुद से (बस, बॉर्डर, नाव)', value: 'प्रति व्यक्ति लगभग $28–33, 4 से 5 घंटे' },
    { label: 'साझा शटल', value: 'प्रति व्यक्ति लगभग $35–37, करीब 4 घंटे' },
    { label: 'बॉर्डर क्रॉसिंग', value: 'Sixaola में, लगभग सुबह 7 बजे से शाम 5 बजे तक खुला' },
    { label: 'साथ क्या रखें', value: 'कम से कम 6 महीने और वैध पासपोर्ट, और छोटे अमेरिकी डॉलर के नोट' },
  ],
  nl: [
    { label: 'Zelf regelen (bus, grens, boot)', value: 'Ongeveer $28–33 per persoon, 4 tot 5 uur' },
    { label: 'Gedeelde shuttle', value: 'Ongeveer $35–37 per persoon, zo’n 4 uur' },
    { label: 'Grensovergang', value: 'In Sixaola, ongeveer open van 7 tot 17 uur' },
    { label: 'Wat je meeneemt', value: 'Een paspoort dat nog minstens 6 maanden geldig is, en kleine dollarbiljetten' },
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
