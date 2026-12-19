import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Must-try', value: "Rondón at Selvin's, Punta Uva" },
    { label: 'Breakfast', value: 'Bakery Degustibus' },
    { label: 'Payment', value: 'Carry cash (colones)' },
    { label: 'Book ahead', value: 'Dinner, December to March' },
  ],
  es: [
    { label: 'Imperdible', value: "Rondón en Selvin's, Punta Uva" },
    { label: 'Desayuno', value: 'Bakery Degustibus' },
    { label: 'Pago', value: 'Lleva efectivo (colones)' },
    { label: 'Reserva', value: 'Cenas, de diciembre a marzo' },
  ],
  de: [
    { label: 'Probieren', value: "Rondón bei Selvin's, Punta Uva" },
    { label: 'Frühstück', value: 'Bakery Degustibus' },
    { label: 'Bezahlen', value: 'Bargeld dabeihaben (Colones)' },
    { label: 'Reservieren', value: 'Abendessen, Dezember bis März' },
  ],
  fr: [
    { label: 'À goûter', value: "Le rondón chez Selvin's, Punta Uva" },
    { label: 'Petit-déjeuner', value: 'Bakery Degustibus' },
    { label: 'Paiement', value: 'Prévoir du liquide (colones)' },
    { label: 'Réserver', value: 'Le dîner, de décembre à mars' },
  ],
  it: [
    { label: 'Da provare', value: "Rondón da Selvin's, Punta Uva" },
    { label: 'Colazione', value: 'Bakery Degustibus' },
    { label: 'Pagamento', value: 'Porta contanti (colones)' },
    { label: 'Prenota', value: 'La cena, da dicembre a marzo' },
  ],
  pt: [
    { label: 'Imperdível', value: "Rondón no Selvin's, Punta Uva" },
    { label: 'Pequeno-almoço', value: 'Bakery Degustibus' },
    { label: 'Pagamento', value: 'Leve dinheiro (colones)' },
    { label: 'Reservar', value: 'Jantar, de dezembro a março' },
  ],
  he: [
    { label: 'חובה לטעום', value: "רונדון ב-Selvin's, פונטה אובה" },
    { label: 'ארוחת בוקר', value: 'Bakery Degustibus' },
    { label: 'תשלום', value: 'קחו מזומן (קולונס)' },
    { label: 'הזמנה מראש', value: 'ארוחת ערב, דצמבר עד מרץ' },
  ],
  hi: [
    { label: 'ज़रूर चखें', value: "Selvin's, पुंता उवा में रोंदोन" },
    { label: 'नाश्ता', value: 'Bakery Degustibus' },
    { label: 'भुगतान', value: 'नकदी (कोलोन) साथ रखें' },
    { label: 'पहले बुक करें', value: 'डिनर, दिसंबर से मार्च' },
  ],
  nl: [
    { label: 'Proberen', value: "Rondón bij Selvin's, Punta Uva" },
    { label: 'Ontbijt', value: 'Bakery Degustibus' },
    { label: 'Betalen', value: 'Neem contant mee (colones)' },
    { label: 'Reserveren', value: 'Diner, december tot maart' },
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
