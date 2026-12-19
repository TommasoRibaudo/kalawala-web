import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Best time to go', value: 'Early in the morning' },
    { label: 'Kayaking', value: 'On the Punta Uva river, no tour needed' },
    { label: 'Getting to Punta Mona', value: 'By boat from Manzanillo' },
    { label: 'Local food to try', value: 'Rice and beans at Caribeño 1872' },
  ],
  es: [
    { label: 'Mejor hora', value: 'Temprano en la mañana' },
    { label: 'Kayak', value: 'En el río de Punta Uva, sin tour' },
    { label: 'Cómo llegar a Punta Mona', value: 'En bote desde Manzanillo' },
    { label: 'Comida local', value: 'Rice and beans en Caribeño 1872' },
  ],
  de: [
    { label: 'Beste Tageszeit', value: 'Früh am Morgen' },
    { label: 'Kajakfahren', value: 'Auf dem Fluss bei Punta Uva, ohne Tour' },
    { label: 'Nach Punta Mona', value: 'Mit dem Boot ab Manzanillo' },
    { label: 'Lokales Essen zum Probieren', value: 'Rice and Beans im Caribeño 1872' },
  ],
  fr: [
    { label: 'Meilleur moment', value: 'Tôt le matin' },
    { label: 'Kayak', value: 'Sur la rivière de Punta Uva, sans excursion organisée' },
    { label: 'Aller à Punta Mona', value: 'En bateau depuis Manzanillo' },
    { label: 'Cuisine locale à goûter', value: 'Le rice and beans du Caribeño 1872' },
  ],
  it: [
    { label: 'Momento migliore', value: 'La mattina presto' },
    { label: 'Kayak', value: 'Sul fiume di Punta Uva, senza bisogno di un tour' },
    { label: 'Come arrivare a Punta Mona', value: 'In barca da Manzanillo' },
    { label: 'Cibo locale da provare', value: 'Il rice and beans del Caribeño 1872' },
  ],
  pt: [
    { label: 'Melhor altura', value: 'De manhã cedo' },
    { label: 'Caiaque', value: 'No rio de Punta Uva, sem precisar de tour' },
    { label: 'Como chegar a Punta Mona', value: 'De barco a partir de Manzanillo' },
    { label: 'Comida local a provar', value: 'Rice and beans no Caribeño 1872' },
  ],
  he: [
    { label: 'הזמן הכי טוב', value: 'מוקדם בבוקר' },
    { label: 'קיאקים', value: 'בנהר של פונטה אובה, בלי סיור מאורגן' },
    { label: 'איך מגיעים לפונטה מונה', value: 'בסירה ממנסניו' },
    { label: 'אוכל מקומי שכדאי לטעום', value: 'רייס אנד בינס ב-Caribeño 1872' },
  ],
  hi: [
    { label: 'जाने का सबसे अच्छा समय', value: 'सुबह जल्दी' },
    { label: 'कयाकिंग', value: 'पुंटा उवा की नदी में, टूर की ज़रूरत नहीं' },
    { label: 'पुंटा मोना कैसे पहुँचें', value: 'मानसानियो से नाव से' },
    { label: 'चखने लायक स्थानीय खाना', value: 'Caribeño 1872 में राइस एंड बीन्स' },
  ],
  nl: [
    { label: 'Beste moment', value: 'Vroeg in de ochtend' },
    { label: 'Kajakken', value: 'Op de rivier bij Punta Uva, zonder tour' },
    { label: 'Naar Punta Mona', value: 'Met de boot vanuit Manzanillo' },
    { label: 'Lokaal eten om te proberen', value: 'Rice and beans bij Caribeño 1872' },
  ],
};

export const photos: Record<string, BlogPhoto> = {
  jaguarRescue: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/3_toed_sloth.jpg/960px-3_toed_sloth.jpg',
    width: 960,
    height: 720,
    credit: 'Jsfouche, CC BY-SA 3.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:3_toed_sloth.jpg',
    alt: {
      en: 'A three-toed sloth at the Jaguar Rescue Center in Punta Cocles',
      es: 'Un perezoso de tres dedos en el Jaguar Rescue Center, en Punta Cocles',
      de: 'Ein Dreifingerfaultier im Jaguar Rescue Center in Punta Cocles',
      fr: 'Un paresseux à trois doigts au Jaguar Rescue Center, à Punta Cocles',
      it: 'Un bradipo tridattilo al Jaguar Rescue Center, a Punta Cocles',
      pt: 'Uma preguiça-de-três-dedos no Jaguar Rescue Center, em Punta Cocles',
      he: 'עצלן תלת-אצבעי ב-Jaguar Rescue Center בפונטה קוקלס',
      hi: 'पुंटा कॉक्लेस के Jaguar Rescue Center में तीन उँगलियों वाला स्लॉथ',
      nl: 'Een drievingerige luiaard in het Jaguar Rescue Center in Punta Cocles',
    },
  },
  puntaUva: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Playa_de_Punta_Uva%2C_Costa_Rica.jpg/960px-Playa_de_Punta_Uva%2C_Costa_Rica.jpg',
    width: 960,
    height: 720,
    credit: 'Jaimedelamata, CC BY-SA 3.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Playa_de_Punta_Uva,_Costa_Rica.jpg',
    alt: {
      en: 'Jungle and palm trees down to the water at Punta Uva',
      es: 'Selva y palmeras hasta el agua en Punta Uva',
      de: 'Dschungel und Palmen bis ans Wasser in Punta Uva',
      fr: 'Jungle et palmiers jusqu\'au bord de l\'eau à Punta Uva',
      it: 'Giungla e palme fino all\'acqua a Punta Uva',
      pt: 'Selva e palmeiras até à água em Punta Uva',
      he: 'ג\'ונגל ועצי דקל עד קו המים בפונטה אובה',
      hi: 'पुंटा उवा में पानी तक फैला जंगल और ताड़ के पेड़',
      nl: 'Jungle en palmbomen tot aan het water bij Punta Uva',
    },
  },
  puntaMona: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Monkey_Point_%2830983700228%29.jpg/960px-Monkey_Point_%2830983700228%29.jpg',
    width: 960,
    height: 540,
    credit: 'Bernal Saborio from Costa Rica, CC BY-SA 2.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Monkey_Point_(30983700228).jpg',
    alt: {
      en: 'Punta Mona from the air: rainforest down to the coast inside the Gandoca-Manzanillo refuge',
      es: 'Punta Mona desde el aire: selva hasta la costa dentro del refugio Gandoca-Manzanillo',
      de: 'Punta Mona aus der Luft: Regenwald bis zur Küste im Schutzgebiet Gandoca-Manzanillo',
      fr: 'Punta Mona vue du ciel : la forêt tropicale jusqu\'à la côte dans la réserve de Gandoca-Manzanillo',
      it: 'Punta Mona dall\'alto: foresta pluviale fino alla costa nel rifugio Gandoca-Manzanillo',
      pt: 'Punta Mona vista do ar: floresta tropical até à costa no refúgio Gandoca-Manzanillo',
      he: 'פונטה מונה מהאוויר: יער גשם עד קו החוף בתוך רפוגיו גנדוקה-מנסניו',
      hi: 'हवा से पुंटा मोना: गंडोका-मानसानियो शरण्यस्थल में तट तक फैला वर्षावन',
      nl: 'Punta Mona vanuit de lucht: regenwoud tot aan de kust in het reservaat Gandoca-Manzanillo',
    },
  },
};
