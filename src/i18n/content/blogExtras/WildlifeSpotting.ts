import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Best time', value: 'The 2 hours after sunrise and before sunset' },
    { label: 'Best trail', value: 'Cahuita\'s coastal trail, under 2 hours' },
    { label: 'What you\'ll likely see', value: 'Sloths, monkeys, toucans and frogs' },
    { label: 'What to bring', value: 'Binoculars or a zoom lens' },
  ],
  es: [
    { label: 'Mejor hora', value: 'Las 2 horas después del amanecer y antes del atardecer' },
    { label: 'Mejor sendero', value: 'El sendero costero de Cahuita, menos de 2 horas' },
    { label: 'Qué vas a ver', value: 'Perezosos, monos, tucanes y ranas' },
    { label: 'Qué llevar', value: 'Binoculares o un lente con zoom' },
  ],
  de: [
    { label: 'Beste Zeit', value: 'Die 2 Stunden nach Sonnenaufgang und vor Sonnenuntergang' },
    { label: 'Bester Weg', value: 'Der Küstenweg im Cahuita-Nationalpark, unter 2 Stunden' },
    { label: 'Was Sie wahrscheinlich sehen', value: 'Faultiere, Affen, Tukane und Frösche' },
    { label: 'Mitbringen', value: 'Ein Fernglas oder ein Zoomobjektiv' },
  ],
  fr: [
    { label: 'Meilleur moment', value: 'Les 2 heures après le lever du soleil et avant le coucher' },
    { label: 'Meilleur sentier', value: 'Le sentier côtier de Cahuita, moins de 2 heures' },
    { label: 'Ce que vous verrez sans doute', value: 'Paresseux, singes, toucans et grenouilles' },
    { label: 'À emporter', value: 'Des jumelles ou un téléobjectif' },
  ],
  it: [
    { label: 'Momento migliore', value: 'Le 2 ore dopo l\'alba e prima del tramonto' },
    { label: 'Sentiero migliore', value: 'Il sentiero costiero di Cahuita, meno di 2 ore' },
    { label: 'Cosa vedrai probabilmente', value: 'Bradipi, scimmie, tucani e rane' },
    { label: 'Cosa portare', value: 'Un binocolo o un obiettivo con zoom' },
  ],
  pt: [
    { label: 'Melhor horário', value: 'As 2 horas depois do nascer do sol e antes do pôr do sol' },
    { label: 'Melhor trilha', value: 'A trilha costeira de Cahuita, menos de 2 horas' },
    { label: 'O que você deve ver', value: 'Preguiças, macacos, tucanos e sapos' },
    { label: 'O que levar', value: 'Binóculos ou uma lente com zoom' },
  ],
  he: [
    { label: 'הזמן הטוב ביותר', value: 'השעתיים שאחרי הזריחה והשעתיים שלפני השקיעה' },
    { label: 'השביל הטוב ביותר', value: 'השביל החופי של קאהויטה, פחות משעתיים' },
    { label: 'מה סביר שתראו', value: 'עצלנים, קופים, טוקנים וצפרדעים' },
    { label: 'מה להביא', value: 'משקפת או עדשת זום' },
  ],
  hi: [
    { label: 'सबसे अच्छा समय', value: 'सूर्योदय के बाद के 2 घंटे और सूर्यास्त से पहले के 2 घंटे' },
    { label: 'सबसे अच्छा रास्ता', value: 'काहूइता का तटीय रास्ता, 2 घंटे से कम' },
    { label: 'आप क्या देख सकते हैं', value: 'स्लॉथ, बंदर, टूकन और मेंढक' },
    { label: 'क्या साथ लाएं', value: 'दूरबीन या ज़ूम लेंस' },
  ],
  nl: [
    { label: 'Beste moment', value: 'De 2 uur na zonsopgang en voor zonsondergang' },
    { label: 'Beste pad', value: 'Het kustpad van Cahuita, minder dan 2 uur' },
    { label: 'Wat je waarschijnlijk ziet', value: 'Luiaards, apen, toekans en kikkers' },
    { label: 'Wat mee te nemen', value: 'Een verrekijker of een zoomlens' },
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
