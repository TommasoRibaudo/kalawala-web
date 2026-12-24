import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Calmest for swimming', value: 'Punta Uva and Manzanillo' },
    { label: 'Surfing', value: 'Playa Cocles' },
    { label: 'Snorkeling', value: 'Punta Uva and Manzanillo' },
    { label: 'Sunset walk', value: 'Playa Negra' },
    { label: 'Lifeguards', value: 'At Playa Cocles, 9:00 to 17:00' },
  ],
  es: [
    { label: 'Más tranquilas para nadar', value: 'Punta Uva y Manzanillo' },
    { label: 'Surf', value: 'Playa Cocles' },
    { label: 'Snorkel', value: 'Punta Uva y Manzanillo' },
    { label: 'Caminar al atardecer', value: 'Playa Negra' },
    { label: 'Guardavidas', value: 'En Playa Cocles, de 9:00 a 17:00' },
  ],
  de: [
    { label: 'Am ruhigsten zum Schwimmen', value: 'Punta Uva und Manzanillo' },
    { label: 'Surfen', value: 'Playa Cocles' },
    { label: 'Schnorcheln', value: 'Punta Uva und Manzanillo' },
    { label: 'Spaziergang bei Sonnenuntergang', value: 'Playa Negra' },
    { label: 'Rettungsschwimmer', value: 'An der Playa Cocles, von 9:00 bis 17:00 Uhr' },
  ],
  fr: [
    { label: 'Les plus calmes pour nager', value: 'Punta Uva et Manzanillo' },
    { label: 'Surf', value: 'Playa Cocles' },
    { label: 'Snorkeling', value: 'Punta Uva et Manzanillo' },
    { label: 'Balade au coucher du soleil', value: 'Playa Negra' },
    { label: 'Sauveteurs', value: 'À Playa Cocles, de 9 h à 17 h' },
  ],
  it: [
    { label: 'Le più calme per nuotare', value: 'Punta Uva e Manzanillo' },
    { label: 'Surf', value: 'Playa Cocles' },
    { label: 'Snorkeling', value: 'Punta Uva e Manzanillo' },
    { label: 'Passeggiata al tramonto', value: 'Playa Negra' },
    { label: 'Bagnini', value: 'A Playa Cocles, dalle 9:00 alle 17:00' },
  ],
  pt: [
    { label: 'As mais calmas para nadar', value: 'Punta Uva e Manzanillo' },
    { label: 'Surfe', value: 'Playa Cocles' },
    { label: 'Snorkel', value: 'Punta Uva e Manzanillo' },
    { label: 'Passeio ao pôr do sol', value: 'Playa Negra' },
    { label: 'Salva-vidas', value: 'Na Playa Cocles, das 9h às 17h' },
  ],
  he: [
    { label: 'הכי רגועים לשחייה', value: 'פונטה אובה ומנזנייו' },
    { label: 'גלישה', value: 'פלאיה קוקלס' },
    { label: 'שנורקלינג', value: 'פונטה אובה ומנזנייו' },
    { label: 'טיול שקיעה', value: 'פלאיה נגרה' },
    { label: 'מצילים', value: 'בפלאיה קוקלס, בין 9:00 ל-17:00' },
  ],
  hi: [
    { label: 'तैराकी के लिए सबसे शांत', value: 'पुंता उवा और मंज़ानियो' },
    { label: 'सर्फ़िंग', value: 'प्लाया कोकलेस' },
    { label: 'स्नॉर्कलिंग', value: 'पुंता उवा और मंज़ानियो' },
    { label: 'सूर्यास्त की सैर', value: 'प्लाया नेग्रा' },
    { label: 'लाइफ़गार्ड', value: 'प्लाया कोकलेस में, सुबह 9:00 से शाम 5:00 बजे तक' },
  ],
  nl: [
    { label: 'Het rustigst om te zwemmen', value: 'Punta Uva en Manzanillo' },
    { label: 'Surfen', value: 'Playa Cocles' },
    { label: 'Snorkelen', value: 'Punta Uva en Manzanillo' },
    { label: 'Wandeling bij zonsondergang', value: 'Playa Negra' },
    { label: 'Strandwachten', value: 'Op Playa Cocles, van 9:00 tot 17:00 uur' },
  ],
};

export const photos: Record<string, BlogPhoto> = {
  playaNegra: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Playa_Negra%2C_Puerto_Viejo.jpg/960px-Playa_Negra%2C_Puerto_Viejo.jpg',
    width: 960,
    height: 720,
    credit: 'Jsfouche, CC BY-SA 3.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Playa_Negra,_Puerto_Viejo.jpg',
    alt: {
      en: 'Black sand and a calm sea at Playa Negra, Puerto Viejo',
      es: 'Arena negra y mar tranquilo en Playa Negra, Puerto Viejo',
      de: 'Schwarzer Sand und ruhiges Meer an der Playa Negra in Puerto Viejo',
      fr: 'Sable noir et mer calme à Playa Negra, Puerto Viejo',
      it: 'Sabbia nera e mare calmo a Playa Negra, Puerto Viejo',
      pt: 'Areia negra e mar calmo na Playa Negra, Puerto Viejo',
      he: 'חול שחור וים רגוע בפלאיה נגרה, פוארטו ויאחו',
      hi: 'प्लाया नेग्रा, प्वेर्तो विएखो की काली रेत और शांत समुद्र',
      nl: 'Zwart zand en een kalme zee bij Playa Negra, Puerto Viejo',
    },
  },
  puntaUva: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Playa_de_Punta_Uva%2C_Costa_Rica.jpg/960px-Playa_de_Punta_Uva%2C_Costa_Rica.jpg',
    width: 960,
    height: 720,
    credit: 'Jaimedelamata, CC BY-SA 3.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Playa_de_Punta_Uva,_Costa_Rica.jpg',
    alt: {
      en: 'Small waves on the sand at Punta Uva, with palms along the shore',
      es: 'Olas pequeñas sobre la arena en Punta Uva, con palmeras en la orilla',
      de: 'Kleine Wellen am Sandstrand von Punta Uva, mit Palmen am Ufer',
      fr: 'Petites vagues sur le sable de Punta Uva, bordé de palmiers',
      it: 'Piccole onde sulla sabbia di Punta Uva, con palme lungo la riva',
      pt: 'Pequenas ondas na areia de Punta Uva, com palmeiras na margem',
      he: 'גלים קטנים על החול בפונטה אובה, עם דקלים לאורך החוף',
      hi: 'पुंता उवा की रेत पर छोटी लहरें, किनारे पर ताड़ के पेड़',
      nl: 'Kleine golven op het zand van Punta Uva, met palmen langs de kust',
    },
  },
};

/** Photos shown after the beach at that index in the beach-by-beach list. */
export const beachPhotos: Record<number, BlogPhoto> = {
  0: photos.playaNegra,
  3: photos.puntaUva,
};
