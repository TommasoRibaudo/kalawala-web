import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Bus to Cahuita', value: 'About 30 minutes' },
    { label: 'Bus to Limón', value: 'About 1 hour, around ₡2,300 per person' },
    { label: 'Taxi to Cahuita', value: 'US$25–30 for the car, about 20 minutes. Agree the price first' },
    { label: 'Where to catch the bus', value: 'Near the basketball court' },
  ],
  es: [
    { label: 'Bus a Cahuita', value: 'Unos 30 minutos' },
    { label: 'Bus a Limón', value: 'Cerca de 1 hora, unos ₡2.300 por persona' },
    { label: 'Taxi a Cahuita', value: 'US$25–30 por el taxi, unos 20 minutos. Acuerda el precio antes' },
    { label: 'Dónde tomar el bus', value: 'Cerca de la cancha de básquet' },
  ],
  de: [
    { label: 'Bus nach Cahuita', value: 'Etwa 30 Minuten' },
    { label: 'Bus nach Limón', value: 'Etwa 1 Stunde, rund ₡2.300 pro Person' },
    { label: 'Taxi nach Cahuita', value: 'US$25–30 für das ganze Taxi, etwa 20 Minuten. Den Preis vorher vereinbaren' },
    { label: 'Wo der Bus abfährt', value: 'In der Nähe des Basketballplatzes' },
  ],
  fr: [
    { label: 'Bus pour Cahuita', value: 'Environ 30 minutes' },
    { label: 'Bus pour Limón', value: 'Environ 1 heure, autour de ₡2 300 par personne' },
    { label: 'Taxi pour Cahuita', value: '25–30 US$ pour la voiture, environ 20 minutes. Fixez le prix avant de partir' },
    { label: 'Où prendre le bus', value: 'Près du terrain de basket' },
  ],
  it: [
    { label: 'Bus per Cahuita', value: 'Circa 30 minuti' },
    { label: 'Bus per Limón', value: 'Circa 1 ora, intorno ai ₡2.300 a persona' },
    { label: 'Taxi per Cahuita', value: 'US$25–30 per tutta l’auto, circa 20 minuti. Concorda il prezzo prima' },
    { label: 'Dove prendere il bus', value: 'Vicino al campo da basket' },
  ],
  pt: [
    { label: 'Ônibus para Cahuita', value: 'Cerca de 30 minutos' },
    { label: 'Ônibus para Limón', value: 'Cerca de 1 hora, por volta de ₡2.300 por pessoa' },
    { label: 'Táxi para Cahuita', value: 'US$25–30 pelo carro todo, cerca de 20 minutos. Combine o preço antes' },
    { label: 'Onde pegar o ônibus', value: 'Perto da quadra de basquete' },
  ],
  he: [
    { label: 'אוטובוס ל-Cahuita', value: 'כ-30 דקות' },
    { label: 'אוטובוס ל-Limón', value: 'כשעה, בסביבות ₡2,300 לאדם' },
    { label: 'מונית ל-Cahuita', value: 'US$25–30 לכל המונית, כ-20 דקות. סכמו את המחיר מראש' },
    { label: 'איפה עולים לאוטובוס', value: 'ליד מגרש הכדורסל' },
  ],
  hi: [
    { label: 'Cahuita की बस', value: 'लगभग 30 मिनट' },
    { label: 'Limón की बस', value: 'लगभग 1 घंटा, प्रति व्यक्ति करीब ₡2,300' },
    { label: 'Cahuita की टैक्सी', value: 'पूरी टैक्सी के US$25–30, लगभग 20 मिनट। किराया पहले तय कर लें' },
    { label: 'बस कहाँ से पकड़ें', value: 'बास्केटबॉल कोर्ट के पास से' },
  ],
  nl: [
    { label: 'Bus naar Cahuita', value: 'Ongeveer 30 minuten' },
    { label: 'Bus naar Limón', value: 'Ongeveer 1 uur, zo’n ₡2.300 per persoon' },
    { label: 'Taxi naar Cahuita', value: 'US$25–30 voor de hele auto, ongeveer 20 minuten. Spreek de prijs vooraf af' },
    { label: 'Waar je de bus neemt', value: 'Bij het basketbalveld' },
  ],
};

export const photos: Record<string, BlogPhoto> = {
  cahuita: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Cahuita_2.jpg/960px-Cahuita_2.jpg',
    width: 960,
    height: 712,
    credit: 'Haakon S. Krohn, CC BY-SA 3.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Cahuita_2.jpg',
    alt: {
      en: 'A palm-lined beach in Cahuita on Costa Rica\'s Caribbean coast',
      es: 'Playa con palmeras en Cahuita, en el Caribe de Costa Rica',
      de: 'Palmenstrand in Cahuita an der Karibikküste Costa Ricas',
      fr: 'Plage bordée de palmiers à Cahuita, sur la côte caraïbe du Costa Rica',
      it: 'Spiaggia con palme a Cahuita, sulla costa caraibica del Costa Rica',
      pt: 'Praia com coqueiros em Cahuita, na costa caribenha da Costa Rica',
      he: 'חוף עם עצי דקל בקאוויטה, בחוף הקריבי של קוסטה ריקה',
      hi: 'कोस्टा रिका के कैरिबियन तट पर काहुइटा का ताड़ के पेड़ों वाला समुद्र तट',
      nl: 'Strand met palmbomen in Cahuita aan de Caribische kust van Costa Rica',
    },
  },
  port: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Costa_Rica%2C_Puerto_Limon%2C_Cruise_Pier_6161.jpg/960px-Costa_Rica%2C_Puerto_Limon%2C_Cruise_Pier_6161.jpg',
    width: 960,
    height: 640,
    credit: 'ImagePerson, CC BY 4.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Costa_Rica,_Puerto_Limon,_Cruise_Pier_6161.jpg',
    alt: {
      en: 'A cruise ship at the pier in Puerto Limón, behind the "Welcome to Port Limón" sign',
      es: 'Un crucero en el muelle de Puerto Limón, detrás del letrero de bienvenida',
      de: 'Ein Kreuzfahrtschiff am Pier von Puerto Limón hinter dem Willkommensschild',
      fr: 'Un paquebot à quai à Puerto Limón, derrière le panneau de bienvenue',
      it: 'Una nave da crociera al molo di Puerto Limón, dietro il cartello di benvenuto',
      pt: 'Um navio de cruzeiro no cais de Puerto Limón, atrás da placa de boas-vindas',
      he: 'אוניית קרוזים ברציף בפוארטו לימון, מאחורי שלט קבלת הפנים',
      hi: 'प्वेर्तो लिमोन के पियर पर स्वागत बोर्ड के पीछे खड़ा क्रूज़ जहाज़',
      nl: 'Een cruiseschip aan de pier van Puerto Limón, achter het welkomstbord',
    },
  },
  taxis: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/1/1f/Costa-rica-red-taxi.jpg',
    width: 960,
    height: 614,
    credit: 'surfvoucher, CC0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Costa-rica-red-taxi.jpg',
    alt: {
      en: 'Red official taxis in Costa Rica, with the yellow triangle on the door',
      es: 'Taxis oficiales rojos en Costa Rica, con el triángulo amarillo en la puerta',
      de: 'Rote offizielle Taxis in Costa Rica mit dem gelben Dreieck an der Tür',
      fr: 'Taxis officiels rouges au Costa Rica, avec le triangle jaune sur la portière',
      it: 'Taxi ufficiali rossi in Costa Rica, con il triangolo giallo sulla portiera',
      pt: 'Táxis oficiais vermelhos na Costa Rica, com o triângulo amarelo na porta',
      he: 'מוניות רשמיות אדומות בקוסטה ריקה, עם המשולש הצהוב על הדלת',
      hi: 'कोस्टा रिका की लाल आधिकारिक टैक्सियाँ, दरवाज़े पर पीले त्रिकोण के साथ',
      nl: 'Rode officiële taxi\'s in Costa Rica, met de gele driehoek op de deur',
    },
  },
};
