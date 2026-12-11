import { addDays, nightsBetween } from './dates';

/** One night of one home's calendar, as `GET /api/calendar/:slug` reports it. */
export interface NightAvailability {
  date: string;
  available: boolean;
  minStay: number | null;
}

export interface NearbyStay {
  arrivalDate: string;
  departureDate: string;
  /** Days from the searched arrival; negative is earlier. */
  offsetDays: number;
  /** Homes free for every night of this stay. */
  freeSlugs: string[];
}

/** Arrivals tried, nearest first: a week either side, then up to two weeks later. */
const OFFSETS: number[] = (() => {
  const near: number[] = [];
  for (let d = 1; d <= 7; d += 1) near.push(d, -d);
  return [...near, 10, 14];
})();

/** Months ("YYYY-MM") a nearby-stay lookup needs calendars for. */
export function monthsToLoad(arrivalDate: string, departureDate: string): string[] {
  const first = addDays(arrivalDate, -7).slice(0, 7);
  const last = addDays(departureDate, 14).slice(0, 7);
  const months: string[] = [];
  let cursor = `${first}-01`;
  while (cursor.slice(0, 7) <= last) {
    months.push(cursor.slice(0, 7));
    const [y, m] = cursor.split('-').map(Number);
    cursor = m === 12 ? `${y + 1}-01-01` : `${y}-${String(m + 1).padStart(2, '0')}-01`;
  }
  return months;
}

export function isFreeFor(nights: Map<string, NightAvailability>, arrival: string, length: number): boolean {
  const first = nights.get(arrival);
  if (!first || !first.available) return false;
  if (typeof first.minStay === 'number' && first.minStay > length) return false;
  for (let i = 1; i < length; i += 1) {
    if (!nights.get(addDays(arrival, i))?.available) return false;
  }
  return true;
}

/**
 * Stays of the same length near the dates a guest searched, for when that
 * search came back empty. In PostHog about one search in seven found no home
 * free, and the empty page only said "try other dates" — most guests left
 * rather than guessing. A night missing from a calendar counts as taken.
 */
export function findNearbyStays(
  calendars: Record<string, NightAvailability[]>,
  arrivalDate: string,
  departureDate: string,
  today: string,
  maxOptions = 3,
): NearbyStay[] {
  const length = nightsBetween(arrivalDate, departureDate);
  if (length < 1) return [];

  const bySlug = Object.entries(calendars).map(([slug, days]) => [slug, new Map(days.map((d) => [d.date, d]))] as const);
  const options: NearbyStay[] = [];

  for (const offsetDays of OFFSETS) {
    if (options.length >= maxOptions) break;
    const arrival = addDays(arrivalDate, offsetDays);
    if (arrival < today) continue;
    const freeSlugs = bySlug.filter(([, nights]) => isFreeFor(nights, arrival, length)).map(([slug]) => slug);
    if (freeSlugs.length === 0) continue;
    options.push({ arrivalDate: arrival, departureDate: addDays(arrival, length), offsetDays, freeSlugs });
  }

  return options.sort((a, b) => a.arrivalDate.localeCompare(b.arrivalDate));
}
