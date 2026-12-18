import React, { useEffect, useId, useRef, useState } from 'react';
import type { Locale } from '../../i18n';
import { getMessages } from '../../i18n';
import { bookingLanguage } from '../../i18n/paths';
import {
  trackContactWhatsappClicked,
  type TransferPlace,
  type TransferRoute,
} from '../../services/BookingAnalytics.service';
import {
  MAX_PASSENGERS,
  passengersLabel,
  transferQuoteMessage,
  transferWhatsappUrl,
  WhatsAppGlyph,
} from './transferWhatsapp';
import TransferWhatsAppFloat from './TransferWhatsAppFloat.component';
import './TransferWhatsAppCta.style.scss';

const PLACES: TransferPlace[] = ['puerto_viejo', 'san_jose', 'limon_airport'];
const PASSENGER_CHOICES = Array.from({ length: MAX_PASSENGERS }, (_, i) => i + 1);

type Missing = 'date' | 'passengers' | 'returnDate';

interface TransferWhatsAppCtaProps {
  locale: Locale;
  /** The guide's slug, sent with the click so the funnel can tell guides apart. */
  blogSlug: string;
  /** Where the trip starts when the reader arrives: the route the article is about. */
  from?: TransferPlace;
  /** Where it ends; defaults to Puerto Viejo, or to San José when it starts there. */
  to?: TransferPlace;
}

/** Today as yyyy-mm-dd in the reader's own timezone, which is what a date input compares against. */
function todayIso(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function daysAhead(isoDate: string): number {
  const [y, m, d] = isoDate.split('-').map(Number);
  const [ty, tm, td] = todayIso().split('-').map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(ty, tm - 1, td)) / 86_400_000);
}

/** The non-Puerto Viejo end, the way the older transfer buttons reported it. */
function routeOf(from: TransferPlace, to: TransferPlace): TransferRoute | undefined {
  if (from === 'puerto_viejo' && to !== 'puerto_viejo') return to;
  if (to === 'puerto_viejo' && from !== 'puerto_viejo') return from;
  return undefined;
}

/**
 * Private transfer quote form for the transport guides. The reader picks
 * where from, where to, the date and an optional return date; the button
 * opens the reservations WhatsApp with all of it written out, and the bot
 * there quotes and books the trip. On mobile it also pins a WhatsApp icon
 * above the chat button for the rest of the guide.
 */
const TransferWhatsAppCta: React.FC<TransferWhatsAppCtaProps> = ({ locale, blogSlug, from: initialFrom = 'san_jose', to: initialTo }) => {
  const t = getMessages(locale).blog.transferCta;
  const cardRef = useRef<HTMLElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const returnDateRef = useRef<HTMLInputElement>(null);
  const passengersRef = useRef<HTMLSelectElement>(null);
  const id = useId();

  const [from, setFrom] = useState<TransferPlace>(initialFrom);
  const [to, setTo] = useState<TransferPlace>(
    initialTo ?? (initialFrom === 'puerto_viejo' ? 'san_jose' : 'puerto_viejo'),
  );
  const [date, setDate] = useState('');
  const [roundTrip, setRoundTrip] = useState(false);
  const [returnDate, setReturnDate] = useState('');
  // Empty until the reader picks: the bot needs a real number, not a default.
  const [passengers, setPassengers] = useState('');
  const [hint, setHint] = useState<string | null>(null);
  // Set after mount: the prerendered page would otherwise carry the build day.
  const [minDate, setMinDate] = useState<string | undefined>(undefined);

  useEffect(() => setMinDate(todayIso()), []);

  const changeFrom = (next: TransferPlace) => {
    if (next === to) setTo(from);
    setFrom(next);
  };
  const swap = () => {
    setFrom(to);
    setTo(from);
  };
  const changeDate = (next: string) => {
    setDate(next);
    if (returnDate && next && returnDate < next) setReturnDate('');
    setHint(null);
  };

  const missing: Missing | null = !date
    ? 'date'
    : roundTrip && !returnDate
      ? 'returnDate'
      : !passengers
        ? 'passengers'
        : null;
  const message = missing
    ? null
    : transferQuoteMessage(
      { from, to, date, returnDate: roundTrip ? returnDate : undefined, passengers: Number(passengers) },
      t,
      locale,
    );
  const hints: Record<Missing, string> = {
    date: t.pickDate,
    returnDate: t.pickReturnDate,
    passengers: t.pickPassengers,
  };
  const fields: Record<Missing, React.RefObject<HTMLInputElement | HTMLSelectElement>> = {
    date: dateRef,
    returnDate: returnDateRef,
    passengers: passengersRef,
  };

  const onSubmit = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (missing) {
      event.preventDefault();
      setHint(hints[missing]);
      fields[missing].current?.focus();
      return;
    }
    trackContactWhatsappClicked({
      location: 'blog_transfer',
      language: bookingLanguage(locale),
      transfer_route: routeOf(from, to),
      transfer_from: from,
      transfer_to: to,
      transfer_round_trip: roundTrip,
      transfer_days_ahead: daysAhead(date),
      transfer_passengers: Number(passengers),
      blog_slug: blogSlug,
    });
  };

  return (
    <aside ref={cardRef} className="transfer-whatsapp-cta" aria-label={t.title}>
      <h2 className="transfer-whatsapp-cta__title">{t.title}</h2>
      <p className="transfer-whatsapp-cta__subtitle">{t.subtitle}</p>

      <div className="transfer-quote">
        <div className="transfer-quote__route">
          <label className="transfer-quote__field" htmlFor={`${id}-from`}>
            <span className="transfer-quote__label">{t.fromLabel}</span>
            <select id={`${id}-from`} value={from} onChange={(e) => changeFrom(e.target.value as TransferPlace)}>
              {PLACES.map((place) => <option key={place} value={place}>{t.places[place]}</option>)}
            </select>
          </label>
          <button type="button" className="transfer-quote__swap" onClick={swap} aria-label={t.swapLabel} title={t.swapLabel}>
            <span aria-hidden="true">⇄</span>
          </button>
          <label className="transfer-quote__field" htmlFor={`${id}-to`}>
            <span className="transfer-quote__label">{t.toLabel}</span>
            <select id={`${id}-to`} value={to} onChange={(e) => setTo(e.target.value as TransferPlace)}>
              {PLACES.filter((place) => place !== from).map((place) => <option key={place} value={place}>{t.places[place]}</option>)}
            </select>
          </label>
        </div>

        <div className="transfer-quote__dates">
          <label className="transfer-quote__field" htmlFor={`${id}-date`}>
            <span className="transfer-quote__label">{t.dateLabel}</span>
            <input
              ref={dateRef}
              id={`${id}-date`}
              type="date"
              value={date}
              min={minDate}
              aria-invalid={hint !== null && missing === 'date'}
              onChange={(e) => changeDate(e.target.value)}
            />
          </label>
          <label className="transfer-quote__check" htmlFor={`${id}-round`}>
            <input
              id={`${id}-round`}
              type="checkbox"
              checked={roundTrip}
              onChange={(e) => {
                setRoundTrip(e.target.checked);
                setHint(null);
              }}
            />
            <span>{t.returnTrip}</span>
          </label>
          {roundTrip && (
            <label className="transfer-quote__field" htmlFor={`${id}-return`}>
              <span className="transfer-quote__label">{t.returnDateLabel}</span>
              <input
                ref={returnDateRef}
                id={`${id}-return`}
                type="date"
                value={returnDate}
                min={date || minDate}
                aria-invalid={hint !== null && missing === 'returnDate'}
                onChange={(e) => {
                  setReturnDate(e.target.value);
                  setHint(null);
                }}
              />
            </label>
          )}
        </div>

        <label className="transfer-quote__field transfer-quote__passengers" htmlFor={`${id}-passengers`}>
          <span className="transfer-quote__label">{t.passengersLabel}</span>
          <select
            ref={passengersRef}
            id={`${id}-passengers`}
            value={passengers}
            aria-invalid={hint !== null && missing === 'passengers'}
            onChange={(e) => {
              setPassengers(e.target.value);
              setHint(null);
            }}
          >
            <option value="" disabled>{t.choosePassengers}</option>
            {PASSENGER_CHOICES.map((n) => <option key={n} value={n}>{passengersLabel(n)}</option>)}
          </select>
        </label>

        <a
          className="transfer-whatsapp-cta__button transfer-quote__submit"
          href={message ? transferWhatsappUrl(message) : '#'}
          target="_blank"
          rel="noopener noreferrer"
          aria-disabled={missing !== null}
          aria-describedby={hint ? `${id}-hint` : undefined}
          onClick={onSubmit}
        >
          <WhatsAppGlyph className="transfer-whatsapp-cta__icon" />
          <span>{t.submit}</span>
        </a>
        <p id={`${id}-hint`} className="transfer-quote__hint" role="status">{hint}</p>
      </div>

      <TransferWhatsAppFloat locale={locale} blogSlug={blogSlug} cardRef={cardRef} />
    </aside>
  );
};

export default TransferWhatsAppCta;
