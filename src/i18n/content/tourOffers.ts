import type { Locale } from '../locales';
import type { TourOption } from '../../services/BookingAnalytics.service';

/**
 * The rows the tour guides show in PartnerOffers: Exploradores Outdoors day
 * trips and the shared shuttle, plus the private transfer the shuttle is
 * compared with. Written in English and Spanish only, like the guides
 * themselves; every other locale gets the English rows.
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
};

export function tourOffersCopy(locale: Locale): TourOffersCopy {
  return COPY[locale] ?? COPY.en!;
}
