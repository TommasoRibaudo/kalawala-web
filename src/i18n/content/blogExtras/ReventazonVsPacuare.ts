import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Price', value: '$99 + IVA per person, on either river' },
    { label: 'Pacuare', value: 'Bigger rapids (class III–IV), ages 12 and up' },
    { label: 'Reventazón', value: 'Gentler rapids (class II–III), good for families' },
    { label: 'Pick-up', value: 'Between 5:20 and 6:30 a.m., along the coast' },
  ],
  es: [
    { label: 'Precio', value: '$99 + IVA por persona, en cualquiera de los dos ríos' },
    { label: 'Pacuare', value: 'Rápidos más fuertes (clase III–IV), desde 12 años' },
    { label: 'Reventazón', value: 'Rápidos más suaves (clase II–III), ideal para familias' },
    { label: 'Recogida', value: 'Entre las 5:20 y las 6:30 a. m., en la costa' },
  ],
  de: [
    { label: 'Preis', value: '$99 + IVA pro Person, auf beiden Flüssen' },
    { label: 'Pacuare', value: 'Größere Stromschnellen (Klasse III–IV), ab 12 Jahren' },
    { label: 'Reventazón', value: 'Sanftere Stromschnellen (Klasse II–III), gut für Familien' },
    { label: 'Abholung', value: 'Zwischen 5:20 und 6:30 Uhr, entlang der Küste' },
  ],
  fr: [
    { label: 'Prix', value: '$99 + IVA par personne, sur l’une ou l’autre rivière' },
    { label: 'Pacuare', value: 'Rapides plus forts (classe III–IV), dès 12 ans' },
    { label: 'Reventazón', value: 'Rapides plus doux (classe II–III), idéal en famille' },
    { label: 'Prise en charge', value: 'Entre 5 h 20 et 6 h 30, le long de la côte' },
  ],
  it: [
    { label: 'Prezzo', value: '$99 + IVA a persona, su entrambi i fiumi' },
    { label: 'Pacuare', value: 'Rapide più impegnative (classe III–IV), dai 12 anni' },
    { label: 'Reventazón', value: 'Rapide più tranquille (classe II–III), adatto alle famiglie' },
    { label: 'Partenza', value: 'Tra le 5:20 e le 6:30, lungo la costa' },
  ],
  pt: [
    { label: 'Preço', value: '$99 + IVA por pessoa, em qualquer um dos dois rios' },
    { label: 'Pacuare', value: 'Corredeiras mais fortes (classe III–IV), a partir de 12 anos' },
    { label: 'Reventazón', value: 'Corredeiras mais tranquilas (classe II–III), bom para famílias' },
    { label: 'Busca', value: 'Entre 5h20 e 6h30, ao longo da costa' },
  ],
  he: [
    { label: 'מחיר', value: '$99 + IVA לאדם, בכל אחד משני הנהרות' },
    { label: 'Pacuare', value: 'אשדות חזקים יותר (דרגה III–IV), מגיל 12' },
    { label: 'Reventazón', value: 'אשדות עדינים יותר (דרגה II–III), מתאים למשפחות' },
    { label: 'איסוף', value: 'בין 5:20 ל-6:30 בבוקר, לאורך החוף' },
  ],
  hi: [
    { label: 'कीमत', value: '$99 + IVA प्रति व्यक्ति, दोनों में से किसी भी नदी पर' },
    { label: 'Pacuare', value: 'ज़्यादा तेज़ रैपिड्स (क्लास III–IV), 12 साल और उससे ऊपर' },
    { label: 'Reventazón', value: 'हल्के रैपिड्स (क्लास II–III), परिवारों के लिए अच्छी' },
    { label: 'पिक-अप', value: 'सुबह 5:20 से 6:30 के बीच, तट के किनारे' },
  ],
  nl: [
    { label: 'Prijs', value: '$99 + IVA per persoon, op allebei de rivieren' },
    { label: 'Pacuare', value: 'Grotere stroomversnellingen (klasse III–IV), vanaf 12 jaar' },
    { label: 'Reventazón', value: 'Rustigere stroomversnellingen (klasse II–III), goed voor gezinnen' },
    { label: 'Ophalen', value: 'Tussen 5.20 en 6.30 uur, langs de kust' },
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
