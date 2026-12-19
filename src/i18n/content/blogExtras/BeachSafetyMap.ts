import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Map cost', value: 'Free, works offline once saved' },
    { label: 'Calmest swim', value: 'Punta Uva, away from the east channel' },
    { label: 'Lifeguards', value: 'Playa Cocles, 9:00 to 17:00' },
    { label: 'Stay out', value: 'Salsa Brava reef; Chiquita at low tide' },
    { label: 'Emergency', value: 'Call 911' },
  ],
  es: [
    { label: 'El mapa', value: 'Gratis, abre sin señal si lo guardas' },
    { label: 'Agua tranquila', value: 'Punta Uva, lejos del canal del este' },
    { label: 'Guardavidas', value: 'Playa Cocles, de 9:00 a 17:00' },
    { label: 'No entres', value: 'Salsa Brava; Chiquita con marea baja' },
    { label: 'Emergencias', value: 'Llama al 911' },
  ],
  de: [
    { label: 'Die Karte', value: 'Kostenlos, öffnet gespeichert ohne Empfang' },
    { label: 'Ruhiges Wasser', value: 'Punta Uva, weg vom Kanal im Osten' },
    { label: 'Rettungsschwimmer', value: 'Playa Cocles, 9:00 bis 17:00' },
    { label: 'Nicht hinein', value: 'Salsa Brava; Chiquita bei Ebbe' },
    { label: 'Notfall', value: 'Ruf die 911 an' },
  ],
  fr: [
    { label: 'La carte', value: 'Gratuite, s’ouvre sans réseau une fois enregistrée' },
    { label: 'Eau calme', value: 'Punta Uva, loin du chenal est' },
    { label: 'Sauveteurs', value: 'Playa Cocles, de 9:00 à 17:00' },
    { label: 'N’y allez pas', value: 'Salsa Brava ; Chiquita à marée basse' },
    { label: 'Urgences', value: 'Appelez le 911' },
  ],
  it: [
    { label: 'La mappa', value: 'Gratuita, si apre senza segnale se salvata' },
    { label: 'Acqua calma', value: 'Punta Uva, lontano dal canale a est' },
    { label: 'Bagnini', value: 'Playa Cocles, dalle 9:00 alle 17:00' },
    { label: 'Non entrare', value: 'Salsa Brava; Chiquita con la bassa marea' },
    { label: 'Emergenze', value: 'Chiama il 911' },
  ],
  pt: [
    { label: 'O mapa', value: 'Gratuito, abre sem sinal depois de salvo' },
    { label: 'Água calma', value: 'Punta Uva, longe do canal leste' },
    { label: 'Salva-vidas', value: 'Playa Cocles, das 9:00 às 17:00' },
    { label: 'Não entre', value: 'Salsa Brava; Chiquita na maré baixa' },
    { label: 'Emergência', value: 'Ligue para o 911' },
  ],
  he: [
    { label: 'המפה', value: 'חינמית, נפתחת בלי קליטה אחרי שמירה' },
    { label: 'מים רגועים', value: 'Punta Uva, רחוק מהתעלה המזרחית' },
    { label: 'מצילים', value: 'Playa Cocles, מ-9:00 עד 17:00' },
    { label: 'לא להיכנס', value: 'Salsa Brava; Playa Chiquita בשפל' },
    { label: 'חירום', value: 'התקשרו ל-911' },
  ],
  hi: [
    { label: 'मैप', value: 'मुफ्त, सेव करने पर बिना सिग्नल खुलता है' },
    { label: 'शांत पानी', value: 'Punta Uva, पूर्वी चैनल से दूर' },
    { label: 'लाइफगार्ड', value: 'Playa Cocles, 9:00 से 17:00' },
    { label: 'न जाएँ', value: 'Salsa Brava; भाटे में Playa Chiquita' },
    { label: 'आपातकाल', value: '911 पर कॉल करें' },
  ],
  nl: [
    { label: 'De kaart', value: 'Gratis, opent opgeslagen zonder bereik' },
    { label: 'Kalm water', value: 'Punta Uva, weg van de oostelijke geul' },
    { label: 'Strandwacht', value: 'Playa Cocles, 9:00 tot 17:00' },
    { label: 'Niet in', value: 'Salsa Brava; Chiquita bij eb' },
    { label: 'Noodgeval', value: 'Bel 911' },
  ],
};

export const photos: Record<string, BlogPhoto> = {
  playaNegra: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Playa_Negra%2C_Puerto_Viejo.jpg/960px-Playa_Negra%2C_Puerto_Viejo.jpg',
    width: 960,
    height: 720,
    credit: 'Jsfouche, CC BY-SA 3.0, via Wikimedia Commons',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Playa_Negra,_Puerto_Viejo.jpg',
    alt: {
      en: 'Black sand and a calm sea at Playa Negra, Puerto Viejo',
      es: 'Arena negra y mar tranquilo en Playa Negra, Puerto Viejo',
      de: 'Schwarzer Sand und ruhiges Meer an der Playa Negra, Puerto Viejo',
      fr: 'Sable noir et mer calme à Playa Negra, Puerto Viejo',
      it: 'Sabbia nera e mare calmo a Playa Negra, Puerto Viejo',
      pt: 'Areia preta e mar calmo em Playa Negra, Puerto Viejo',
      he: 'חול שחור וים רגוע ב-Playa Negra, Puerto Viejo',
      hi: 'Playa Negra, Puerto Viejo में काली रेत और शांत समुद्र',
      nl: 'Zwart zand en een kalme zee bij Playa Negra, Puerto Viejo',
    },
  },
};
