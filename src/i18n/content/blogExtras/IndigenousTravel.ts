import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Where', value: 'Bribri Territory and the Keköldi Reserve' },
    { label: 'When', value: 'Any time of year; tours usually run in the morning' },
    { label: 'What you\'ll see', value: 'Cacao growing, medicinal plants and a waterfall' },
    { label: 'What to bring', value: 'Closed shoes, water and insect repellent' },
  ],
  es: [
    { label: 'Dónde', value: 'Territorio Bribri y Reserva Keköldi' },
    { label: 'Cuándo', value: 'Todo el año; los tours suelen ser por la mañana' },
    { label: 'Qué vas a ver', value: 'Cultivo de cacao, plantas medicinales y una catarata' },
    { label: 'Qué llevar', value: 'Zapatos cerrados, agua y repelente' },
  ],
  de: [
    { label: 'Wo', value: 'Im Bribri-Territorium und im Reservat Keköldi' },
    { label: 'Wann', value: 'Das ganze Jahr über; die Touren starten meist am Morgen' },
    { label: 'Was es zu sehen gibt', value: 'Kakaoanbau, Heilpflanzen und einen Wasserfall' },
    { label: 'Mitbringen', value: 'Geschlossene Schuhe, Wasser und Insektenschutzmittel' },
  ],
  fr: [
    { label: 'Où', value: 'Dans le territoire bribri et la réserve de Keköldi' },
    { label: 'Quand', value: 'Toute l’année ; les visites commencent en général le matin' },
    { label: 'Ce que vous verrez', value: 'La culture du cacao, les plantes médicinales et une cascade' },
    { label: 'À emporter', value: 'Des chaussures fermées, de l’eau et un répulsif anti-insectes' },
  ],
  it: [
    { label: 'Dove', value: 'Nel Territorio Bribri e nella Riserva Keköldi' },
    { label: 'Quando', value: 'Tutto l’anno; i tour di solito partono al mattino' },
    { label: 'Cosa vedrai', value: 'La coltivazione del cacao, le piante medicinali e una cascata' },
    { label: 'Cosa portare', value: 'Scarpe chiuse, acqua e repellente per insetti' },
  ],
  pt: [
    { label: 'Onde', value: 'No Território Bribri e na Reserva Keköldi' },
    { label: 'Quando', value: 'Durante todo o ano; os passeios costumam ser de manhã' },
    { label: 'O que vai ver', value: 'O cultivo do cacau, plantas medicinais e uma cascata' },
    { label: 'O que levar', value: 'Calçado fechado, água e repelente de insetos' },
  ],
  he: [
    { label: 'איפה', value: 'בטריטוריה של הברי-ברי ובשמורת קקולדי' },
    { label: 'מתי', value: 'כל השנה; הסיורים בדרך כלל מתחילים בבוקר' },
    { label: 'מה תראו', value: 'גידול קקאו, צמחי מרפא ומפל' },
    { label: 'מה להביא', value: 'נעליים סגורות, מים ותרסיס נגד חרקים' },
  ],
  hi: [
    { label: 'कहाँ', value: 'ब्रिब्री आदिवासी क्षेत्र और केकोल्दी आदिवासी रिज़र्व' },
    { label: 'कब', value: 'साल में कभी भी; टूर आमतौर पर सुबह शुरू होते हैं' },
    { label: 'क्या देखेंगे', value: 'कोको की खेती, औषधीय पौधे और एक झरना' },
    { label: 'साथ क्या लाएं', value: 'बंद जूते, पानी और कीट-प्रतिरोधी' },
  ],
  nl: [
    { label: 'Waar', value: 'In het Bribri-gebied en het reservaat Keköldi' },
    { label: 'Wanneer', value: 'Het hele jaar door; tours beginnen meestal in de ochtend' },
    { label: 'Wat je ziet', value: 'Cacaoteelt, geneeskrachtige planten en een waterval' },
    { label: 'Wat mee te nemen', value: 'Gesloten schoenen, water en insectenwerend middel' },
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
