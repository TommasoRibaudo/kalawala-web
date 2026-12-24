import type { Locale } from '../locales';

/**
 * The weather pages' offer: we help the reader pick an activity that suits the
 * weather. Three versions of one row: `any` for the weather hub, `dry` for the
 * months with a mostly calm sea, `rainy` for the rest.
 *
 * The WhatsApp message opens with the same line as the tour guides' requests
 * (tourOffers.ts), which is what the bot routes on, and leaves the date blank
 * to fill in. It stays English outside Spanish, like theirs.
 */
export type ActivityWeather = 'any' | 'dry' | 'rainy';

interface ActivityOfferCopy {
  title: string;
  subtitle: Record<ActivityWeather, string>;
}

const PREFILL_EN = [
  "Hi! I'd like to book a day tour.", 'Tour: help me choose the best one for the weather', 'Date:', 'People:', 'Pick-up:',
].join('\n');

const PREFILL_ES = [
  '¡Hola! Quiero reservar un tour de un día.', 'Tour: ayúdame a elegir el mejor según el clima', 'Fecha:', 'Personas:', 'Recogida:',
].join('\n');

export const ACTIVITY_OFFER_COPY: Record<Locale, ActivityOfferCopy> = {
  en: {
    title: 'Find the best activity for the weather',
    subtitle: {
      any: "Tell us your dates and we'll help you choose what to do during your stay in Puerto Viejo",
      dry: "Kayak or snorkel when the sea is calm, a chocolate tour if a shower comes. We'll help you choose",
      rainy: "A chocolate tour or a rescue centre on a wet day, kayak or snorkel when the sea is calm. We'll help you choose",
    },
  },
  es: {
    title: 'Encuentra la mejor actividad según el clima',
    subtitle: {
      any: 'Dinos tus fechas y te ayudamos a elegir qué hacer durante tu estadía en Puerto Viejo',
      dry: 'Kayak o snorkel con el mar en calma, un tour de chocolate si cae un aguacero. Te ayudamos a elegir',
      rainy: 'Un tour de chocolate o un centro de rescate si llueve, kayak o snorkel con el mar en calma. Te ayudamos a elegir',
    },
  },
  de: {
    title: 'Finde die beste Aktivität für das Wetter',
    subtitle: {
      any: 'Nenn uns deine Reisedaten und wir helfen dir zu entscheiden, was du in Puerto Viejo unternimmst',
      dry: 'Kajak oder Schnorcheln bei ruhigem Meer, eine Schokoladentour, wenn ein Schauer kommt. Wir helfen dir bei der Wahl',
      rainy: 'Schokoladentour oder Auffangstation bei Regen, Kajak oder Schnorcheln bei ruhigem Meer. Wir helfen dir bei der Wahl',
    },
  },
  fr: {
    title: 'Trouvez la meilleure activité selon la météo',
    subtitle: {
      any: 'Donnez-nous vos dates et nous vous aidons à choisir quoi faire pendant votre séjour à Puerto Viejo',
      dry: "Kayak ou snorkeling quand la mer est calme, visite chocolat s'il y a une averse. Nous vous aidons à choisir",
      rainy: "Visite chocolat ou centre de sauvetage s'il pleut, kayak ou snorkeling quand la mer est calme. Nous vous aidons à choisir",
    },
  },
  it: {
    title: "Trova l'attività migliore per il meteo",
    subtitle: {
      any: 'Dicci le tue date e ti aiutiamo a scegliere cosa fare durante il tuo soggiorno a Puerto Viejo',
      dry: 'Kayak o snorkeling con il mare calmo, un tour del cioccolato se arriva un acquazzone. Ti aiutiamo a scegliere',
      rainy: 'Un tour del cioccolato o un centro di recupero se piove, kayak o snorkeling con il mare calmo. Ti aiutiamo a scegliere',
    },
  },
  pt: {
    title: 'Encontre a melhor atividade para o clima',
    subtitle: {
      any: 'Diga suas datas e ajudamos você a escolher o que fazer durante a sua estadia em Puerto Viejo',
      dry: 'Caiaque ou snorkel com o mar calmo, um tour de chocolate se cair uma pancada de chuva. Ajudamos você a escolher',
      rainy: 'Um tour de chocolate ou um centro de resgate se chover, caiaque ou snorkel com o mar calmo. Ajudamos você a escolher',
    },
  },
  he: {
    title: 'מצאו את הפעילות שהכי מתאימה למזג האוויר',
    subtitle: {
      any: 'ספרו לנו מה התאריכים שלכם ונעזור לכם לבחור מה לעשות בזמן השהות בפוארטו ויאחו',
      dry: 'קיאקים או שנורקלינג כשהים רגוע, סיור שוקולד אם יורד גשם. נעזור לכם לבחור',
      rainy: 'סיור שוקולד או מרכז הצלה ביום גשום, קיאקים או שנורקלינג כשהים רגוע. נעזור לכם לבחור',
    },
  },
  hi: {
    title: 'मौसम के हिसाब से सबसे अच्छी गतिविधि चुनें',
    subtitle: {
      any: 'हमें अपनी तारीखें बताएँ, हम यह चुनने में मदद करेंगे कि प्वेर्तो विएखो में ठहरने के दौरान क्या करें',
      dry: 'समुद्र शांत हो तो कयाकिंग या स्नॉर्कलिंग, बौछार आए तो चॉकलेट टूर। चुनने में हम मदद करेंगे',
      rainy: 'बारिश हो तो चॉकलेट टूर या रेस्क्यू सेंटर, समुद्र शांत हो तो कयाकिंग या स्नॉर्कलिंग। चुनने में हम मदद करेंगे',
    },
  },
  nl: {
    title: 'Vind de beste activiteit voor het weer',
    subtitle: {
      any: 'Geef je data door en we helpen je kiezen wat je tijdens je verblijf in Puerto Viejo gaat doen',
      dry: 'Kajakken of snorkelen bij kalme zee, een chocoladetour als er een bui valt. We helpen je kiezen',
      rainy: 'Een chocoladetour of een opvangcentrum bij regen, kajakken of snorkelen bij kalme zee. We helpen je kiezen',
    },
  },
};

export function activityOfferCopy(locale: Locale, weather: ActivityWeather) {
  const copy = ACTIVITY_OFFER_COPY[locale] ?? ACTIVITY_OFFER_COPY.en;
  return {
    title: copy.title,
    subtitle: copy.subtitle[weather],
    prefill: locale === 'es' ? PREFILL_ES : PREFILL_EN,
  };
}
