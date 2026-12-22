import React, { useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBusSimple, faCarSide, faCloudSunRain, faMapLocationDot, faMotorcycle, faUmbrellaBeach, faVanShuttle, faWater, type IconDefinition } from '@fortawesome/free-solid-svg-icons';
import type { Locale } from '../../i18n';
import { getMessages } from '../../i18n';
import { bookingLanguage } from '../../i18n/paths';
import {
  trackContactWhatsappClicked,
  type TourOption,
  type TransferPlace,
  type TransferRoute,
  type WhatsappClickLocation,
} from '../../services/BookingAnalytics.service';
import { transferWhatsappUrl, WhatsAppGlyph } from '../TransferWhatsAppCta/transferWhatsapp';
import TransferWhatsAppFloat from '../TransferWhatsAppCta/TransferWhatsAppFloat.component';
import { tourOffersCopy } from '../../i18n/content/tourOffers';
import { activityOfferCopy, type ActivityWeather } from '../../i18n/content/activityOffer';
import './PartnerOffers.style.scss';

/**
 * What we arrange for guests through partners: a private transfer (Marjorie),
 * quads, scooters and buggies to rent, and guided quad and buggy tours (both
 * Mistery Jungle). Every row opens the reservations WhatsApp with the request
 * typed out; the bot there offers it, takes the details and passes it on.
 */
export type PartnerOffer = 'rental' | 'tour' | 'transfer' | 'activity' | TourOption;

/**
 * The tour guides' rows: Exploradores Outdoors day trips and shuttle, and the
 * private transfer set next to the shuttle. Their request is one fact per
 * line (see i18n/content/tourOffers.ts), unlike the one-sentence requests of
 * the rental, quad tour and route transfer rows.
 */
const TOUR_OPTIONS: readonly TourOption[] = [
  'pacuare', 'reventazon', 'caribbean_half_day', 'caribbean_3in1', 'caribbean_full_day', 'shuttle', 'private_transfer',
];

export function isTourOption(offer: PartnerOffer): offer is TourOption {
  return (TOUR_OPTIONS as readonly string[]).includes(offer);
}

const ICONS: Record<PartnerOffer, IconDefinition> = {
  rental: faMotorcycle,
  tour: faMapLocationDot,
  transfer: faVanShuttle,
  activity: faCloudSunRain,
  pacuare: faWater,
  reventazon: faWater,
  caribbean_half_day: faUmbrellaBeach,
  caribbean_3in1: faUmbrellaBeach,
  caribbean_full_day: faUmbrellaBeach,
  shuttle: faBusSimple,
  private_transfer: faCarSide,
};

/** The private transfer stays a transfer click wherever it is offered. */
const LOCATIONS: Record<PartnerOffer, WhatsappClickLocation> = {
  rental: 'blog_rental',
  tour: 'blog_tour',
  transfer: 'blog_transfer',
  activity: 'blog_tour',
  pacuare: 'blog_tour',
  reventazon: 'blog_tour',
  caribbean_half_day: 'blog_tour',
  caribbean_3in1: 'blog_tour',
  caribbean_full_day: 'blog_tour',
  shuttle: 'blog_tour',
  private_transfer: 'blog_transfer',
};

interface PartnerOffersProps {
  locale: Locale;
  /** The guide's slug, sent with each click so the funnel can tell guides apart. */
  blogSlug: string;
  /** Only the offers that fit what the page is about, in the order to show them. One renders as a single line. */
  offers: PartnerOffer[];
  /** A transfer tied to the route the page is about: the request names it. */
  transferFrom?: TransferPlace;
  transferTo?: TransferPlace;
  /** For the `activity` offer: the weather the page is about. */
  weather?: ActivityWeather;
}

/** The non-Puerto Viejo end, the way the transfer clicks have always reported it. */
function routeOf(from?: TransferPlace, to?: TransferPlace): TransferRoute | undefined {
  if (from === 'puerto_viejo' && to && to !== 'puerto_viejo') return to;
  if (to === 'puerto_viejo' && from && from !== 'puerto_viejo') return from;
  return undefined;
}

const PartnerOffers: React.FC<PartnerOffersProps> = ({ locale, blogSlug, offers, transferFrom, transferTo, weather = 'any' }) => {
  const messages = getMessages(locale).blog;
  const t = messages.partnerOffers;
  const places = messages.transferCta.places;
  const tours = tourOffersCopy(locale);
  const blockRef = useRef<HTMLElement>(null);

  // A route given by one end only runs to or from Puerto Viejo.
  const to = transferTo ?? (transferFrom && transferFrom !== 'puerto_viejo' ? 'puerto_viejo' : undefined);
  const from = transferFrom ?? (transferTo && transferTo !== 'puerto_viejo' ? 'puerto_viejo' : undefined);

  const copy = (offer: PartnerOffer) => {
    if (offer === 'activity') return activityOfferCopy(locale, weather);
    return isTourOption(offer) ? tours.options[offer] : t[offer];
  };

  const prefill = (offer: PartnerOffer): string => {
    if (isTourOption(offer)) return tours.options[offer].prefill;
    if (offer === 'transfer' && from && to) {
      return t.transfer.prefillRoute.replace('{from}', places[from]).replace('{to}', places[to]);
    }
    return copy(offer).prefill;
  };

  const track = (offer: PartnerOffer) => trackContactWhatsappClicked({
    location: LOCATIONS[offer],
    language: bookingLanguage(locale),
    blog_slug: blogSlug,
    ...(isTourOption(offer) ? { tour_option: offer } : {}),
    ...(offer === 'activity' ? { tour_option: 'help_me_choose' as const } : {}),
    ...(offer === 'transfer' && from && to ? { transfer_route: routeOf(from, to), transfer_from: from, transfer_to: to } : {}),
  });

  const row = (offer: PartnerOffer) => (
    <a
      key={offer}
      className="partner-offers__row"
      href={transferWhatsappUrl(prefill(offer))}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track(offer)}
    >
      <FontAwesomeIcon className="partner-offers__icon" icon={ICONS[offer]} aria-hidden="true" />
      <span className="partner-offers__text">
        <span className="partner-offers__title">{copy(offer).title}</span>
        <span className="partner-offers__subtitle">{copy(offer).subtitle}</span>
      </span>
      <span className="partner-offers__cta">
        <WhatsAppGlyph className="partner-offers__glyph" />
        {isTourOption(offer) ? tours.book : offer === 'transfer' ? t.quote : t.ask}
      </span>
    </a>
  );

  if (!offers.length) return null;
  const firstTour = offers.find(isTourOption);
  const single = offers.length === 1;

  return (
    <aside
      ref={blockRef}
      className={`partner-offers${single ? ' partner-offers--single' : ''}`}
      aria-label={t.heading}
    >
      {!single && <p className="partner-offers__heading">{t.heading}</p>}
      {offers.map(row)}
      {offers.includes('transfer') && <TransferWhatsAppFloat locale={locale} blogSlug={blogSlug} cardRef={blockRef} />}
      {/* On a tour guide the icon asks for the page's first option, the trip the guide is about. */}
      {!offers.includes('transfer') && firstTour && (
        <TransferWhatsAppFloat
          locale={locale}
          blogSlug={blogSlug}
          cardRef={blockRef}
          prefill={tours.options[firstTour].prefill}
          label={tours.floatLabel}
          location="blog_tour_float"
          tourOption={firstTour}
        />
      )}
    </aside>
  );
};

export default PartnerOffers;
