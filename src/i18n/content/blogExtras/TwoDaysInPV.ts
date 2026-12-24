import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'How long', value: '2 days and 1 night' },
    { label: 'Day 1', value: 'Quad ride to Punta Uva, then kayaking' },
    { label: 'Evening', value: 'Dinner at Café Viejo, then Salsa Brava' },
    { label: 'Day 2', value: 'Walk the path to Cocles, then drive back' },
  ],
  es: [
    { label: 'Duración', value: '2 días y 1 noche' },
    { label: 'Día 1', value: 'Cuadraciclo hasta Punta Uva y luego kayak' },
    { label: 'Noche', value: 'Cena en Café Viejo y luego Salsa Brava' },
    { label: 'Día 2', value: 'Caminar el sendero a Cocles y regresar' },
  ],
  de: [
    { label: 'Dauer', value: '2 Tage und 1 Nacht' },
    { label: 'Tag 1', value: 'Mit dem Quad nach Punta Uva, dann Kajakfahren' },
    { label: 'Abend', value: 'Abendessen im Café Viejo, danach in die Salsa Brava' },
    { label: 'Tag 2', value: 'Zu Fuß auf dem Weg nach Cocles, dann die Rückfahrt' },
  ],
  fr: [
    { label: 'Durée', value: '2 jours et 1 nuit' },
    { label: 'Jour 1', value: 'En quad jusqu\'à Punta Uva, puis du kayak' },
    { label: 'Soirée', value: 'Dîner au Café Viejo, puis le Salsa Brava' },
    { label: 'Jour 2', value: 'Le sentier à pied jusqu\'à Cocles, puis la route du retour' },
  ],
  it: [
    { label: 'Durata', value: '2 giorni e 1 notte' },
    { label: 'Giorno 1', value: 'In quad fino a Punta Uva, poi kayak' },
    { label: 'Sera', value: 'Cena al Café Viejo, poi il Salsa Brava' },
    { label: 'Giorno 2', value: 'A piedi sul sentiero per Cocles, poi il viaggio di ritorno' },
  ],
  pt: [
    { label: 'Duração', value: '2 dias e 1 noite' },
    { label: 'Dia 1', value: 'De quad até Punta Uva, depois caiaque' },
    { label: 'Noite', value: 'Jantar no Café Viejo, depois o Salsa Brava' },
    { label: 'Dia 2', value: 'A pé pelo trilho até Cocles, depois a viagem de regresso' },
  ],
  he: [
    { label: 'משך', value: 'יומיים ולילה אחד' },
    { label: 'יום 1', value: 'קוואד לפונטה אובה, ואחר כך קיאקים' },
    { label: 'ערב', value: 'ארוחת ערב ב-Café Viejo, ואחר כך Salsa Brava' },
    { label: 'יום 2', value: 'הליכה בשביל לקוקלס, ואז נסיעה חזרה' },
  ],
  hi: [
    { label: 'अवधि', value: '2 दिन और 1 रात' },
    { label: 'दिन 1', value: 'क्वाड से पुंटा उवा, फिर कयाकिंग' },
    { label: 'शाम', value: 'Café Viejo में डिनर, फिर Salsa Brava' },
    { label: 'दिन 2', value: 'पैदल रास्ते से कॉक्लेस, फिर गाड़ी से वापसी' },
  ],
  nl: [
    { label: 'Duur', value: '2 dagen en 1 nacht' },
    { label: 'Dag 1', value: 'Met de quad naar Punta Uva, daarna kajakken' },
    { label: 'Avond', value: 'Eten bij Café Viejo, daarna naar Salsa Brava' },
    { label: 'Dag 2', value: 'Over het pad naar Cocles lopen, daarna terugrijden' },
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
