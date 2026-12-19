import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Best months', value: 'September and October, when the sea is calmest' },
    { label: 'Also fairly dry', value: 'February to April, with the odd rainy day' },
    { label: 'Rainiest months', value: 'November and December, and May to June' },
  ],
  es: [
    { label: 'Mejores meses', value: 'Septiembre y octubre, con el mar más tranquilo' },
    { label: 'También bastante secos', value: 'De febrero a abril, aunque a veces llueve' },
    { label: 'Meses más lluviosos', value: 'Noviembre y diciembre, y de mayo a junio' },
  ],
  de: [
    { label: 'Beste Monate', value: 'September und Oktober, wenn das Meer am ruhigsten ist' },
    { label: 'Auch recht trocken', value: 'Februar bis April, mit dem einen oder anderen Regentag' },
    { label: 'Regenreichste Monate', value: 'November und Dezember sowie Mai bis Juni' },
  ],
  fr: [
    { label: 'Meilleurs mois', value: 'Septembre et octobre, quand la mer est la plus calme' },
    { label: 'Assez sec aussi', value: 'De février à avril, avec quelques jours de pluie' },
    { label: 'Mois les plus pluvieux', value: 'Novembre et décembre, puis de mai à juin' },
  ],
  it: [
    { label: 'Mesi migliori', value: 'Settembre e ottobre, quando il mare è più calmo' },
    { label: 'Anche piuttosto secchi', value: 'Da febbraio ad aprile, con qualche giorno di pioggia' },
    { label: 'Mesi più piovosi', value: 'Novembre e dicembre, e da maggio a giugno' },
  ],
  pt: [
    { label: 'Melhores meses', value: 'Setembro e outubro, quando o mar está mais calmo' },
    { label: 'Também bastante secos', value: 'De fevereiro a abril, com um ou outro dia de chuva' },
    { label: 'Meses mais chuvosos', value: 'Novembro e dezembro, e de maio a junho' },
  ],
  he: [
    { label: 'החודשים הטובים ביותר', value: 'ספטמבר ואוקטובר, כשהים הכי רגוע' },
    { label: 'גם די יבשים', value: 'פברואר עד אפריל, עם יום גשום פה ושם' },
    { label: 'החודשים הגשומים ביותר', value: 'נובמבר ודצמבר, וגם מאי עד יוני' },
  ],
  hi: [
    { label: 'सबसे अच्छे महीने', value: 'सितंबर और अक्टूबर, जब समुद्र सबसे शांत रहता है' },
    { label: 'ये भी काफ़ी सूखे', value: 'फरवरी से अप्रैल, बीच-बीच में कभी बारिश का दिन' },
    { label: 'सबसे ज़्यादा बारिश वाले महीने', value: 'नवंबर और दिसंबर, और मई से जून' },
  ],
  nl: [
    { label: 'Beste maanden', value: 'September en oktober, als de zee het kalmst is' },
    { label: 'Ook vrij droog', value: 'Februari tot april, met af en toe een regendag' },
    { label: 'Natste maanden', value: 'November en december, en mei tot juni' },
  ],
};

export const photos: Record<string, BlogPhoto> = {
  calmSea: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Playa_de_Manzanillo%2C_Costa_Rica.jpg/960px-Playa_de_Manzanillo%2C_Costa_Rica.jpg',
    width: 960,
    height: 720,
    credit: 'Jaimedelamata, CC BY-SA 3.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Playa_de_Manzanillo,_Costa_Rica.jpg',
    alt: {
      en: 'Sunny day and a calm sea on the beach at Manzanillo, south of Puerto Viejo',
      es: 'Día soleado y mar en calma en la playa de Manzanillo, al sur de Puerto Viejo',
      de: 'Sonniger Tag und ruhiges Meer am Strand von Manzanillo, südlich von Puerto Viejo',
      fr: 'Journée ensoleillée et mer calme sur la plage de Manzanillo, au sud de Puerto Viejo',
      it: 'Giornata di sole e mare calmo sulla spiaggia di Manzanillo, a sud di Puerto Viejo',
      pt: 'Dia de sol e mar calmo na praia de Manzanillo, a sul de Puerto Viejo',
      he: 'יום שמשי וים שקט בחוף מנסניו, דרומית לפוארטו ויחו',
      hi: 'प्वेर्तो वियेहो के दक्षिण में मानसानियो के समुद्र तट पर धूप वाला दिन और शांत समुद्र',
      nl: 'Zonnige dag en een kalme zee op het strand van Manzanillo, ten zuiden van Puerto Viejo',
    },
  },
  greySky: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Lim%C3%B3n_Province%2C_Puerto_Viejo_de_Talamanca%2C_Costa_Rica_-_panoramio_%286%29.jpg/960px-Lim%C3%B3n_Province%2C_Puerto_Viejo_de_Talamanca%2C_Costa_Rica_-_panoramio_%286%29.jpg',
    width: 960,
    height: 720,
    credit: 'hh oldman, CC BY 3.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Lim%C3%B3n_Province,_Puerto_Viejo_de_Talamanca,_Costa_Rica_-_panoramio_(6).jpg',
    alt: {
      en: 'Grey sky and choppy sea on the beach at Puerto Viejo',
      es: 'Cielo gris y mar picado en la playa de Puerto Viejo',
      de: 'Grauer Himmel und unruhiges Meer am Strand von Puerto Viejo',
      fr: 'Ciel gris et mer agitée sur la plage de Puerto Viejo',
      it: 'Cielo grigio e mare mosso sulla spiaggia di Puerto Viejo',
      pt: 'Céu cinzento e mar agitado na praia de Puerto Viejo',
      he: 'שמיים אפורים וים גועש בחוף של פוארטו ויחו',
      hi: 'प्वेर्तो वियेहो के समुद्र तट पर धूसर आसमान और उथल-पुथल वाला समुद्र',
      nl: 'Grijze lucht en woelige zee op het strand van Puerto Viejo',
    },
  },
};
