import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Where', value: 'Bribri Territory and Keköldi Reserve' },
    { label: 'When', value: 'Year-round, usually mornings' },
    { label: 'Highlights', value: 'Cacao, medicinal plants, waterfall' },
    { label: 'Bring', value: 'Closed shoes, water, repellent' },
  ],
  es: [
    { label: 'Dónde', value: 'Territorio Bribri y Reserva Keköldi' },
    { label: 'Cuándo', value: 'Todo el año, por la mañana' },
    { label: 'Destacado', value: 'Cacao, plantas medicinales, catarata' },
    { label: 'Lleva', value: 'Zapatos cerrados, agua, repelente' },
  ],
  de: [
    { label: 'Wo', value: 'Bribri-Territorium und Reservat Keköldi' },
    { label: 'Wann', value: 'Ganzjährig, meist morgens' },
    { label: 'Highlights', value: 'Kakao, Heilpflanzen, Wasserfall' },
    { label: 'Mitnehmen', value: 'Geschlossene Schuhe, Wasser, Mückenschutz' },
  ],
  fr: [
    { label: 'Où', value: 'Territoire bribri et réserve de Keköldi' },
    { label: 'Quand', value: 'Toute l’année, en général le matin' },
    { label: 'Temps forts', value: 'Cacao, plantes médicinales, cascade' },
    { label: 'À prévoir', value: 'Chaussures fermées, eau, répulsif' },
  ],
  it: [
    { label: 'Dove', value: 'Territorio Bribri e Riserva Keköldi' },
    { label: 'Quando', value: 'Tutto l’anno, di solito al mattino' },
    { label: 'Da non perdere', value: 'Cacao, piante medicinali, cascata' },
    { label: 'Porta', value: 'Scarpe chiuse, acqua, repellente' },
  ],
  pt: [
    { label: 'Onde', value: 'Território Bribri e Reserva Keköldi' },
    { label: 'Quando', value: 'Todo o ano, normalmente de manhã' },
    { label: 'Destaques', value: 'Cacau, plantas medicinais, cascata' },
    { label: 'Leve', value: 'Calçado fechado, água, repelente' },
  ],
  he: [
    { label: 'איפה', value: 'הטריטוריה של הברי-ברי ושמורת קקולדי' },
    { label: 'מתי', value: 'כל השנה, בדרך כלל בבוקר' },
    { label: 'עיקר הביקור', value: 'קקאו, צמחי מרפא, מפל' },
    { label: 'להביא', value: 'נעליים סגורות, מים, דוחה חרקים' },
  ],
  hi: [
    { label: 'कहाँ', value: 'ब्रिब्री क्षेत्र और केकोल्दी रिज़र्व' },
    { label: 'कब', value: 'पूरे साल, आमतौर पर सुबह' },
    { label: 'ख़ास बातें', value: 'कोको, औषधीय पौधे, झरना' },
    { label: 'साथ लाएं', value: 'बंद जूते, पानी, कीट-प्रतिरोधी' },
  ],
  nl: [
    { label: 'Waar', value: 'Bribri-gebied en reservaat Keköldi' },
    { label: 'Wanneer', value: 'Het hele jaar, meestal ’s ochtends' },
    { label: 'Hoogtepunten', value: 'Cacao, geneeskrachtige planten, waterval' },
    { label: 'Meenemen', value: 'Dichte schoenen, water, insectenmiddel' },
  ],
};

export const photos: Record<string, BlogPhoto> = {
  territory: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/7/72/Cacaotal_y_Usure_en_Yorkin_Costa_Rica.JPG',
    width: 768,
    height: 989,
    credit: 'Axxis10, CC BY-SA 3.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Cacaotal_y_Usure_en_Yorkin_Costa_Rica.JPG',
    alt: {
      en: 'Cacao trees around a thatched Bribri ceremonial house (usuré) in the Yorkín community, Talamanca',
      es: 'Cacaotal alrededor de un usuré, el rancho ceremonial bribri, en la comunidad de Yorkín, Talamanca',
      de: 'Kakaobäume rund um ein strohgedecktes Zeremonialhaus der Bribri (Usuré) in Yorkín, Talamanca',
      fr: 'Cacaoyers autour d’une maison cérémonielle bribri au toit de palmes (usuré) à Yorkín, Talamanca',
      it: 'Alberi di cacao intorno a una casa cerimoniale bribri con tetto di paglia (usuré) a Yorkín, Talamanca',
      pt: 'Cacaueiros à volta de uma casa cerimonial bribri de colmo (usuré) na comunidade de Yorkín, Talamanca',
      he: 'עצי קקאו סביב בית טקסי של הברי-ברי עם גג קש (אוסורה) בקהילת יורקין, טלמנקה',
      hi: 'तालामांका के योर्किन समुदाय में ब्रिब्री लोगों के फूस की छत वाले औपचारिक घर (उसुरे) के आसपास कोको के पेड़',
      nl: 'Cacaobomen rond een Bribri-ceremonieel huis met rieten dak (usuré) in Yorkín, Talamanca',
    },
  },
  cacao: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Cacao._Costa_Rica.jpg/960px-Cacao._Costa_Rica.jpg',
    width: 960,
    height: 644,
    credit: 'Everjean, CC BY 2.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Cacao._Costa_Rica.jpg',
    alt: {
      en: 'Ripe cacao pods in yellow, orange and red from Limón, Costa Rica',
      es: 'Mazorcas de cacao maduras, amarillas, naranjas y rojas, de Limón, Costa Rica',
      de: 'Reife Kakaofrüchte in Gelb, Orange und Rot aus Limón, Costa Rica',
      fr: 'Cabosses de cacao mûres, jaunes, orange et rouges, de Limón, Costa Rica',
      it: 'Cabosse di cacao mature gialle, arancioni e rosse, da Limón, Costa Rica',
      pt: 'Frutos de cacau maduros, amarelos, laranja e vermelhos, de Limón, Costa Rica',
      he: 'תרמילי קקאו בשלים בצהוב, כתום ואדום מלימון, קוסטה ריקה',
      hi: 'लिमोन, कोस्टा रिका की पीली, नारंगी और लाल पकी कोको फलियाँ',
      nl: 'Rijpe cacaovruchten in geel, oranje en rood uit Limón, Costa Rica',
    },
  },
};
