import type { Locale } from '../locales';

/**
 * Labels for the blog reading aids: the summary box under the title, the
 * table of contents, the tip box and the in-article photo credits. One short
 * string each, in every locale, so the aids read the same on every guide.
 */
export interface BlogReadabilityCopy {
  /** Small heading on the summary box. */
  summaryHeading: string;
  /** Button on the summary box. */
  contactCta: string;
  /** What the reader sends on WhatsApp; {title} is the guide's heading. */
  contactPrefill: string;
  /** Heading of the table of contents. */
  tocHeading: string;
  /** Label on a tip box. */
  tipLabel: string;
  /** Prefix of a photo credit. */
  photo: string;
}

const copy: Record<Locale, BlogReadabilityCopy> = {
  en: {
    summaryHeading: 'At a glance',
    contactCta: 'Ask us on WhatsApp',
    contactPrefill: 'Hi! I\'m reading your guide "{title}" and have a question:',
    tocHeading: 'In this guide',
    tipLabel: 'Good to know',
    photo: 'Photo',
  },
  es: {
    summaryHeading: 'De un vistazo',
    contactCta: 'Escríbenos por WhatsApp',
    contactPrefill: '¡Hola! Estoy leyendo su guía "{title}" y tengo una pregunta:',
    tocHeading: 'En esta guía',
    tipLabel: 'Bueno saber',
    photo: 'Foto',
  },
  de: {
    summaryHeading: 'Auf einen Blick',
    contactCta: 'Frag uns auf WhatsApp',
    contactPrefill: 'Hallo! Ich lese euren Reiseführer "{title}" und habe eine Frage:',
    tocHeading: 'In diesem Artikel',
    tipLabel: 'Gut zu wissen',
    photo: 'Foto',
  },
  fr: {
    summaryHeading: 'En bref',
    contactCta: 'Écrivez-nous sur WhatsApp',
    contactPrefill: 'Bonjour ! Je lis votre guide « {title} » et j\'ai une question :',
    tocHeading: 'Dans ce guide',
    tipLabel: 'Bon à savoir',
    photo: 'Photo',
  },
  it: {
    summaryHeading: 'In breve',
    contactCta: 'Scrivici su WhatsApp',
    contactPrefill: 'Ciao! Sto leggendo la vostra guida "{title}" e ho una domanda:',
    tocHeading: 'In questa guida',
    tipLabel: 'Da sapere',
    photo: 'Foto',
  },
  pt: {
    summaryHeading: 'Em resumo',
    contactCta: 'Fale conosco no WhatsApp',
    contactPrefill: 'Olá! Estou lendo o guia "{title}" e tenho uma pergunta:',
    tocHeading: 'Neste guia',
    tipLabel: 'Bom saber',
    photo: 'Foto',
  },
  he: {
    summaryHeading: 'במבט חטוף',
    contactCta: 'שאלו אותנו בוואטסאפ',
    contactPrefill: 'שלום! אני קורא/ת את המדריך "{title}" ויש לי שאלה:',
    tocHeading: 'במדריך הזה',
    tipLabel: 'כדאי לדעת',
    photo: 'צילום',
  },
  hi: {
    summaryHeading: 'एक नज़र में',
    contactCta: 'WhatsApp पर हमसे पूछें',
    contactPrefill: 'नमस्ते! मैं आपकी गाइड "{title}" पढ़ रहा/रही हूँ और मेरा एक सवाल है:',
    tocHeading: 'इस गाइड में',
    tipLabel: 'जानने योग्य',
    photo: 'फ़ोटो',
  },
  nl: {
    summaryHeading: 'In het kort',
    contactCta: 'Vraag het ons via WhatsApp',
    contactPrefill: 'Hoi! Ik lees jullie gids "{title}" en heb een vraag:',
    tocHeading: 'In deze gids',
    tipLabel: 'Goed om te weten',
    photo: 'Foto',
  },
};

export function blogReadabilityCopy(locale: Locale): BlogReadabilityCopy {
  return copy[locale] ?? copy.en;
}

/** A fact on the summary box: a short label and its value. */
export interface SummaryFact {
  label: string;
  value: string;
}

/** A photo inside an article. Hotlinked from Wikimedia Commons like the heroes. */
export interface BlogPhoto {
  src: string;
  width: number;
  height: number;
  /** Author and licence, e.g. "Jane Doe, CC BY-SA 4.0, via Wikimedia Commons". */
  credit: string;
  /** The file page on Commons. */
  creditHref: string;
  /** Alt text per locale; missing locales fall back to English. */
  alt: Partial<Record<Locale, string>> & { en: string };
}

export function pickLocale<T>(map: Partial<Record<Locale, T>> & { en: T }, locale: Locale): T {
  return map[locale] ?? map.en;
}
