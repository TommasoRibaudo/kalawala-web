import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Best months', value: 'September and October' },
    { label: 'Mostly dry', value: 'February to April, with surprises' },
    { label: 'Wetter months', value: 'November–December, May–June' },
    { label: 'Calm sea', value: 'Most reliable in Sept–Oct' },
  ],
  es: [
    { label: 'Mejores meses', value: 'Septiembre y octubre' },
    { label: 'Casi seco', value: 'Febrero a abril, con sorpresas' },
    { label: 'Más lluviosos', value: 'Noviembre–diciembre, mayo–junio' },
    { label: 'Mar en calma', value: 'Lo más seguro, sept.–oct.' },
  ],
  de: [
    { label: 'Beste Monate', value: 'September und Oktober' },
    { label: 'Meist trocken', value: 'Februar bis April, mit Überraschungen' },
    { label: 'Nassere Monate', value: 'November–Dezember, Mai–Juni' },
    { label: 'Ruhiges Meer', value: 'Am verlässlichsten Sept.–Okt.' },
  ],
  fr: [
    { label: 'Meilleurs mois', value: 'Septembre et octobre' },
    { label: 'Plutôt sec', value: 'Février à avril, avec des surprises' },
    { label: 'Plus humides', value: 'Novembre–décembre, mai–juin' },
    { label: 'Mer calme', value: 'Le plus sûr en sept.–oct.' },
  ],
  it: [
    { label: 'Mesi migliori', value: 'Settembre e ottobre' },
    { label: 'Quasi asciutto', value: 'Da febbraio ad aprile, con sorprese' },
    { label: 'Mesi più piovosi', value: 'Novembre–dicembre, maggio–giugno' },
    { label: 'Mare calmo', value: 'Più affidabile a sett.–ott.' },
  ],
  pt: [
    { label: 'Melhores meses', value: 'Setembro e outubro' },
    { label: 'Quase seco', value: 'Fevereiro a abril, com surpresas' },
    { label: 'Mais chuvosos', value: 'Novembro–dezembro, maio–junho' },
    { label: 'Mar calmo', value: 'Mais garantido em set.–out.' },
  ],
  he: [
    { label: 'החודשים הטובים', value: 'ספטמבר ואוקטובר' },
    { label: 'בעיקר יבש', value: 'פברואר עד אפריל, עם הפתעות' },
    { label: 'חודשים גשומים', value: 'נובמבר–דצמבר, מאי–יוני' },
    { label: 'ים שקט', value: 'הכי אמין בספטמבר–אוקטובר' },
  ],
  hi: [
    { label: 'सबसे अच्छे महीने', value: 'सितंबर और अक्टूबर' },
    { label: 'ज़्यादातर सूखा', value: 'फरवरी से अप्रैल, कभी-कभी बारिश' },
    { label: 'ज़्यादा बारिश', value: 'नवंबर–दिसंबर, मई–जून' },
    { label: 'शांत समुद्र', value: 'सितंबर–अक्टूबर में सबसे भरोसेमंद' },
  ],
  nl: [
    { label: 'Beste maanden', value: 'September en oktober' },
    { label: 'Grotendeels droog', value: 'Februari tot april, met verrassingen' },
    { label: 'Nattere maanden', value: 'November–december, mei–juni' },
    { label: 'Kalme zee', value: 'Het betrouwbaarst in sept.–okt.' },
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
