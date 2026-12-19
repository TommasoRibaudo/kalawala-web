import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Best time', value: '2 hours after sunrise, 2 before sunset' },
    { label: 'Best trail', value: 'Cahuita coastal trail, under 2 hours' },
    { label: 'Likely sightings', value: 'Sloths, monkeys, toucans, frogs' },
    { label: 'Bring', value: 'Binoculars or a zoom lens' },
  ],
  es: [
    { label: 'Mejor hora', value: '2 h tras el amanecer, 2 antes del atardecer' },
    { label: 'Mejor sendero', value: 'Costero de Cahuita, menos de 2 h' },
    { label: 'Qué verás', value: 'Perezosos, monos, tucanes, ranas' },
    { label: 'Lleva', value: 'Binoculares o lente con zoom' },
  ],
  de: [
    { label: 'Beste Zeit', value: '2 Std. nach Sonnenaufgang, 2 vor Sonnenuntergang' },
    { label: 'Bester Weg', value: 'Küstenweg Cahuita, unter 2 Std.' },
    { label: 'Typisch', value: 'Faultiere, Affen, Tukane, Frösche' },
    { label: 'Mitnehmen', value: 'Fernglas oder Zoomobjektiv' },
  ],
  fr: [
    { label: 'Meilleur moment', value: '2 h après l’aube, 2 h avant le coucher' },
    { label: 'Meilleur sentier', value: 'Côtier de Cahuita, moins de 2 h' },
    { label: 'À voir', value: 'Paresseux, singes, toucans, grenouilles' },
    { label: 'À emporter', value: 'Jumelles ou téléobjectif' },
  ],
  it: [
    { label: 'Orario migliore', value: '2 ore dopo l’alba, 2 prima del tramonto' },
    { label: 'Sentiero migliore', value: 'Costiero di Cahuita, meno di 2 ore' },
    { label: 'Cosa vedrai', value: 'Bradipi, scimmie, tucani, rane' },
    { label: 'Porta', value: 'Binocolo o obiettivo con zoom' },
  ],
  pt: [
    { label: 'Melhor hora', value: '2 h após o nascer, 2 antes do pôr do sol' },
    { label: 'Melhor trilha', value: 'Costeira de Cahuita, menos de 2 h' },
    { label: 'O que verá', value: 'Preguiças, macacos, tucanos, rãs' },
    { label: 'Leve', value: 'Binóculos ou lente com zoom' },
  ],
  he: [
    { label: 'הזמן הטוב', value: 'שעתיים אחרי הזריחה, שעתיים לפני השקיעה' },
    { label: 'השביל הטוב', value: 'השביל החופי בקאהויטה, פחות משעתיים' },
    { label: 'מה רואים', value: 'עצלנים, קופים, טוקנים, צפרדעים' },
    { label: 'להביא', value: 'משקפת או עדשת זום' },
  ],
  hi: [
    { label: 'सबसे अच्छा समय', value: 'सूर्योदय के बाद 2 घंटे, सूर्यास्त से पहले 2' },
    { label: 'सबसे अच्छा रास्ता', value: 'काहूइता तटीय रास्ता, 2 घंटे से कम' },
    { label: 'क्या दिखेगा', value: 'स्लॉथ, बंदर, टूकन, मेंढक' },
    { label: 'साथ लाएं', value: 'दूरबीन या ज़ूम लेंस' },
  ],
  nl: [
    { label: 'Beste tijd', value: '2 uur na zonsopgang, 2 voor zonsondergang' },
    { label: 'Beste pad', value: 'Kustpad Cahuita, minder dan 2 uur' },
    { label: 'Wat je ziet', value: 'Luiaards, apen, toekans, kikkers' },
    { label: 'Meenemen', value: 'Verrekijker of zoomlens' },
  ],
};

export const photos: Record<string, BlogPhoto> = {
  howler: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Alouatta_palliata_%28feeding%29.jpg/960px-Alouatta_palliata_%28feeding%29.jpg',
    width: 960,
    height: 720,
    credit: 'Hans Hillewaert, CC BY-SA 3.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Alouatta_palliata_(feeding).jpg',
    alt: {
      en: 'Mantled howler monkey feeding on leaves in Cahuita National Park',
      es: 'Mono aullador comiendo hojas en el Parque Nacional Cahuita',
      de: 'Mantelbrüllaffe frisst Blätter im Cahuita-Nationalpark',
      fr: 'Singe hurleur mangeant des feuilles dans le parc national de Cahuita',
      it: 'Scimmia urlatrice che mangia foglie nel Parco Nazionale di Cahuita',
      pt: 'Macaco-bugio a comer folhas no Parque Nacional Cahuita',
      he: 'קוף שאגן אוכל עלים בפארק הלאומי קאהויטה',
      hi: 'काहूइता नेशनल पार्क में पत्तियाँ खाता हाउलर बंदर',
      nl: 'Brulaap die bladeren eet in Cahuita National Park',
    },
  },
  cahuitaTrail: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/View_of_Cahuita_National_Park%2C_CR_%289901357883%29.jpg/960px-View_of_Cahuita_National_Park%2C_CR_%289901357883%29.jpg',
    width: 960,
    height: 720,
    credit: 'Pavel Kirillov from St.Petersburg, Russia, CC BY-SA 2.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:View_of_Cahuita_National_Park,_CR_(9901357883).jpg',
    alt: {
      en: 'Jungle-lined beach at the start of the Cahuita National Park coastal trail',
      es: 'Playa bordeada de selva al inicio del sendero costero del Parque Nacional Cahuita',
      de: 'Von Dschungel gesäumter Strand am Beginn des Küstenwegs im Cahuita-Nationalpark',
      fr: 'Plage bordée de jungle au début du sentier côtier du parc national de Cahuita',
      it: 'Spiaggia orlata di giungla all’inizio del sentiero costiero del Parco Nazionale di Cahuita',
      pt: 'Praia rodeada de selva no início da trilha costeira do Parque Nacional Cahuita',
      he: "חוף מוקף ג'ונגל בתחילת השביל החופי בפארק הלאומי קאהויטה",
      hi: 'काहूइता नेशनल पार्क के तटीय रास्ते की शुरुआत में जंगल से घिरा समुद्र तट',
      nl: 'Door jungle omzoomd strand aan het begin van het kustpad van Cahuita National Park',
    },
  },
  frog: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Oophaga_pumilio.1.jpg/960px-Oophaga_pumilio.1.jpg',
    width: 960,
    height: 597,
    credit: 'Lucas Vogel, CC BY-SA 4.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Oophaga_pumilio.1.jpg',
    alt: {
      en: 'Strawberry poison dart frog on mossy ground near Cahuita',
      es: 'Rana venenosa "blue jeans" sobre suelo con musgo cerca de Cahuita',
      de: 'Erdbeerfröschchen auf moosigem Boden bei Cahuita',
      fr: 'Dendrobate fraise sur un sol moussu près de Cahuita',
      it: 'Rana fragola velenosa su terreno muschioso vicino a Cahuita',
      pt: 'Rã-venenosa-morango sobre chão com musgo perto de Cahuita',
      he: 'צפרדע רעל תותית על קרקע מכוסה טחב ליד קאהויטה',
      hi: 'काहूइता के पास काई वाली ज़मीन पर स्ट्रॉबेरी ज़हरीला मेंढक',
      nl: 'Aardbeikikker op bemoste grond bij Cahuita',
    },
  },
};
