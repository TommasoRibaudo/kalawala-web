import type { Locale } from '../locales';
import type { TourOption } from '../../services/BookingAnalytics.service';

/**
 * The rows the tour guides show in PartnerOffers: Exploradores Outdoors day
 * trips and the shared shuttle, plus the private transfer the shuttle is
 * compared with. Titles and subtitles are in every locale; the prefill stays
 * English outside Spanish (see below).
 *
 * The prefill is what the reader sends on WhatsApp. It is one fact per line
 * (the tour or option, then the blanks the bot needs filled) so the bot can
 * route it to tours or transport without guessing, and never to a home stay.
 * The bot's routing evals replay these exact strings: change them together.
 */
export interface TourOfferCopy {
  title: string;
  subtitle: string;
  prefill: string;
}

interface TourOffersCopy {
  /** Button text on a row. */
  book: string;
  /** Label of the floating WhatsApp icon on mobile. */
  floatLabel: string;
  options: Record<TourOption, TourOfferCopy>;
}

const tourLines = (tour: string) =>
  ["Hi! I'd like to book a day tour.", `Tour: ${tour}`, 'Date:', 'People:', 'Pick-up:'].join('\n');

const transferLines = (option: string) =>
  ["Hi! I'd like to book a transfer.", `Option: ${option}`, 'To:', 'Date:', 'People:', 'Pick-up:'].join('\n');

const tourLinesEs = (tour: string) =>
  ['¡Hola! Quiero reservar un tour de un día.', `Tour: ${tour}`, 'Fecha:', 'Personas:', 'Recogida:'].join('\n');

const transferLinesEs = (option: string) =>
  ['¡Hola! Quiero reservar un traslado.', `Opción: ${option}`, 'Destino:', 'Fecha:', 'Personas:', 'Recogida:'].join('\n');

const COPY: Partial<Record<Locale, TourOffersCopy>> = {
  en: {
    book: 'Book',
    floatLabel: 'Book this trip on WhatsApp',
    options: {
      pacuare: {
        title: 'Pacuare River rafting, 1 day',
        subtitle: '$99 + IVA per person · ages 12 and up · breakfast and lunch',
        prefill: tourLines('Pacuare rafting, 1 day'),
      },
      reventazon: {
        title: 'Reventazón River rafting, 1 day',
        subtitle: '$99 + IVA per person · class II-III, good for first-timers',
        prefill: tourLines('Reventazón rafting, 1 day'),
      },
      caribbean_half_day: {
        title: 'Caribbean half-day tour',
        subtitle: '$65 + IVA per person · kayak, snorkel, chocolate or Gandoca-Manzanillo',
        prefill: tourLines('Caribbean half day'),
      },
      caribbean_3in1: {
        title: 'Caribbean 3-in-1',
        subtitle: '$99 + IVA per person · three activities in one day',
        prefill: tourLines('Caribbean 3-in-1'),
      },
      caribbean_full_day: {
        title: 'Caribbean full day with a rescue centre',
        subtitle: '$129 + IVA per person · Jaguar Rescue Center or the Sloth Sanctuary',
        prefill: tourLines('Caribbean full day'),
      },
      shuttle: {
        title: 'Shared shuttle',
        subtitle: '$65 + IVA per person · San José, Arenal or Tortuguero · early start',
        prefill: transferLines('Shared shuttle'),
      },
      private_transfer: {
        title: 'Private transfer',
        subtitle: 'Your group only · door to door · you choose the time',
        prefill: transferLines('Private transfer'),
      },
    },
  },
  es: {
    book: 'Reservar',
    floatLabel: 'Reserva este viaje por WhatsApp',
    options: {
      pacuare: {
        title: 'Rafting en el río Pacuare, 1 día',
        subtitle: '$99 + IVA por persona · desde 12 años · desayuno y almuerzo',
        prefill: tourLinesEs('Rafting en el Pacuare, 1 día'),
      },
      reventazon: {
        title: 'Rafting en el río Reventazón, 1 día',
        subtitle: '$99 + IVA por persona · clase II-III, ideal para debutantes',
        prefill: tourLinesEs('Rafting en el Reventazón, 1 día'),
      },
      caribbean_half_day: {
        title: 'Tour de medio día en el Caribe',
        subtitle: '$65 + IVA por persona · kayak, snorkel, chocolate o Gandoca-Manzanillo',
        prefill: tourLinesEs('Medio día en el Caribe'),
      },
      caribbean_3in1: {
        title: 'Caribe 3 en 1',
        subtitle: '$99 + IVA por persona · tres actividades en un día',
        prefill: tourLinesEs('Caribe 3 en 1'),
      },
      caribbean_full_day: {
        title: 'Día completo en el Caribe con centro de rescate',
        subtitle: '$129 + IVA por persona · Jaguar Rescue Center o Sloth Sanctuary',
        prefill: tourLinesEs('Día completo en el Caribe'),
      },
      shuttle: {
        title: 'Shuttle compartido',
        subtitle: '$65 + IVA por persona · San José, Arenal o Tortuguero · sale temprano',
        prefill: transferLinesEs('Shuttle compartido'),
      },
      private_transfer: {
        title: 'Transfer privado',
        subtitle: 'Solo tu grupo · puerta a puerta · tú eliges la hora',
        prefill: transferLinesEs('Transfer privado'),
      },
    },
  },
  de: {
    book: 'Buchen',
    floatLabel: 'Diese Reise über WhatsApp buchen',
    options: {
      pacuare: {
        title: 'Rafting auf dem Río Pacuare, 1 Tag',
        subtitle: '$99 + IVA pro Person · ab 12 Jahren · Frühstück und Mittagessen',
        prefill: tourLines('Pacuare rafting, 1 day'),
      },
      reventazon: {
        title: 'Rafting auf dem Río Reventazón, 1 Tag',
        subtitle: '$99 + IVA pro Person · Klasse II-III, gut für Einsteiger',
        prefill: tourLines('Reventazón rafting, 1 day'),
      },
      caribbean_half_day: {
        title: 'Karibik-Halbtagestour',
        subtitle: '$65 + IVA pro Person · Kajak, Schnorcheln, Schokolade oder Gandoca-Manzanillo',
        prefill: tourLines('Caribbean half day'),
      },
      caribbean_3in1: {
        title: 'Karibik 3-in-1',
        subtitle: '$99 + IVA pro Person · drei Aktivitäten an einem Tag',
        prefill: tourLines('Caribbean 3-in-1'),
      },
      caribbean_full_day: {
        title: 'Karibik-Tagestour mit Auffangstation',
        subtitle: '$129 + IVA pro Person · Jaguar Rescue Center oder Sloth Sanctuary',
        prefill: tourLines('Caribbean full day'),
      },
      shuttle: {
        title: 'Sammelshuttle',
        subtitle: '$65 + IVA pro Person · San José, Arenal oder Tortuguero · früher Start',
        prefill: transferLines('Shared shuttle'),
      },
      private_transfer: {
        title: 'Privattransfer',
        subtitle: 'Nur deine Gruppe · von Tür zu Tür · du wählst die Uhrzeit',
        prefill: transferLines('Private transfer'),
      },
    },
  },
  fr: {
    book: 'Réserver',
    floatLabel: 'Réserver ce trajet sur WhatsApp',
    options: {
      pacuare: {
        title: 'Rafting sur le río Pacuare, 1 jour',
        subtitle: '$99 + IVA par personne · dès 12 ans · petit-déjeuner et déjeuner',
        prefill: tourLines('Pacuare rafting, 1 day'),
      },
      reventazon: {
        title: 'Rafting sur le río Reventazón, 1 jour',
        subtitle: '$99 + IVA par personne · classe II-III, idéal pour débuter',
        prefill: tourLines('Reventazón rafting, 1 day'),
      },
      caribbean_half_day: {
        title: 'Demi-journée dans la Caraïbe',
        subtitle: '$65 + IVA par personne · kayak, snorkeling, chocolat ou Gandoca-Manzanillo',
        prefill: tourLines('Caribbean half day'),
      },
      caribbean_3in1: {
        title: 'Caraïbe 3 en 1',
        subtitle: '$99 + IVA par personne · trois activités en une journée',
        prefill: tourLines('Caribbean 3-in-1'),
      },
      caribbean_full_day: {
        title: 'Journée dans la Caraïbe avec un centre de sauvetage',
        subtitle: '$129 + IVA par personne · Jaguar Rescue Center ou Sloth Sanctuary',
        prefill: tourLines('Caribbean full day'),
      },
      shuttle: {
        title: 'Navette partagée',
        subtitle: '$65 + IVA par personne · San José, Arenal ou Tortuguero · départ matinal',
        prefill: transferLines('Shared shuttle'),
      },
      private_transfer: {
        title: 'Transfert privé',
        subtitle: "Votre groupe seulement · porte à porte · vous choisissez l'heure",
        prefill: transferLines('Private transfer'),
      },
    },
  },
  it: {
    book: 'Prenota',
    floatLabel: 'Prenota questo viaggio su WhatsApp',
    options: {
      pacuare: {
        title: 'Rafting sul fiume Pacuare, 1 giorno',
        subtitle: '$99 + IVA a persona · dai 12 anni · colazione e pranzo',
        prefill: tourLines('Pacuare rafting, 1 day'),
      },
      reventazon: {
        title: 'Rafting sul fiume Reventazón, 1 giorno',
        subtitle: '$99 + IVA a persona · classe II-III, adatto a chi inizia',
        prefill: tourLines('Reventazón rafting, 1 day'),
      },
      caribbean_half_day: {
        title: 'Tour di mezza giornata nel Caribe',
        subtitle: '$65 + IVA a persona · kayak, snorkeling, cioccolato o Gandoca-Manzanillo',
        prefill: tourLines('Caribbean half day'),
      },
      caribbean_3in1: {
        title: 'Caribe 3 in 1',
        subtitle: '$99 + IVA a persona · tre attività in un giorno',
        prefill: tourLines('Caribbean 3-in-1'),
      },
      caribbean_full_day: {
        title: 'Giornata intera nel Caribe con un centro di recupero',
        subtitle: '$129 + IVA a persona · Jaguar Rescue Center o Sloth Sanctuary',
        prefill: tourLines('Caribbean full day'),
      },
      shuttle: {
        title: 'Navetta condivisa',
        subtitle: '$65 + IVA a persona · San José, Arenal o Tortuguero · partenza presto',
        prefill: transferLines('Shared shuttle'),
      },
      private_transfer: {
        title: 'Transfer privato',
        subtitle: "Solo il tuo gruppo · porta a porta · scegli tu l'orario",
        prefill: transferLines('Private transfer'),
      },
    },
  },
  pt: {
    book: 'Reservar',
    floatLabel: 'Reserve esta viagem pelo WhatsApp',
    options: {
      pacuare: {
        title: 'Rafting no rio Pacuare, 1 dia',
        subtitle: '$99 + IVA por pessoa · a partir de 12 anos · café da manhã e almoço',
        prefill: tourLines('Pacuare rafting, 1 day'),
      },
      reventazon: {
        title: 'Rafting no rio Reventazón, 1 dia',
        subtitle: '$99 + IVA por pessoa · classe II-III, bom para iniciantes',
        prefill: tourLines('Reventazón rafting, 1 day'),
      },
      caribbean_half_day: {
        title: 'Passeio de meio dia no Caribe',
        subtitle: '$65 + IVA por pessoa · caiaque, snorkel, chocolate ou Gandoca-Manzanillo',
        prefill: tourLines('Caribbean half day'),
      },
      caribbean_3in1: {
        title: 'Caribe 3 em 1',
        subtitle: '$99 + IVA por pessoa · três atividades em um dia',
        prefill: tourLines('Caribbean 3-in-1'),
      },
      caribbean_full_day: {
        title: 'Dia inteiro no Caribe com centro de resgate',
        subtitle: '$129 + IVA por pessoa · Jaguar Rescue Center ou Sloth Sanctuary',
        prefill: tourLines('Caribbean full day'),
      },
      shuttle: {
        title: 'Shuttle compartilhado',
        subtitle: '$65 + IVA por pessoa · San José, Arenal ou Tortuguero · sai cedo',
        prefill: transferLines('Shared shuttle'),
      },
      private_transfer: {
        title: 'Transfer privado',
        subtitle: 'Só o seu grupo · porta a porta · você escolhe o horário',
        prefill: transferLines('Private transfer'),
      },
    },
  },
  he: {
    book: 'להזמנה',
    floatLabel: 'הזמינו את הטיול הזה בוואטסאפ',
    options: {
      pacuare: {
        title: 'רפטינג בנהר Pacuare, יום אחד',
        subtitle: '$99 + IVA לאדם · מגיל 12 · ארוחת בוקר וצהריים',
        prefill: tourLines('Pacuare rafting, 1 day'),
      },
      reventazon: {
        title: 'רפטינג בנהר Reventazón, יום אחד',
        subtitle: '$99 + IVA לאדם · דרגה II-III, מתאים למתחילים',
        prefill: tourLines('Reventazón rafting, 1 day'),
      },
      caribbean_half_day: {
        title: 'סיור חצי יום בקריביים',
        subtitle: '$65 + IVA לאדם · קיאקים, שנורקלינג, שוקולד או Gandoca-Manzanillo',
        prefill: tourLines('Caribbean half day'),
      },
      caribbean_3in1: {
        title: 'קריביים 3 ב-1',
        subtitle: '$99 + IVA לאדם · שלוש פעילויות ביום אחד',
        prefill: tourLines('Caribbean 3-in-1'),
      },
      caribbean_full_day: {
        title: 'יום מלא בקריביים עם מרכז הצלה',
        subtitle: '$129 + IVA לאדם · Jaguar Rescue Center או Sloth Sanctuary',
        prefill: tourLines('Caribbean full day'),
      },
      shuttle: {
        title: 'שאטל משותף',
        subtitle: '$65 + IVA לאדם · San José, Arenal או Tortuguero · יציאה מוקדמת',
        prefill: transferLines('Shared shuttle'),
      },
      private_transfer: {
        title: 'הסעה פרטית',
        subtitle: 'רק הקבוצה שלכם · מדלת לדלת · אתם בוחרים את השעה',
        prefill: transferLines('Private transfer'),
      },
    },
  },
  hi: {
    book: 'बुक करें',
    floatLabel: 'यह ट्रिप WhatsApp पर बुक करें',
    options: {
      pacuare: {
        title: 'Pacuare नदी में राफ़्टिंग, 1 दिन',
        subtitle: '$99 + IVA प्रति व्यक्ति · 12 साल और उससे ऊपर · नाश्ता और दोपहर का खाना',
        prefill: tourLines('Pacuare rafting, 1 day'),
      },
      reventazon: {
        title: 'Reventazón नदी में राफ़्टिंग, 1 दिन',
        subtitle: '$99 + IVA प्रति व्यक्ति · क्लास II-III, पहली बार वालों के लिए अच्छा',
        prefill: tourLines('Reventazón rafting, 1 day'),
      },
      caribbean_half_day: {
        title: 'कैरिबियन में आधे दिन का टूर',
        subtitle: '$65 + IVA प्रति व्यक्ति · कयाकिंग, स्नॉर्कलिंग, चॉकलेट या Gandoca-Manzanillo',
        prefill: tourLines('Caribbean half day'),
      },
      caribbean_3in1: {
        title: 'कैरिबियन 3-इन-1',
        subtitle: '$99 + IVA प्रति व्यक्ति · एक दिन में तीन गतिविधियाँ',
        prefill: tourLines('Caribbean 3-in-1'),
      },
      caribbean_full_day: {
        title: 'रेस्क्यू सेंटर के साथ कैरिबियन में पूरा दिन',
        subtitle: '$129 + IVA प्रति व्यक्ति · Jaguar Rescue Center या Sloth Sanctuary',
        prefill: tourLines('Caribbean full day'),
      },
      shuttle: {
        title: 'साझा शटल',
        subtitle: '$65 + IVA प्रति व्यक्ति · San José, Arenal या Tortuguero · सुबह जल्दी रवानगी',
        prefill: transferLines('Shared shuttle'),
      },
      private_transfer: {
        title: 'प्राइवेट ट्रांसफर',
        subtitle: 'सिर्फ़ आपका ग्रुप · घर से घर तक · समय आप चुनें',
        prefill: transferLines('Private transfer'),
      },
    },
  },
  nl: {
    book: 'Boeken',
    floatLabel: 'Boek deze trip via WhatsApp',
    options: {
      pacuare: {
        title: 'Raften op de Pacuare-rivier, 1 dag',
        subtitle: '$99 + IVA per persoon · vanaf 12 jaar · ontbijt en lunch',
        prefill: tourLines('Pacuare rafting, 1 day'),
      },
      reventazon: {
        title: 'Raften op de Reventazón-rivier, 1 dag',
        subtitle: '$99 + IVA per persoon · klasse II-III, goed voor beginners',
        prefill: tourLines('Reventazón rafting, 1 day'),
      },
      caribbean_half_day: {
        title: 'Caribische halvedagtour',
        subtitle: '$65 + IVA per persoon · kajak, snorkelen, chocolade of Gandoca-Manzanillo',
        prefill: tourLines('Caribbean half day'),
      },
      caribbean_3in1: {
        title: 'Caribisch 3-in-1',
        subtitle: '$99 + IVA per persoon · drie activiteiten op één dag',
        prefill: tourLines('Caribbean 3-in-1'),
      },
      caribbean_full_day: {
        title: 'Hele dag Caribisch gebied met een opvangcentrum',
        subtitle: '$129 + IVA per persoon · Jaguar Rescue Center of Sloth Sanctuary',
        prefill: tourLines('Caribbean full day'),
      },
      shuttle: {
        title: 'Gedeelde shuttle',
        subtitle: '$65 + IVA per persoon · San José, Arenal of Tortuguero · vroeg vertrek',
        prefill: transferLines('Shared shuttle'),
      },
      private_transfer: {
        title: 'Privétransfer',
        subtitle: 'Alleen jouw groep · van deur tot deur · jij kiest de tijd',
        prefill: transferLines('Private transfer'),
      },
    },
  },
};

export function tourOffersCopy(locale: Locale): TourOffersCopy {
  return COPY[locale] ?? COPY.en!;
}
