import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Where', value: 'Manzanillo, 14 km from Puerto Viejo' },
    { label: 'Getting there', value: 'Bus, car, scooter or bike' },
    { label: 'Coastal trail', value: 'About 5.5 km to Punta Mona' },
    { label: 'Calmest sea', value: 'September and October' },
    { label: 'Turtle nesting', value: 'Roughly March to July' },
  ],
  es: [
    { label: 'Dónde', value: 'Manzanillo, a 14 km de Puerto Viejo' },
    { label: 'Cómo llegar', value: 'Bus, carro, scooter o bici' },
    { label: 'Sendero costero', value: 'Unos 5.5 km hasta Punta Mona' },
    { label: 'Mar más calmo', value: 'Septiembre y octubre' },
    { label: 'Tortugas', value: 'Anidan aprox. de marzo a julio' },
  ],
  de: [
    { label: 'Wo', value: 'Manzanillo, 14 km von Puerto Viejo' },
    { label: 'Anreise', value: 'Bus, Auto, Roller oder Fahrrad' },
    { label: 'Küstenpfad', value: 'Etwa 5,5 km bis Punta Mona' },
    { label: 'Ruhigste See', value: 'September und Oktober' },
    { label: 'Schildkröten', value: 'Nisten etwa März bis Juli' },
  ],
  fr: [
    { label: 'Où', value: 'Manzanillo, à 14 km de Puerto Viejo' },
    { label: 'Accès', value: 'Bus, voiture, scooter ou vélo' },
    { label: 'Sentier côtier', value: 'Environ 5,5 km jusqu’à Punta Mona' },
    { label: 'Mer calme', value: 'Septembre et octobre' },
    { label: 'Tortues', value: 'Ponte environ de mars à juillet' },
  ],
  it: [
    { label: 'Dove', value: 'Manzanillo, a 14 km da Puerto Viejo' },
    { label: 'Come arrivare', value: 'Bus, auto, scooter o bici' },
    { label: 'Sentiero costiero', value: 'Circa 5,5 km fino a Punta Mona' },
    { label: 'Mare più calmo', value: 'Settembre e ottobre' },
    { label: 'Tartarughe', value: 'Nidificano circa da marzo a luglio' },
  ],
  pt: [
    { label: 'Onde', value: 'Manzanillo, a 14 km de Puerto Viejo' },
    { label: 'Como chegar', value: 'Ônibus, carro, scooter ou bicicleta' },
    { label: 'Trilha costeira', value: 'Cerca de 5,5 km até Punta Mona' },
    { label: 'Mar mais calmo', value: 'Setembro e outubro' },
    { label: 'Tartarugas', value: 'Desovam de março a julho, aprox.' },
  ],
  he: [
    { label: 'איפה', value: 'מנזנייו, 14 ק"מ מפוארטו ויאחו' },
    { label: 'איך מגיעים', value: 'אוטובוס, רכב, קטנוע או אופניים' },
    { label: 'שביל החוף', value: 'כ-5.5 ק"מ עד פונטה מונה' },
    { label: 'ים רגוע', value: 'ספטמבר ואוקטובר' },
    { label: 'צבי ים', value: 'מקננים בערך ממרץ עד יולי' },
  ],
  hi: [
    { label: 'कहाँ', value: 'मंज़ानियो, प्वेर्तो विएखो से 14 किमी' },
    { label: 'कैसे पहुँचें', value: 'बस, गाड़ी, स्कूटर या साइकिल' },
    { label: 'तटीय पगडंडी', value: 'पुंता मोना तक लगभग 5.5 किमी' },
    { label: 'शांत समुद्र', value: 'सितंबर और अक्टूबर' },
    { label: 'समुद्री कछुए', value: 'लगभग मार्च से जुलाई' },
  ],
  nl: [
    { label: 'Waar', value: 'Manzanillo, 14 km van Puerto Viejo' },
    { label: 'Erheen', value: 'Bus, auto, scooter of fiets' },
    { label: 'Kustpad', value: 'Zo’n 5,5 km naar Punta Mona' },
    { label: 'Kalmste zee', value: 'September en oktober' },
    { label: 'Schildpadden', value: 'Nestelen ca. maart tot juli' },
  ],
};

export const photos: Record<string, BlogPhoto> = {
  manzanillo: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Playa_de_Manzanillo%2C_Costa_Rica.jpg/960px-Playa_de_Manzanillo%2C_Costa_Rica.jpg',
    width: 960,
    height: 720,
    credit: 'Jaimedelamata, CC BY-SA 3.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Playa_de_Manzanillo,_Costa_Rica.jpg',
    alt: {
      en: 'Manzanillo beach, with palms and the jungle-covered coast of the refuge behind',
      es: 'La playa de Manzanillo, con palmeras y la costa selvática del refugio al fondo',
      de: 'Der Strand von Manzanillo mit Palmen und der bewaldeten Küste des Schutzgebiets im Hintergrund',
      fr: 'La plage de Manzanillo, avec des palmiers et la côte boisée du refuge au loin',
      it: 'La spiaggia di Manzanillo, con palme e la costa coperta di giungla del rifugio sullo sfondo',
      pt: 'A praia de Manzanillo, com palmeiras e a costa coberta de selva do refúgio ao fundo',
      he: "חוף מנזנייו, עם דקלים וחוף השמורה המכוסה ג'ונגל ברקע",
      hi: 'मंज़ानियो समुद्र तट, ताड़ के पेड़ और पीछे शरण का जंगल से ढका तट',
      nl: 'Het strand van Manzanillo, met palmen en de beboste kust van het reservaat op de achtergrond',
    },
  },
  puntaMona: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Monkey_Point_%2830983700228%29.jpg/960px-Monkey_Point_%2830983700228%29.jpg',
    width: 960,
    height: 540,
    credit: 'Bernal Saborio from Costa Rica, CC BY-SA 2.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Monkey_Point_(30983700228).jpg',
    alt: {
      en: 'Aerial view of Punta Mona and its rainforest, at the end of the coastal trail from Manzanillo',
      es: 'Vista aérea de Punta Mona y su selva, al final del sendero costero desde Manzanillo',
      de: 'Luftaufnahme von Punta Mona und seinem Regenwald am Ende des Küstenpfads ab Manzanillo',
      fr: 'Vue aérienne de Punta Mona et de sa forêt tropicale, au bout du sentier côtier depuis Manzanillo',
      it: 'Veduta aerea di Punta Mona e della sua foresta pluviale, alla fine del sentiero costiero da Manzanillo',
      pt: 'Vista aérea de Punta Mona e da sua floresta tropical, no fim da trilha costeira desde Manzanillo',
      he: 'מבט מהאוויר על פונטה מונה ויער הגשם שלה, בקצה שביל החוף ממנזנייו',
      hi: 'मंज़ानियो से तटीय पगडंडी के अंत में पुंता मोना और उसके वर्षावन का हवाई दृश्य',
      nl: 'Luchtfoto van Punta Mona en zijn regenwoud, aan het eind van het kustpad vanaf Manzanillo',
    },
  },
};
