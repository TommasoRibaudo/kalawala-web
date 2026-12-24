import React from 'react';
import { Button } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router-dom';
import type { Locale } from '../../i18n';
import { getMessages } from '../../i18n';
import { bookingPath } from '../../i18n/paths';
import { useDisplayRates } from '../../hooks/useDisplayRates';
import { isPrerender } from '../../utils/isPrerender';
import { localizePrice, PriceFigure } from '../../utils/money';
import { bookStayPath, DatedStay, otherHomesPath, parseDatedStay, readStayQuote, StayQuote } from './datedStay';
import './DatedStayOffer.style.scss';

export interface DatedStayState {
  stay: DatedStay;
  quote: StayQuote | null;
  /** Drops the stay from the URL, bringing back the date picker. */
  clear: () => void;
}

/**
 * The stay in this listing's URL, read after mount only: the prerendered
 * snapshot has no query string, so reading it during the first render would
 * make the client's first render differ from the HTML it hydrates.
 */
export function useDatedStay(apartmentSlug: string): DatedStayState | null {
  const location = useLocation();
  const navigate = useNavigate();
  const [state, setState] = React.useState<{ stay: DatedStay; quote: StayQuote | null } | null>(null);

  React.useEffect(() => {
    if (isPrerender()) return;
    const stay = parseDatedStay(location.search, apartmentSlug);
    setState(stay ? { stay, quote: readStayQuote(apartmentSlug, stay) } : null);
  }, [location.search, apartmentSlug]);

  const clear = React.useCallback(() => {
    navigate({ pathname: location.pathname, hash: location.hash }, { replace: true });
  }, [navigate, location.pathname, location.hash]);

  return React.useMemo(() => (state ? { ...state, clear } : null), [state, clear]);
}

function formatStayDate(date: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));
}

const figureText = (figure: PriceFigure) => (figure.estimate ? `≈ ${figure.text}` : figure.text);

function useStayTotal(quote: StayQuote | null, locale: Locale) {
  const rates = useDisplayRates();
  return quote ? localizePrice(quote.totalCents, quote.currency, locale, rates) : null;
}

interface OfferProps {
  offer: DatedStayState;
  locale: Locale;
  apartmentSlug: string;
}

function useBookAction(offer: DatedStayState, locale: Locale, apartmentSlug: string) {
  const navigate = useNavigate();
  return () => navigate(bookStayPath(bookingPath(locale), offer.stay, apartmentSlug));
}

/** Sidebar card: the searched stay, its total and Book, in place of the date picker. */
export const DatedStayOffer = ({ offer, locale, apartmentSlug }: OfferProps) => {
  const m = getMessages(locale).property;
  const { stay } = offer;
  const total = useStayTotal(offer.quote, locale);
  const book = useBookAction(offer, locale, apartmentSlug);
  const navigate = useNavigate();
  const otherHomes = otherHomesPath(bookingPath(locale), stay);

  return (
    <section className="dated-stay-offer" aria-labelledby="dated-stay-offer-title">
      <h2 className="dated-stay-offer__title" id="dated-stay-offer-title">{m.stayOfferTitle}</h2>
      <p className="dated-stay-offer__dates">
        {formatStayDate(stay.arrivalDate, locale)} – {formatStayDate(stay.departureDate, locale)}
      </p>
      <p className="dated-stay-offer__meta">
        {m.stayOfferNights(stay.nights)} · {m.stayOfferGuests(stay.guests)}
        {stay.nonRefundable && <> · {m.stayOfferNonRefundable}</>}
      </p>
      {total ? (
        <div className="dated-stay-offer__price">
          <span>{m.stayOfferTotal}</span>
          <strong>{figureText(total.primary)}</strong>
          {total.secondary && <small>{figureText(total.secondary)}</small>}
        </div>
      ) : (
        <p className="dated-stay-offer__price-later">{m.stayOfferPriceAtCheckout}</p>
      )}
      <Button className="btn-darker dated-stay-offer__book" type="button" onClick={book}>{m.stayOfferBook}</Button>
      <div className="dated-stay-offer__links">
        <button type="button" className="dated-stay-offer__link" onClick={offer.clear}>{m.stayOfferChangeDates}</button>
        <a className="dated-stay-offer__link" href={otherHomes} onClick={(e) => { e.preventDefault(); navigate(otherHomes); }}>{m.stayOfferOtherHomes}</a>
      </div>
    </section>
  );
};

/** Mobile bottom bar: total (or dates) on the left, Book on the right. */
export const DatedStayStickyBar = ({ offer, locale, apartmentSlug }: OfferProps) => {
  const m = getMessages(locale).property;
  const { stay } = offer;
  const total = useStayTotal(offer.quote, locale);
  const book = useBookAction(offer, locale, apartmentSlug);
  const dates = `${formatStayDate(stay.arrivalDate, locale)} – ${formatStayDate(stay.departureDate, locale)}`;

  return (
    <div className="button-hold fixed-bottom sticky-cta-mobile sticky-cta-mobile--offer">
      <div className="sticky-offer__summary">
        {total ? (
          <>
            <strong className="sticky-offer__total">{figureText(total.primary)}</strong>
            <span className="sticky-offer__dates">{dates} · {m.stayOfferNights(stay.nights)}</span>
          </>
        ) : (
          <>
            <strong className="sticky-offer__total">{dates}</strong>
            <span className="sticky-offer__dates">{m.stayOfferNights(stay.nights)} · {m.stayOfferGuests(stay.guests)}</span>
          </>
        )}
      </div>
      <Button className="btn-darker sticky-cta-button sticky-offer__book" type="button" onClick={book}>{m.stayOfferBook}</Button>
    </div>
  );
};
