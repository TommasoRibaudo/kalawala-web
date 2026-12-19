import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Must-try dish', value: 'Rondón at Selvin\'s in Punta Uva' },
    { label: 'Breakfast', value: 'Bakery Degustibus' },
    { label: 'Payment', value: 'Bring cash in colones' },
    { label: 'Book ahead', value: 'For dinner from December to March' },
  ],
  es: [
    { label: 'Plato imperdible', value: 'Rondón en Selvin\'s, en Punta Uva' },
    { label: 'Desayuno', value: 'Bakery Degustibus' },
    { label: 'Pago', value: 'Lleva efectivo en colones' },
    { label: 'Reserva', value: 'Para cenar, de diciembre a marzo' },
  ],
  de: [
    { label: 'Unbedingt probieren', value: 'Rondón bei Selvin\'s in Punta Uva' },
    { label: 'Frühstück', value: 'Bakery Degustibus' },
    { label: 'Bezahlen', value: 'Bargeld in Colones mitnehmen' },
    { label: 'Reservieren', value: 'Fürs Abendessen von Dezember bis März' },
  ],
  fr: [
    { label: 'Plat à goûter absolument', value: 'Le rondón chez Selvin\'s, à Punta Uva' },
    { label: 'Petit-déjeuner', value: 'Bakery Degustibus' },
    { label: 'Paiement', value: 'Prévoyez du liquide en colones' },
    { label: 'Réserver', value: 'Pour le dîner, de décembre à mars' },
  ],
  it: [
    { label: 'Piatto da non perdere', value: 'Il rondón da Selvin\'s, a Punta Uva' },
    { label: 'Colazione', value: 'Bakery Degustibus' },
    { label: 'Pagamento', value: 'Porta contanti in colones' },
    { label: 'Prenotare', value: 'Per la cena, da dicembre a marzo' },
  ],
  pt: [
    { label: 'Prato imperdível', value: 'Rondón no Selvin\'s, em Punta Uva' },
    { label: 'Café da manhã', value: 'Bakery Degustibus' },
    { label: 'Pagamento', value: 'Leve dinheiro em colones' },
    { label: 'Reservar', value: 'Para jantar, de dezembro a março' },
  ],
  he: [
    { label: 'מנה שחייבים לטעום', value: 'רונדון ב-Selvin\'s בפונטה אובה' },
    { label: 'ארוחת בוקר', value: 'Bakery Degustibus' },
    { label: 'תשלום', value: 'קחו איתכם מזומן בקולונס' },
    { label: 'להזמין מקום מראש', value: 'לארוחת ערב, מדצמבר עד מרץ' },
  ],
  hi: [
    { label: 'ज़रूर चखें', value: 'पुंता उवा में Selvin\'s का रोंदोन' },
    { label: 'नाश्ता', value: 'Bakery Degustibus' },
    { label: 'भुगतान', value: 'कोलोन में नकद साथ रखें' },
    { label: 'पहले से बुकिंग', value: 'डिनर के लिए, दिसंबर से मार्च तक' },
  ],
  nl: [
    { label: 'Gerecht om te proberen', value: 'Rondón bij Selvin\'s in Punta Uva' },
    { label: 'Ontbijt', value: 'Bakery Degustibus' },
    { label: 'Betalen', value: 'Neem contant geld in colones mee' },
    { label: 'Vooraf reserveren', value: 'Voor het diner, van december tot maart' },
  ],
};

export const photos: Record<string, BlogPhoto> = {
  rondon: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Rondon_Limon.png/960px-Rondon_Limon.png',
    width: 960,
    height: 634,
    credit: 'Aleat88, CC BY-SA 4.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Rondon_Limon.png',
    alt: {
      en: 'A bowl of rondón, the coconut-milk seafood stew of the Caribbean coast',
      es: 'Un plato de rondón, el guiso de mariscos en leche de coco del Caribe',
      de: 'Eine Schüssel Rondón, der Meeresfrüchte-Eintopf mit Kokosmilch der Karibikküste',
      fr: 'Un bol de rondón, le ragoût de fruits de mer au lait de coco de la côte caraïbe',
      it: 'Una ciotola di rondón, lo stufato di pesce al latte di cocco della costa caraibica',
      pt: 'Uma tigela de rondón, o guisado de marisco com leite de coco da costa caribenha',
      he: 'קערת רונדון, תבשיל פירות ים בחלב קוקוס של החוף הקריבי',
      hi: 'रोंदोन का एक कटोरा, कैरिबियन तट का नारियल के दूध में बना समुद्री भोजन का स्टू',
      nl: 'Een kom rondón, de stoofpot van zeevruchten in kokosmelk van de Caribische kust',
    },
  },
};
