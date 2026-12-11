import type { BookingLanguage } from './BookingApi.service';
import { loadCalendarMonth } from './calendarMonthCache';
import { PROPERTY_CAPACITY } from '../utils/constants';
import { addDays } from '../utils/dates';
import type { NightAvailability } from '../utils/nearbyStays';
import {
  availabilityWindow, AvailabilityShortcut, findFirstAvailableStay, ResolvedStay, shortcutNights,
} from '../utils/dateShortcuts';

/** Homes whose calendars matter for this many guests: big enough and still on the market. */
export function calendarSlugsForGuests(guests: number, isBookable: (slug: string) => boolean): string[] {
  return Object.entries(PROPERTY_CAPACITY)
    .filter(([slug, capacity]) => capacity.maxGuests >= guests && isBookable(slug))
    .map(([slug]) => slug);
}

/** Each home's nights for these months; a month that fails to load is simply missing. */
export async function loadCalendars(slugs: string[], months: string[], language: BookingLanguage): Promise<Record<string, NightAvailability[]>> {
  const entries = await Promise.all(slugs.map(async (slug) => {
    const results = await Promise.allSettled(months.map((month) => loadCalendarMonth(slug, month, language)));
    return [slug, results.flatMap((r) => (r.status === 'fulfilled' ? r.value.days : []))] as const;
  }));
  return Object.fromEntries(entries);
}

function nextMonth(month: string): string {
  const [y, m] = month.split('-').map(Number);
  return m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, '0')}`;
}

/**
 * Resolves `first-available` / `first-available-weekend` from the homes'
 * calendars, a month at a time so a link whose answer is next week does not
 * fetch four months. Each step loads the month after too, for stays that
 * cross the month end. Null when nothing is free in the window.
 */
export async function resolveAvailabilityShortcut(options: {
  shortcut: AvailabilityShortcut;
  guests: number;
  language: BookingLanguage;
  today: string;
  nightsParam: string | null;
  monthParam: string | null;
  isBookable: (slug: string) => boolean;
}): Promise<ResolvedStay | null> {
  const slugs = calendarSlugsForGuests(options.guests, options.isBookable);
  if (slugs.length === 0) return null;
  const nights = shortcutNights(options.shortcut, options.nightsParam);
  const { from, to } = availabilityWindow(options.today, options.monthParam);

  for (let month = from.slice(0, 7); `${month}-01` <= to; month = nextMonth(month)) {
    const calendars = await loadCalendars(slugs, [month, nextMonth(month)], options.language);
    const start = `${month}-01` > from ? `${month}-01` : from;
    const monthEnd = addDays(`${nextMonth(month)}-01`, -1);
    const found = findFirstAvailableStay(calendars, start, monthEnd < to ? monthEnd : to, nights, options.shortcut === 'first-available-weekend');
    if (found) return { arrivalDate: found.arrivalDate, departureDate: found.departureDate };
  }
  return null;
}
