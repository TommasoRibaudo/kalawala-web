/**
 * A listing page opened from the booking engine's results carries the stay the
 * guest searched for (`arrivalDate`, `departureDate`, `guests`, plus `rate` and
 * `pets` when set). With those, the page offers that exact stay with its price
 * and a Book button instead of asking for the dates again.
 *
 * The price is the one the results card showed, handed over through
 * localStorage (the listing opens in a new tab, which gets no copy of
 * sessionStorage). The listing never runs its own search: a search opens a
 * booking session server-side and would count as a second one in the funnel.
 * Without a fresh handed-over price the offer shows the dates and Book, and the
 * price appears at checkout, which re-searches anyway.
 */
import { routeKeyForSlug } from '../../routes.config';
import { PROPERTY_CAPACITY } from '../../utils/constants';
import { getCostaRicaToday, nightsBetween } from '../../utils/dates';

export interface DatedStay {
  arrivalDate: string;
  departureDate: string;
  guests: number;
  nights: number;
  nonRefundable: boolean;
  withPet: boolean;
}

export interface StayQuote {
  home: string;
  arrivalDate: string;
  departureDate: string;
  guests: number;
  nonRefundable: boolean;
  /** What the results card showed as the total, in `currency` cents. */
  totalCents: number;
  currency: string;
  savedAt: number;
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
// Longer than any stay the engine has quoted, short enough to reject garbage.
const MAX_NIGHTS = 120;
const QUOTE_STORAGE_KEY = 'kalawala_listing_quotes';
// Matches the order of magnitude of a search quote's life on the server: an
// older figure may no longer be the price, so the offer stops showing it.
export const QUOTE_TTL_MS = 30 * 60 * 1000;
const MAX_STORED_QUOTES = 20;

/** Route key for a home ("Geco", "villa-mar", "Villa Mar" all resolve). */
function homeKey(slug: string): string {
  return routeKeyForSlug(slug.replace(/-/g, '')) ?? slug.toLowerCase().replace(/[\s-]/g, '');
}

/** The stay in a listing URL's query, or null when there is none or it is not a valid future stay for this home. */
export function parseDatedStay(search: string, apartmentSlug: string, today: string = getCostaRicaToday()): DatedStay | null {
  const params = new URLSearchParams(search);
  const arrivalDate = params.get('arrivalDate') ?? '';
  const departureDate = params.get('departureDate') ?? '';
  if (!ISO_DATE.test(arrivalDate) || !ISO_DATE.test(departureDate)) return null;
  if (arrivalDate < today) return null;
  const nights = nightsBetween(arrivalDate, departureDate);
  if (nights < 1 || nights > MAX_NIGHTS) return null;
  const guests = Number(params.get('guests') ?? '');
  const capacity = PROPERTY_CAPACITY[apartmentSlug]?.maxGuests;
  if (!Number.isInteger(guests) || guests < 1 || (capacity !== undefined && guests > capacity)) return null;
  return {
    arrivalDate,
    departureDate,
    guests,
    nights,
    nonRefundable: params.get('rate') === 'nonrefundable',
    withPet: params.get('pets') === '1',
  };
}

function stayParams(stay: Pick<DatedStay, 'arrivalDate' | 'departureDate' | 'guests' | 'nonRefundable' | 'withPet'>): URLSearchParams {
  const params = new URLSearchParams({ arrivalDate: stay.arrivalDate, departureDate: stay.departureDate, guests: String(stay.guests) });
  if (stay.nonRefundable) params.set('rate', 'nonrefundable');
  if (stay.withPet) params.set('pets', '1');
  return params;
}

/** A listing URL that carries the stay. */
export function datedListingUrl(listingPath: string, stay: Pick<DatedStay, 'arrivalDate' | 'departureDate' | 'guests' | 'nonRefundable' | 'withPet'>): string {
  return `${listingPath}?${stayParams(stay).toString()}`;
}

/**
 * The booking page for this stay, going straight to checkout for this home
 * (`book=1`): the search runs for a fresh quote, then checkout opens.
 * `src` keeps these searches apart from the sidebar widget's in the funnel.
 */
export function bookStayPath(bookPath: string, stay: DatedStay, apartmentSlug: string): string {
  const params = stayParams(stay);
  params.set('property', apartmentSlug);
  params.set('autoSearch', 'true');
  params.set('src', 'listing_offer');
  params.set('book', '1');
  return `${bookPath}?${params.toString()}`;
}

/** All homes for this stay, as the results page showed them. */
export function otherHomesPath(bookPath: string, stay: DatedStay): string {
  const params = stayParams(stay);
  params.set('autoSearch', 'true');
  params.set('src', 'listing_offer_other_homes');
  return `${bookPath}?${params.toString()}`;
}

function readQuotes(): StayQuote[] {
  try {
    const raw = window.localStorage.getItem(QUOTE_STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as StayQuote[]) : [];
  } catch {
    return [];
  }
}

/** Hands the results card's price to the listing tab it is about to open. */
export function saveStayQuote(quote: Omit<StayQuote, 'savedAt' | 'home'> & { slug: string }, now: number = Date.now()): void {
  try {
    const { slug, ...rest } = quote;
    const entry: StayQuote = { ...rest, home: homeKey(slug), savedAt: now };
    const kept = readQuotes().filter((q) => now - q.savedAt < QUOTE_TTL_MS && !sameStay(q, entry.home, entry));
    window.localStorage.setItem(QUOTE_STORAGE_KEY, JSON.stringify([entry, ...kept].slice(0, MAX_STORED_QUOTES)));
  } catch {
    // Storage full or blocked: the offer simply shows no price.
  }
}

function sameStay(q: StayQuote, home: string, stay: Pick<DatedStay, 'arrivalDate' | 'departureDate' | 'guests' | 'nonRefundable'>): boolean {
  return q.home === home && q.arrivalDate === stay.arrivalDate && q.departureDate === stay.departureDate && q.guests === stay.guests && q.nonRefundable === stay.nonRefundable;
}

/** The handed-over price for exactly this home and stay, if still fresh. */
export function readStayQuote(apartmentSlug: string, stay: DatedStay, now: number = Date.now()): StayQuote | null {
  const home = homeKey(apartmentSlug);
  const match = readQuotes().find((q) => sameStay(q, home, stay));
  if (!match || typeof match.totalCents !== 'number' || now - match.savedAt >= QUOTE_TTL_MS) return null;
  return match;
}
