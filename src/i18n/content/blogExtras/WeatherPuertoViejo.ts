import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Daytime highs', value: '27–29°C all year' },
    { label: 'Sea temperature', value: 'About 28–29°C every month' },
    { label: 'Driest months', value: 'September and October' },
    { label: 'Rainiest months', value: 'November and December, and May to June' },
  ],
  es: [
    { label: 'Máximas de día', value: '27–29°C todo el año' },
    { label: 'Temperatura del mar', value: 'Unos 28–29°C cualquier mes' },
    { label: 'Meses más secos', value: 'Septiembre y octubre' },
    { label: 'Meses más lluviosos', value: 'Noviembre y diciembre, y de mayo a junio' },
  ],
  de: [
    { label: 'Tageshöchstwerte', value: '27–29°C das ganze Jahr' },
    { label: 'Wassertemperatur', value: 'Rund 28–29°C in jedem Monat' },
    { label: 'Trockenste Monate', value: 'September und Oktober' },
    { label: 'Regenreichste Monate', value: 'November und Dezember sowie Mai bis Juni' },
  ],
  fr: [
    { label: 'Maximales en journée', value: '27–29°C toute l\'année' },
    { label: 'Température de la mer', value: 'Autour de 28–29°C chaque mois' },
    { label: 'Mois les plus secs', value: 'Septembre et octobre' },
    { label: 'Mois les plus pluvieux', value: 'Novembre et décembre, puis de mai à juin' },
  ],
  it: [
    { label: 'Massime di giorno', value: '27–29°C tutto l\'anno' },
    { label: 'Temperatura del mare', value: 'Intorno ai 28–29°C ogni mese' },
    { label: 'Mesi più secchi', value: 'Settembre e ottobre' },
    { label: 'Mesi più piovosi', value: 'Novembre e dicembre, e da maggio a giugno' },
  ],
  pt: [
    { label: 'Máximas durante o dia', value: '27–29°C o ano todo' },
    { label: 'Temperatura do mar', value: 'Em torno de 28–29°C em qualquer mês' },
    { label: 'Meses mais secos', value: 'Setembro e outubro' },
    { label: 'Meses mais chuvosos', value: 'Novembro e dezembro, e de maio a junho' },
  ],
  he: [
    { label: 'טמפרטורות מקסימום ביום', value: '27–29°C כל השנה' },
    { label: 'טמפרטורת הים', value: 'בערך 28–29°C בכל חודש' },
    { label: 'החודשים היבשים ביותר', value: 'ספטמבר ואוקטובר' },
    { label: 'החודשים הגשומים ביותר', value: 'נובמבר ודצמבר, וגם מאי עד יוני' },
  ],
  hi: [
    { label: 'दिन का अधिकतम तापमान', value: 'साल भर 27–29°C' },
    { label: 'समुद्र का तापमान', value: 'हर महीने लगभग 28–29°C' },
    { label: 'सबसे सूखे महीने', value: 'सितंबर और अक्टूबर' },
    { label: 'सबसे ज़्यादा बारिश वाले महीने', value: 'नवंबर और दिसंबर, और मई से जून' },
  ],
  nl: [
    { label: 'Maximumtemperatuur overdag', value: 'Het hele jaar 27–29°C' },
    { label: 'Temperatuur van de zee', value: 'Elke maand rond de 28–29°C' },
    { label: 'Droogste maanden', value: 'September en oktober' },
    { label: 'Natste maanden', value: 'November en december, en mei tot juni' },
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
