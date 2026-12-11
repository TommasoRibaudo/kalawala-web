import { addDays } from './dates';
import { isFreeFor, NightAvailability } from './nearbyStays';

/**
 * Date shortcuts for links into /book, mainly for ads: Meta cannot put a
 * visitor's own dates into a link, so `?when=next-weekend` (or `navidad`,
 * `semana-santa`, `first-available-weekend`…) stands in for them and is
 * resolved on the guest's own "today" (Costa Rica time). The link then opens
 * on live results instead of an empty search form.
 *
 * Fixed shortcuts are worked out from the date alone. "First available" ones
 * need the homes' calendars and are resolved asynchronously by the page.
 *
 * Optional companions: `nights=N` (1–21) overrides the default length;
 * `month=YYYY-MM` makes the first-available shortcuts look inside that month.
 */

export type FixedShortcut =
  | 'this-weekend' | 'next-weekend' | 'next-week' | 'in-days'
  | 'christmas' | 'year-end' | 'easter';
export type AvailabilityShortcut = 'first-available' | 'first-available-weekend';
export type DateShortcut = FixedShortcut | AvailabilityShortcut;

export interface ParsedShortcut {
  shortcut: DateShortcut;
  /** Only for `in-days`: how many days from today the stay starts. */
  days?: number;
}

const ALIASES: Record<string, DateShortcut> = {
  'this-weekend': 'this-weekend', 'weekend': 'this-weekend', 'fin-de-semana': 'this-weekend', 'este-fin-de-semana': 'this-weekend',
  'next-weekend': 'next-weekend', 'proximo-fin-de-semana': 'next-weekend', 'siguiente-fin-de-semana': 'next-weekend',
  'next-week': 'next-week', 'proxima-semana': 'next-week', 'semana-que-viene': 'next-week',
  'christmas': 'christmas', 'navidad': 'christmas',
  'year-end': 'year-end', 'new-year': 'year-end', 'fin-de-ano': 'year-end', 'ano-nuevo': 'year-end',
  'easter': 'easter', 'semana-santa': 'easter',
  'first-available': 'first-available', 'primera-disponible': 'first-available', 'primeras-fechas-disponibles': 'first-available',
  'first-available-weekend': 'first-available-weekend', 'primer-fin-de-semana-disponible': 'first-available-weekend',
};

/** Default stay length per shortcut, when the link carries no `nights`. */
const DEFAULT_NIGHTS: Record<DateShortcut, number> = {
  'this-weekend': 2, 'next-weekend': 2, 'next-week': 7, 'in-days': 3,
  'christmas': 3, 'year-end': 3, 'easter': 4,
  'first-available': 3, 'first-available-weekend': 2,
};

export function parseShortcut(value: string | null): ParsedShortcut | null {
  if (!value) return null;
  const key = value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\s_]+/g, '-');
  const days = key.match(/^(?:in-|en-)?(\d{1,3})-?(?:days|dias|d)$/);
  if (days) {
    const n = Number(days[1]);
    return n >= 0 && n <= 365 ? { shortcut: 'in-days', days: n } : null;
  }
  const shortcut = ALIASES[key];
  return shortcut ? { shortcut } : null;
}

export function isAvailabilityShortcut(shortcut: DateShortcut): shortcut is AvailabilityShortcut {
  return shortcut === 'first-available' || shortcut === 'first-available-weekend';
}

export function shortcutNights(shortcut: DateShortcut, nightsParam: string | null): number {
  const n = Number(nightsParam);
  return Number.isInteger(n) && n >= 1 && n <= 21 ? n : DEFAULT_NIGHTS[shortcut];
}

/** 0 = Sunday … 6 = Saturday, for a YYYY-MM-DD date. */
function weekday(date: string): number {
  return new Date(`${date}T12:00:00Z`).getUTCDay();
}

/** The Friday that starts the coming weekend; a Saturday counts as already in it. */
function comingFriday(today: string): string {
  const day = weekday(today);
  if (day === 6) return addDays(today, -1);
  return addDays(today, (5 - day + 7) % 7);
}

/** Easter Sunday (Gregorian), anonymous algorithm. */
export function easterSunday(year: number): string {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

/** This year's date if it is still ahead, otherwise next year's. */
function nextYearly(today: string, at: (year: number) => string): string {
  const year = Number(today.slice(0, 4));
  const thisYear = at(year);
  return thisYear >= today ? thisYear : at(year + 1);
}

/** Arrival for a fixed shortcut, or null for the availability ones. */
function fixedArrival(parsed: ParsedShortcut, today: string): string | null {
  switch (parsed.shortcut) {
    case 'this-weekend': {
      const friday = comingFriday(today);
      return friday < today ? today : friday;
    }
    case 'next-weekend': return addDays(comingFriday(today), 7);
    case 'next-week': return addDays(today, ((1 - weekday(today) + 7) % 7) || 7);
    case 'in-days': return addDays(today, parsed.days ?? 0);
    case 'christmas': return nextYearly(today, (y) => `${y}-12-23`);
    case 'year-end': return nextYearly(today, (y) => `${y}-12-30`);
    // Semana Santa: arrive Holy Wednesday, leave Easter Sunday (Thursday and
    // Friday are public holidays in Costa Rica).
    case 'easter': return nextYearly(today, (y) => addDays(easterSunday(y), -4));
    default: return null;
  }
}

export interface ResolvedStay {
  arrivalDate: string;
  departureDate: string;
}

export function resolveFixedShortcut(parsed: ParsedShortcut, today: string, nightsParam: string | null): ResolvedStay | null {
  const arrival = fixedArrival(parsed, today);
  if (!arrival) return null;
  const nights = shortcutNights(parsed.shortcut, nightsParam);
  // "This weekend" seen on a Saturday: still leave on Sunday unless told otherwise.
  const departure = parsed.shortcut === 'this-weekend' && nightsParam === null && weekday(arrival) === 6
    ? addDays(arrival, 1)
    : addDays(arrival, nights);
  return { arrivalDate: arrival, departureDate: departure };
}

/** Where a first-available search starts and stops looking. */
export function availabilityWindow(today: string, monthParam: string | null): { from: string; to: string } {
  if (monthParam && /^\d{4}-(0[1-9]|1[0-2])$/.test(monthParam)) {
    const first = `${monthParam}-01`;
    const [y, m] = monthParam.split('-').map(Number);
    const last = addDays(m === 12 ? `${y + 1}-01-01` : `${y}-${String(m + 1).padStart(2, '0')}-01`, -1);
    if (last >= today) return { from: first > today ? first : today, to: last };
  }
  return { from: today, to: addDays(today, 120) };
}

/**
 * The earliest stay of `nights` nights, arriving between `from` and `to`,
 * that at least one home has free. Weekend mode only tries Friday arrivals.
 */
export function findFirstAvailableStay(
  calendars: Record<string, NightAvailability[]>,
  from: string,
  to: string,
  nights: number,
  weekendOnly: boolean,
): (ResolvedStay & { freeSlugs: string[] }) | null {
  const homes = Object.entries(calendars).map(([slug, days]) => [slug, new Map(days.map((d) => [d.date, d]))] as const);
  for (let arrival = from; arrival <= to; arrival = addDays(arrival, 1)) {
    if (weekendOnly && weekday(arrival) !== 5) continue;
    const freeSlugs = homes.filter(([, map]) => isFreeFor(map, arrival, nights)).map(([slug]) => slug);
    if (freeSlugs.length > 0) return { arrivalDate: arrival, departureDate: addDays(arrival, nights), freeSlugs };
  }
  return null;
}
