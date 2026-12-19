import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Price', value: '$99 + IVA on either river' },
    { label: 'Pacuare', value: 'Class III-IV, ages 12 and up' },
    { label: 'Reventazón', value: 'Class II-III, for families' },
    { label: 'Pick-up', value: '5:20-6:30 a.m. on the coast' },
  ],
  es: [
    { label: 'Precio', value: '$99 + IVA en cualquiera de los dos' },
    { label: 'Pacuare', value: 'Clase III-IV, desde 12 años' },
    { label: 'Reventazón', value: 'Clase II-III, para familias' },
    { label: 'Recogida', value: '5:20-6:30 a. m. en la costa' },
  ],
  de: [
    { label: 'Preis', value: '$99 + IVA auf beiden Flüssen' },
    { label: 'Pacuare', value: 'Klasse III-IV, ab 12 Jahren' },
    { label: 'Reventazón', value: 'Klasse II-III, für Familien' },
    { label: 'Abholung', value: '5:20-6:30 Uhr an der Küste' },
  ],
  fr: [
    { label: 'Prix', value: '$99 + IVA sur les deux rivières' },
    { label: 'Pacuare', value: 'Classe III-IV, dès 12 ans' },
    { label: 'Reventazón', value: 'Classe II-III, pour les familles' },
    { label: 'Prise en charge', value: '5 h 20-6 h 30 sur la côte' },
  ],
  it: [
    { label: 'Prezzo', value: '$99 + IVA su entrambi i fiumi' },
    { label: 'Pacuare', value: 'Classe III-IV, dai 12 anni' },
    { label: 'Reventazón', value: 'Classe II-III, per famiglie' },
    { label: 'Partenza', value: '5:20-6:30 sulla costa' },
  ],
  pt: [
    { label: 'Preço', value: '$99 + IVA nos dois rios' },
    { label: 'Pacuare', value: 'Classe III-IV, a partir de 12 anos' },
    { label: 'Reventazón', value: 'Classe II-III, para famílias' },
    { label: 'Busca', value: '5h20-6h30 na costa' },
  ],
  he: [
    { label: 'מחיר', value: '$99 + IVA בשני הנהרות' },
    { label: 'Pacuare', value: 'דרגה III-IV, מגיל 12' },
    { label: 'Reventazón', value: 'דרגה II-III, למשפחות' },
    { label: 'איסוף', value: '5:20-6:30 בחוף' },
  ],
  hi: [
    { label: 'कीमत', value: '$99 + IVA, दोनों नदियों पर' },
    { label: 'Pacuare', value: 'क्लास III-IV, 12 साल और ऊपर' },
    { label: 'Reventazón', value: 'क्लास II-III, परिवारों के लिए' },
    { label: 'पिक-अप', value: 'तट पर सुबह 5:20-6:30' },
  ],
  nl: [
    { label: 'Prijs', value: '$99 + IVA op beide rivieren' },
    { label: 'Pacuare', value: 'Klasse III-IV, vanaf 12 jaar' },
    { label: 'Reventazón', value: 'Klasse II-III, voor gezinnen' },
    { label: 'Ophalen', value: '5.20-6.30 uur aan de kust' },
  ],
};

/** Keyed by the index of the section the photo sits above. */
export const photos: Record<number, BlogPhoto> = {
  1: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Pacuareriverrafting.jpg/960px-Pacuareriverrafting.jpg',
    width: 960,
    height: 640,
    credit: 'Autentico Adventures Costa Rica, CC BY-SA 3.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Pacuareriverrafting.jpg',
    alt: {
      en: 'A raft with helmeted paddlers punching through a whitewater rapid on the Pacuare River',
      es: 'Una balsa con remeros con casco atravesando un rápido de aguas bravas en el río Pacuare',
      de: 'Ein Raft mit Paddlern in Helmen, das sich durch eine Wildwasser-Stromschnelle auf dem Pacuare kämpft',
      fr: 'Un raft avec des pagayeurs casqués qui franchit un rapide en eaux vives sur le Pacuare',
      it: 'Un gommone con pagaiatori col casco che attraversa una rapida di acqua bianca sul fiume Pacuare',
      pt: 'Um bote com remadores de capacete atravessando uma corredeira de águas brancas no rio Pacuare',
      he: 'רפסודה עם חותרים חובשי קסדות שפורצת דרך אשד מים לבנים בנהר Pacuare',
      hi: 'Pacuare नदी पर सफ़ेद पानी के एक रैपिड को पार करती, हेलमेट पहने पैडल चलाने वालों से भरी राफ़्ट',
      nl: 'Een raft met peddelaars met helmen die door een wildwaterstroomversnelling op de Pacuare breekt',
    },
  },
};
