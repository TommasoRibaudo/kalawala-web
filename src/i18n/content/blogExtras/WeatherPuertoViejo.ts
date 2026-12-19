import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Daytime highs', value: '27-29°C all year' },
    { label: 'Sea', value: 'Around 28-29°C every month' },
    { label: 'Driest', value: 'September and October' },
    { label: 'Wettest', value: 'November–December, May–June' },
  ],
  es: [
    { label: 'Máximas', value: '27-29°C todo el año' },
    { label: 'Mar', value: 'Unos 28-29°C cualquier mes' },
    { label: 'Más secos', value: 'Septiembre y octubre' },
    { label: 'Más lluviosos', value: 'Noviembre–diciembre, mayo–junio' },
  ],
  de: [
    { label: 'Tagsüber', value: '27-29°C das ganze Jahr' },
    { label: 'Meer', value: 'Rund 28-29°C in jedem Monat' },
    { label: 'Am trockensten', value: 'September und Oktober' },
    { label: 'Am nassesten', value: 'November–Dezember, Mai–Juni' },
  ],
  fr: [
    { label: 'En journée', value: "27-29°C toute l'année" },
    { label: 'Mer', value: 'Environ 28-29°C chaque mois' },
    { label: 'Plus secs', value: 'Septembre et octobre' },
    { label: 'Plus pluvieux', value: 'Novembre–décembre, mai–juin' },
  ],
  it: [
    { label: 'Massime', value: "27-29°C tutto l'anno" },
    { label: 'Mare', value: 'Intorno ai 28-29°C ogni mese' },
    { label: 'Più asciutti', value: 'Settembre e ottobre' },
    { label: 'Più piovosi', value: 'Novembre–dicembre, maggio–giugno' },
  ],
  pt: [
    { label: 'Máximas', value: '27-29°C o ano todo' },
    { label: 'Mar', value: 'Cerca de 28-29°C em qualquer mês' },
    { label: 'Mais secos', value: 'Setembro e outubro' },
    { label: 'Mais chuvosos', value: 'Novembro–dezembro, maio–junho' },
  ],
  he: [
    { label: 'מקסימום יומי', value: '27-29°C כל השנה' },
    { label: 'ים', value: 'סביב 28-29°C בכל חודש' },
    { label: 'הכי יבשים', value: 'ספטמבר ואוקטובר' },
    { label: 'הכי גשומים', value: 'נובמבר–דצמבר, מאי–יוני' },
  ],
  hi: [
    { label: 'दिन का तापमान', value: 'साल भर 27-29°C' },
    { label: 'समुद्र', value: 'हर महीने लगभग 28-29°C' },
    { label: 'सबसे सूखे', value: 'सितंबर और अक्टूबर' },
    { label: 'सबसे ज़्यादा बारिश', value: 'नवंबर–दिसंबर, मई–जून' },
  ],
  nl: [
    { label: 'Overdag', value: '27-29°C het hele jaar' },
    { label: 'Zee', value: 'Rond 28-29°C elke maand' },
    { label: 'Droogst', value: 'September en oktober' },
    { label: 'Natst', value: 'November–december, mei–juni' },
  ],
};

export const photos: Record<string, BlogPhoto> = {
  calmSea: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Puerto_Viejo_%287%29.jpg/960px-Puerto_Viejo_%287%29.jpg',
    width: 960,
    height: 574,
    credit: 'Ben Kucinski, CC BY 2.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Puerto_Viejo_(7).jpg',
    alt: {
      en: 'Sunny sky over a quiet beach and jungle in Puerto Viejo',
      es: 'Cielo soleado sobre una playa tranquila y la selva en Puerto Viejo',
      de: 'Sonniger Himmel über einem ruhigen Strand und Dschungel in Puerto Viejo',
      fr: 'Ciel ensoleillé sur une plage tranquille et la jungle à Puerto Viejo',
      it: 'Cielo di sole su una spiaggia tranquilla e la giungla a Puerto Viejo',
      pt: 'Céu de sol sobre uma praia tranquila e a selva em Puerto Viejo',
      he: 'שמיים שמשיים מעל חוף שקט וג\'ונגל בפוארטו ויאחו',
      hi: 'प्वेर्तो विएखो में शांत समुद्र तट और जंगल के ऊपर धूप वाला आसमान',
      nl: 'Zonnige lucht boven een rustig strand en jungle in Puerto Viejo',
    },
  },
  rain: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Beach_at_Puerto_Viejo_de_Talamanca.jpg/960px-Beach_at_Puerto_Viejo_de_Talamanca.jpg',
    width: 960,
    height: 575,
    credit: 'Aude, CC BY-SA 4.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Beach_at_Puerto_Viejo_de_Talamanca.jpg',
    alt: {
      en: 'Rain clouds over the beach and a fishing boat in Puerto Viejo',
      es: 'Nubes de lluvia sobre la playa y un bote de pesca en Puerto Viejo',
      de: 'Regenwolken über dem Strand und einem Fischerboot in Puerto Viejo',
      fr: 'Nuages de pluie au-dessus de la plage et d\'un bateau de pêche à Puerto Viejo',
      it: 'Nuvole di pioggia sulla spiaggia e una barca da pesca a Puerto Viejo',
      pt: 'Nuvens de chuva sobre a praia e um barco de pesca em Puerto Viejo',
      he: 'ענני גשם מעל החוף וסירת דייגים בפוארטו ויאחו',
      hi: 'प्वेर्तो विएखो में समुद्र तट और मछली पकड़ने वाली नाव के ऊपर बारिश के बादल',
      nl: 'Regenwolken boven het strand en een vissersboot in Puerto Viejo',
    },
  },
};
