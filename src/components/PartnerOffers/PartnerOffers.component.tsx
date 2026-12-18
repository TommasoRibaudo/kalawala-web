import React, { useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapLocationDot, faMotorcycle, faVanShuttle, type IconDefinition } from '@fortawesome/free-solid-svg-icons';
import type { Locale } from '../../i18n';
import { getMessages } from '../../i18n';
import { bookingLanguage } from '../../i18n/paths';
import {
  trackContactWhatsappClicked,
  type TransferPlace,
  type TransferRoute,
  type WhatsappClickLocation,
} from '../../services/BookingAnalytics.service';
import { transferWhatsappUrl, WhatsAppGlyph } from '../TransferWhatsAppCta/transferWhatsapp';
import TransferWhatsAppFloat from '../TransferWhatsAppCta/TransferWhatsAppFloat.component';
import './PartnerOffers.style.scss';

/**
 * What we arrange for guests through partners: a private transfer (Marjorie),
 * quads, scooters and buggies to rent, and guided quad and buggy tours (both
 * Mistery Jungle). Every row opens the reservations WhatsApp with the request
 * typed out; the bot there offers it, takes the details and passes it on.
 */
export type PartnerOffer = 'rental' | 'tour' | 'transfer';

const ICONS: Record<PartnerOffer, IconDefinition> = {
  rental: faMotorcycle,
  tour: faMapLocationDot,
  transfer: faVanShuttle,
};

const LOCATIONS: Record<PartnerOffer, WhatsappClickLocation> = {
  rental: 'blog_rental',
  tour: 'blog_tour',
  transfer: 'blog_transfer',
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
}

/** The non-Puerto Viejo end, the way the transfer clicks have always reported it. */
function routeOf(from?: TransferPlace, to?: TransferPlace): TransferRoute | undefined {
  if (from === 'puerto_viejo' && to && to !== 'puerto_viejo') return to;
  if (to === 'puerto_viejo' && from && from !== 'puerto_viejo') return from;
  return undefined;
}

const PartnerOffers: React.FC<PartnerOffersProps> = ({ locale, blogSlug, offers, transferFrom, transferTo }) => {
  const messages = getMessages(locale).blog;
  const t = messages.partnerOffers;
  const places = messages.transferCta.places;
  const blockRef = useRef<HTMLElement>(null);

  // A route given by one end only runs to or from Puerto Viejo.
  const to = transferTo ?? (transferFrom && transferFrom !== 'puerto_viejo' ? 'puerto_viejo' : undefined);
  const from = transferFrom ?? (transferTo && transferTo !== 'puerto_viejo' ? 'puerto_viejo' : undefined);

  const prefill = (offer: PartnerOffer): string => {
    if (offer === 'transfer' && from && to) {
      return t.transfer.prefillRoute.replace('{from}', places[from]).replace('{to}', places[to]);
    }
    return t[offer].prefill;
  };

  const track = (offer: PartnerOffer) => trackContactWhatsappClicked({
    location: LOCATIONS[offer],
    language: bookingLanguage(locale),
    blog_slug: blogSlug,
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
        <span className="partner-offers__title">{t[offer].title}</span>
        <span className="partner-offers__subtitle">{t[offer].subtitle}</span>
      </span>
      <span className="partner-offers__cta">
        <WhatsAppGlyph className="partner-offers__glyph" />
        {offer === 'transfer' ? t.quote : t.ask}
      </span>
    </a>
  );

  if (!offers.length) return null;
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
    </aside>
  );
};

export default PartnerOffers;
