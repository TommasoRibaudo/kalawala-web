import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Time needed', value: '2 days, 1 night' },
    { label: 'Day 1', value: 'Quad to Punta Uva, kayaks' },
    { label: 'Evening', value: 'Café Viejo, then Salsa Brava' },
    { label: 'Day 2', value: 'Path to Cocles, drive back' },
  ],
  es: [
    { label: 'Tiempo', value: '2 días y 1 noche' },
    { label: 'Día 1', value: 'Cuadraciclo a Punta Uva, kayak' },
    { label: 'Noche', value: 'Café Viejo y luego Salsa Brava' },
    { label: 'Día 2', value: 'Sendero a Cocles y regreso' },
  ],
  de: [
    { label: 'Zeitbedarf', value: '2 Tage, 1 Nacht' },
    { label: 'Tag 1', value: 'Mit dem Quad nach Punta Uva, Kajaks' },
    { label: 'Abend', value: 'Café Viejo, dann Salsa Brava' },
    { label: 'Tag 2', value: 'Weg nach Cocles, Rückfahrt' },
  ],
  fr: [
    { label: 'Durée', value: '2 jours, 1 nuit' },
    { label: 'Jour 1', value: 'Quad jusqu\'à Punta Uva, kayak' },
    { label: 'Soirée', value: 'Café Viejo, puis Salsa Brava' },
    { label: 'Jour 2', value: 'Sentier de Cocles, retour' },
  ],
  it: [
    { label: 'Durata', value: '2 giorni, 1 notte' },
    { label: 'Giorno 1', value: 'Quad fino a Punta Uva, kayak' },
    { label: 'Sera', value: 'Café Viejo, poi Salsa Brava' },
    { label: 'Giorno 2', value: 'Sentiero per Cocles, rientro' },
  ],
  pt: [
    { label: 'Duração', value: '2 dias, 1 noite' },
    { label: 'Dia 1', value: 'Quadriciclo até Punta Uva, caiaques' },
    { label: 'Noite', value: 'Café Viejo, depois Salsa Brava' },
    { label: 'Dia 2', value: 'Trilho até Cocles, regresso' },
  ],
  he: [
    { label: 'משך', value: 'יומיים ולילה אחד' },
    { label: 'יום 1', value: 'קוואד לפונטה אובה, קיאקים' },
    { label: 'ערב', value: 'Café Viejo ואחר כך Salsa Brava' },
    { label: 'יום 2', value: 'השביל לקוקלס ונסיעה חזרה' },
  ],
  hi: [
    { label: 'समय', value: '2 दिन, 1 रात' },
    { label: 'पहला दिन', value: 'क्वाड से पुंटा उवा, कयाक' },
    { label: 'शाम', value: 'Café Viejo, फिर Salsa Brava' },
    { label: 'दूसरा दिन', value: 'कॉक्लेस का रास्ता, वापसी' },
  ],
  nl: [
    { label: 'Tijd nodig', value: '2 dagen, 1 nacht' },
    { label: 'Dag 1', value: 'Per quad naar Punta Uva, kajakken' },
    { label: 'Avond', value: 'Café Viejo, daarna Salsa Brava' },
    { label: 'Dag 2', value: 'Pad naar Cocles, terugrit' },
  ],
};

export const photos: Record<string, BlogPhoto> = {
  puntaUva: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Playa_de_Punta_Uva%2C_Costa_Rica.jpg/960px-Playa_de_Punta_Uva%2C_Costa_Rica.jpg',
    width: 960,
    height: 720,
    credit: 'Jaimedelamata, CC BY-SA 3.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Playa_de_Punta_Uva,_Costa_Rica.jpg',
    alt: {
      en: 'Palm trees and turquoise water on the beach at Punta Uva',
      es: 'Palmeras y agua turquesa en la playa de Punta Uva',
      de: 'Palmen und türkisfarbenes Wasser am Strand von Punta Uva',
      fr: 'Palmiers et eau turquoise sur la plage de Punta Uva',
      it: 'Palme e acqua turchese sulla spiaggia di Punta Uva',
      pt: 'Palmeiras e água turquesa na praia de Punta Uva',
      he: 'עצי דקל ומים בצבע טורקיז בחוף פונטה אובה',
      hi: 'पुंटा उवा के समुद्र तट पर ताड़ के पेड़ और फ़िरोज़ी पानी',
      nl: 'Palmbomen en turquoise water op het strand van Punta Uva',
    },
  },
  town: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Sunset_clouds_over_the_Caribbean_Sea_and_a_wrecked_boat_at_Puerto_Viejo_de_Talamanca%2C_Costa_Rica.jpg/960px-Sunset_clouds_over_the_Caribbean_Sea_and_a_wrecked_boat_at_Puerto_Viejo_de_Talamanca%2C_Costa_Rica.jpg',
    width: 960,
    height: 720,
    credit: 'Z3lvs, CC0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Sunset_clouds_over_the_Caribbean_Sea_and_a_wrecked_boat_at_Puerto_Viejo_de_Talamanca,_Costa_Rica.jpg',
    alt: {
      en: 'Sunset over the sea and the old shipwreck off the beach in Puerto Viejo town',
      es: 'Atardecer sobre el mar y el viejo barco encallado frente a la playa del pueblo de Puerto Viejo',
      de: 'Sonnenuntergang über dem Meer und dem alten Schiffswrack vor dem Strand von Puerto Viejo',
      fr: 'Coucher de soleil sur la mer et la vieille épave au large de la plage de Puerto Viejo',
      it: 'Tramonto sul mare e il vecchio relitto davanti alla spiaggia del paese di Puerto Viejo',
      pt: 'Pôr do sol sobre o mar e o velho barco naufragado em frente à praia de Puerto Viejo',
      he: 'שקיעה מעל הים והספינה הטרופה מול החוף בעיירה פוארטו ויחו',
      hi: 'प्वेर्तो वियेहो कस्बे के समुद्र तट के पास समुद्र पर सूर्यास्त और पुराना टूटा जहाज़',
      nl: 'Zonsondergang boven zee en het oude scheepswrak voor het strand van Puerto Viejo',
    },
  },
};
