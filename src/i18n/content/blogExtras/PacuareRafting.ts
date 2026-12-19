import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Price', value: '$99 per person + 13% IVA' },
    { label: 'Duration', value: 'The whole day' },
    { label: 'Rapids', value: 'Class III-IV' },
    { label: 'Minimum age', value: '12' },
    { label: 'Pick-up', value: '5:20-6:30 a.m. on the coast' },
  ],
  es: [
    { label: 'Precio', value: '$99 por persona + 13 % de IVA' },
    { label: 'Duración', value: 'El día entero' },
    { label: 'Rápidos', value: 'Clase III-IV' },
    { label: 'Edad mínima', value: '12 años' },
    { label: 'Recogida', value: '5:20-6:30 a. m. en la costa' },
  ],
  de: [
    { label: 'Preis', value: '$99 pro Person + 13 % IVA' },
    { label: 'Dauer', value: 'Den ganzen Tag' },
    { label: 'Stromschnellen', value: 'Klasse III-IV' },
    { label: 'Mindestalter', value: '12 Jahre' },
    { label: 'Abholung', value: '5:20-6:30 Uhr an der Küste' },
  ],
  fr: [
    { label: 'Prix', value: '$99 par personne + 13 % d’IVA' },
    { label: 'Durée', value: 'Toute la journée' },
    { label: 'Rapides', value: 'Classe III-IV' },
    { label: 'Âge minimum', value: '12 ans' },
    { label: 'Prise en charge', value: '5 h 20-6 h 30 sur la côte' },
  ],
  it: [
    { label: 'Prezzo', value: '$99 a persona + 13% di IVA' },
    { label: 'Durata', value: 'Tutto il giorno' },
    { label: 'Rapide', value: 'Classe III-IV' },
    { label: 'Età minima', value: '12 anni' },
    { label: 'Partenza', value: '5:20-6:30 sulla costa' },
  ],
  pt: [
    { label: 'Preço', value: '$99 por pessoa + 13% de IVA' },
    { label: 'Duração', value: 'O dia inteiro' },
    { label: 'Corredeiras', value: 'Classe III-IV' },
    { label: 'Idade mínima', value: '12 anos' },
    { label: 'Busca', value: '5h20-6h30 na costa' },
  ],
  he: [
    { label: 'מחיר', value: '$99 לאדם + 13% IVA' },
    { label: 'משך', value: 'כל היום' },
    { label: 'אשדות', value: 'דרגה III-IV' },
    { label: 'גיל מינימלי', value: '12' },
    { label: 'איסוף', value: '5:20-6:30 בחוף' },
  ],
  hi: [
    { label: 'कीमत', value: '$99 प्रति व्यक्ति + 13% IVA' },
    { label: 'अवधि', value: 'पूरा दिन' },
    { label: 'रैपिड्स', value: 'क्लास III-IV' },
    { label: 'न्यूनतम उम्र', value: '12 साल' },
    { label: 'पिक-अप', value: 'तट पर सुबह 5:20-6:30' },
  ],
  nl: [
    { label: 'Prijs', value: '$99 per persoon + 13% IVA' },
    { label: 'Duur', value: 'De hele dag' },
    { label: 'Stroomversnellingen', value: 'Klasse III-IV' },
    { label: 'Minimumleeftijd', value: '12 jaar' },
    { label: 'Ophalen', value: '5.20-6.30 uur aan de kust' },
  ],
};

/** Keyed by the index of the section the photo sits above. */
export const photos: Record<number, BlogPhoto> = {
  2: {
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
