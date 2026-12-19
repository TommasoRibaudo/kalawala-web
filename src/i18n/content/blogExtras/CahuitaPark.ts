import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Entry fee', value: 'By donation (Playa Blanca entrance)' },
    { label: 'Closes', value: '4:00 p.m.' },
    { label: 'Time needed', value: 'Half or full day' },
    { label: 'Best for', value: 'Snorkeling, wildlife, beaches' },
  ],
  es: [
    { label: 'Entrada', value: 'Donación voluntaria (Playa Blanca)' },
    { label: 'Cierra', value: '4:00 p.m.' },
    { label: 'Tiempo', value: 'Medio día o día completo' },
    { label: 'Ideal para', value: 'Snorkel, fauna y playa' },
  ],
  de: [
    { label: 'Eintritt', value: 'Gegen Spende (Eingang Playa Blanca)' },
    { label: 'Schließt', value: '16:00 Uhr' },
    { label: 'Zeitbedarf', value: 'Halber oder ganzer Tag' },
    { label: 'Ideal für', value: 'Schnorcheln, Tierwelt, Strände' },
  ],
  fr: [
    { label: 'Entrée', value: 'Sur don (entrée de Playa Blanca)' },
    { label: 'Fermeture', value: '16h00' },
    { label: 'Durée', value: 'Demi-journée ou journée' },
    { label: 'Idéal pour', value: 'Snorkeling, faune, plages' },
  ],
  it: [
    { label: 'Ingresso', value: 'A offerta (ingresso Playa Blanca)' },
    { label: 'Chiusura', value: '16:00' },
    { label: 'Durata', value: 'Mezza giornata o giornata intera' },
    { label: 'Ideale per', value: 'Snorkeling, fauna, spiagge' },
  ],
  pt: [
    { label: 'Entrada', value: 'Por donativo (entrada de Playa Blanca)' },
    { label: 'Fecha', value: '16h00' },
    { label: 'Duração', value: 'Meio dia ou dia inteiro' },
    { label: 'Ideal para', value: 'Snorkel, vida selvagem, praias' },
  ],
  he: [
    { label: 'כניסה', value: 'בתרומה (כניסת פלאיה בלנקה)' },
    { label: 'נסגר', value: '16:00' },
    { label: 'משך', value: 'חצי יום או יום שלם' },
    { label: 'מתאים ל', value: 'שנורקלינג, חיות בר, חופים' },
  ],
  hi: [
    { label: 'प्रवेश', value: 'दान पर (प्लाया ब्लांका प्रवेश)' },
    { label: 'बंद होने का समय', value: 'शाम 4:00 बजे' },
    { label: 'समय', value: 'आधा या पूरा दिन' },
    { label: 'किसके लिए', value: 'स्नॉर्कलिंग, वन्यजीव, समुद्र तट' },
  ],
  nl: [
    { label: 'Toegang', value: 'Op donatie (ingang Playa Blanca)' },
    { label: 'Sluit', value: '16.00 uur' },
    { label: 'Tijd', value: 'Halve of hele dag' },
    { label: 'Ideaal voor', value: 'Snorkelen, dieren, stranden' },
  ],
};

export const photos: Record<string, BlogPhoto> = {
  reef: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Cahuita_%286216305626%29.jpg/960px-Cahuita_%286216305626%29.jpg',
    width: 960,
    height: 660,
    credit: 'Bernal Saborio from Costa Rica, CC BY-SA 2.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Cahuita_(6216305626).jpg',
    alt: {
      en: 'Aerial view of Cahuita Point and the coral reef around it',
      es: 'Vista aérea de Punta Cahuita y el arrecife de coral que la rodea',
      de: 'Luftaufnahme der Landspitze von Cahuita und des Korallenriffs davor',
      fr: 'Vue aérienne de la pointe de Cahuita et du récif corallien qui l\'entoure',
      it: 'Veduta aerea di Punta Cahuita e della barriera corallina che la circonda',
      pt: 'Vista aérea da Ponta de Cahuita e do recife de coral à sua volta',
      he: 'מבט מהאוויר על כף קאוויטה ושונית האלמוגים שסביבו',
      hi: 'काहुइटा पॉइंट और उसके चारों ओर की प्रवाल भित्ति का हवाई दृश्य',
      nl: 'Luchtfoto van de landpunt van Cahuita en het koraalrif eromheen',
    },
  },
  capuchin: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Cebus_capucinus_%28Cahuita_NP%29.jpg/960px-Cebus_capucinus_%28Cahuita_NP%29.jpg',
    width: 960,
    height: 720,
    credit: 'Hans Hillewaert, CC BY-SA 3.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Cebus_capucinus_(Cahuita_NP).jpg',
    alt: {
      en: 'White-faced capuchin monkey climbing a palm in Cahuita National Park',
      es: 'Mono carablanca trepando una palmera en el Parque Nacional Cahuita',
      de: 'Weißschulterkapuziner klettert im Nationalpark Cahuita an einer Palme',
      fr: 'Singe capucin à face blanche grimpant à un palmier dans le parc national de Cahuita',
      it: 'Cebo cappuccino dalla faccia bianca su una palma nel Parco Nazionale di Cahuita',
      pt: 'Macaco-prego-de-cara-branca a trepar uma palmeira no Parque Nacional de Cahuita',
      he: 'קוף קפוצ\'ין לבן פנים מטפס על דקל בפארק הלאומי קאוויטה',
      hi: 'काहुइटा राष्ट्रीय उद्यान में ताड़ पर चढ़ता सफ़ेद चेहरे वाला कैपुचिन बंदर',
      nl: 'Witschouderkapucijnaap klimt in een palm in Nationaal Park Cahuita',
    },
  },
  trail: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/A_walking_bridge_in_the_Cahuita_natural_reserve.jpg/960px-A_walking_bridge_in_the_Cahuita_natural_reserve.jpg',
    width: 960,
    height: 638,
    credit: 'Armando Maynez from Lausanne, Switzerland, CC BY 2.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:A_walking_bridge_in_the_Cahuita_natural_reserve.jpg',
    alt: {
      en: 'Wooden boardwalk through the jungle on the Cahuita National Park trail',
      es: 'Pasarela de madera entre la selva en el sendero del Parque Nacional Cahuita',
      de: 'Holzsteg durch den Dschungel auf dem Weg im Nationalpark Cahuita',
      fr: 'Passerelle en bois à travers la jungle sur le sentier du parc national de Cahuita',
      it: 'Passerella di legno nella giungla lungo il sentiero del Parco Nazionale di Cahuita',
      pt: 'Passadiço de madeira pela selva no trilho do Parque Nacional de Cahuita',
      he: 'שביל עץ מוגבה דרך הג\'ונגל בפארק הלאומי קאוויטה',
      hi: 'काहुइटा राष्ट्रीय उद्यान के रास्ते पर जंगल के बीच लकड़ी का पैदल पुल',
      nl: 'Houten vlonderpad door de jungle op het pad van Nationaal Park Cahuita',
    },
  },
};
