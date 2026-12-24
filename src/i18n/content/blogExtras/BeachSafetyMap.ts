import type { BlogPhoto, SummaryFact } from '../blogReadability';
import type { Locale } from '../../locales';

export const summary: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] } = {
  en: [
    { label: 'Safest place to swim', value: 'Punta Uva, away from the channel at its east end' },
    { label: 'Lifeguards', value: 'At Playa Cocles, 9:00 to 17:00' },
    { label: 'Don\'t swim at', value: 'The Salsa Brava reef, and Playa Chiquita at low tide' },
    { label: 'The safety map', value: 'Free. Save it to your phone and it works without signal' },
    { label: 'Emergency', value: 'Call 911' },
  ],
  es: [
    { label: 'Dónde nadar más seguro', value: 'Punta Uva, lejos del canal de su extremo este' },
    { label: 'Guardavidas', value: 'En Playa Cocles, de 9:00 a 17:00' },
    { label: 'No te metas en', value: 'El arrecife de Salsa Brava, ni en Playa Chiquita con marea baja' },
    { label: 'El mapa de seguridad', value: 'Gratis. Guárdalo en el teléfono y funciona sin señal' },
    { label: 'Emergencias', value: 'Llama al 911' },
  ],
  de: [
    { label: 'Am sichersten schwimmen', value: 'Punta Uva, weg vom Kanal am östlichen Ende' },
    { label: 'Rettungsschwimmer', value: 'An der Playa Cocles, von 9:00 bis 17:00' },
    { label: 'Nicht ins Wasser', value: 'Am Riff von Salsa Brava, und an der Playa Chiquita bei Ebbe' },
    { label: 'Die Sicherheitskarte', value: 'Kostenlos. Speicher sie auf dem Handy, dann öffnet sie sich auch ohne Empfang' },
    { label: 'Notfall', value: 'Ruf die 911 an' },
  ],
  fr: [
    { label: 'Où se baigner en sécurité', value: 'À Punta Uva, loin du chenal à son extrémité est' },
    { label: 'Sauveteurs', value: 'À Playa Cocles, de 9:00 à 17:00' },
    { label: 'Ne vous baignez pas', value: 'Sur le récif de Salsa Brava, ni à Playa Chiquita à marée basse' },
    { label: 'La carte de sécurité', value: 'Gratuite. Enregistrez-la sur votre téléphone et elle s’ouvre même sans réseau' },
    { label: 'Urgences', value: 'Appelez le 911' },
  ],
  it: [
    { label: 'Dove nuotare più sicuri', value: 'Punta Uva, lontano dal canale all’estremità est' },
    { label: 'Bagnini', value: 'A Playa Cocles, dalle 9:00 alle 17:00' },
    { label: 'Non entrare in acqua', value: 'Sul reef di Salsa Brava, né a Playa Chiquita con la bassa marea' },
    { label: 'La mappa di sicurezza', value: 'Gratuita. Salvala sul telefono e si apre anche senza segnale' },
    { label: 'Emergenze', value: 'Chiama il 911' },
  ],
  pt: [
    { label: 'Onde nadar com mais segurança', value: 'Punta Uva, longe do canal no extremo leste' },
    { label: 'Salva-vidas', value: 'Em Playa Cocles, das 9:00 às 17:00' },
    { label: 'Não entre na água', value: 'No recife de Salsa Brava, nem em Playa Chiquita na maré baixa' },
    { label: 'O mapa de segurança', value: 'Gratuito. Salve no celular e ele abre mesmo sem sinal' },
    { label: 'Emergência', value: 'Ligue para o 911' },
  ],
  he: [
    { label: 'איפה הכי בטוח לשחות', value: 'ב-Punta Uva, רחוק מהתעלה בקצה המזרחי שלו' },
    { label: 'מצילים', value: 'ב-Playa Cocles, מ-9:00 עד 17:00' },
    { label: 'לא להיכנס למים', value: 'בשונית של Salsa Brava, וב-Playa Chiquita בשפל' },
    { label: 'מפת הבטיחות', value: 'חינמית. שמרו אותה בטלפון והיא תיפתח גם בלי קליטה' },
    { label: 'חירום', value: 'התקשרו ל-911' },
  ],
  hi: [
    { label: 'तैरने की सबसे सुरक्षित जगह', value: 'Punta Uva, उसके पूर्वी छोर वाले चैनल से दूर' },
    { label: 'लाइफगार्ड', value: 'Playa Cocles पर, 9:00 से 17:00 तक' },
    { label: 'यहाँ पानी में न जाएँ', value: 'Salsa Brava का रीफ, और भाटे के समय Playa Chiquita' },
    { label: 'सेफ्टी मैप', value: 'मुफ्त है। इसे फ़ोन में सेव कर लें, फिर यह बिना सिग्नल के भी खुलता है' },
    { label: 'आपातकाल', value: '911 पर कॉल करें' },
  ],
  nl: [
    { label: 'Veiligst zwemmen', value: 'Punta Uva, weg van de geul aan het oostelijke uiteinde' },
    { label: 'Strandwacht', value: 'Op Playa Cocles, van 9:00 tot 17:00' },
    { label: 'Niet het water in', value: 'Bij het rif van Salsa Brava, en op Playa Chiquita bij eb' },
    { label: 'De veiligheidskaart', value: 'Gratis. Sla hem op je telefoon op, dan opent hij ook zonder bereik' },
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
