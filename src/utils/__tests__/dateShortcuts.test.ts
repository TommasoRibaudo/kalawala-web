import {
  availabilityWindow, easterSunday, findFirstAvailableStay, parseShortcut, resolveFixedShortcut, ResolvedStay,
} from '../dateShortcuts';
import { addDays } from '../dates';

const resolve = (when: string, today: string, nights: string | null = null) => {
  const parsed = parseShortcut(when);
  if (!parsed) throw new Error(`unparsed ${when}`);
  // Tests assert on fields directly; the one null case uses toBeNull.
  return resolveFixedShortcut(parsed, today, nights) as ResolvedStay;
};

describe('parseShortcut', () => {
  test('accepts English and Spanish names, accents and case', () => {
    expect(parseShortcut('next-weekend')?.shortcut).toBe('next-weekend');
    expect(parseShortcut('Fin de Año')?.shortcut).toBe('year-end');
    expect(parseShortcut('semana_santa')?.shortcut).toBe('easter');
    expect(parseShortcut('primer-fin-de-semana-disponible')?.shortcut).toBe('first-available-weekend');
    expect(parseShortcut('in-14-days')).toEqual({ shortcut: 'in-days', days: 14 });
    expect(parseShortcut('30d')).toEqual({ shortcut: 'in-days', days: 30 });
    expect(parseShortcut('whenever')).toBeNull();
    expect(parseShortcut(null)).toBeNull();
  });
});

describe('fixed shortcuts', () => {
  // 2026-12-09 is a Wednesday.
  test('weekends start on the coming Friday', () => {
    expect(resolve('this-weekend', '2026-12-09')).toEqual({ arrivalDate: '2026-12-11', departureDate: '2026-12-13' });
    expect(resolve('next-weekend', '2026-12-09')).toEqual({ arrivalDate: '2026-12-18', departureDate: '2026-12-20' });
  });

  test('on a Saturday "this weekend" is tonight to Sunday', () => {
    expect(resolve('this-weekend', '2026-12-12')).toEqual({ arrivalDate: '2026-12-12', departureDate: '2026-12-13' });
    expect(resolve('next-weekend', '2026-12-12')).toEqual({ arrivalDate: '2026-12-18', departureDate: '2026-12-20' });
  });

  test('on a Sunday "this weekend" is the coming one', () => {
    expect(resolve('this-weekend', '2026-12-13').arrivalDate).toBe('2026-12-18');
  });

  test('nights overrides the default length', () => {
    expect(resolve('next-weekend', '2026-12-09', '3')).toEqual({ arrivalDate: '2026-12-18', departureDate: '2026-12-21' });
    expect(resolve('next-weekend', '2026-12-09', '99').departureDate).toBe('2026-12-20');
  });

  test('next week starts on Monday, a week long', () => {
    expect(resolve('next-week', '2026-12-09')).toEqual({ arrivalDate: '2026-12-14', departureDate: '2026-12-21' });
    expect(resolve('next-week', '2026-12-14').arrivalDate).toBe('2026-12-21');
  });

  test('holidays roll to next year once they have passed', () => {
    expect(resolve('christmas', '2026-12-09')).toEqual({ arrivalDate: '2026-12-23', departureDate: '2026-12-26' });
    expect(resolve('christmas', '2026-12-24').arrivalDate).toBe('2027-12-23');
    expect(resolve('year-end', '2026-12-09')).toEqual({ arrivalDate: '2026-12-30', departureDate: '2027-01-02' });
  });

  test('Semana Santa runs Holy Wednesday to Easter Sunday', () => {
    expect(easterSunday(2027)).toBe('2027-03-28');
    expect(easterSunday(2026)).toBe('2026-04-05');
    expect(resolve('semana-santa', '2026-12-09')).toEqual({ arrivalDate: '2027-03-24', departureDate: '2027-03-28' });
  });

  test('in N days', () => {
    expect(resolve('in-14-days', '2026-12-09')).toEqual({ arrivalDate: '2026-12-23', departureDate: '2026-12-26' });
  });

  test('availability shortcuts are not fixed', () => {
    expect(resolve('first-available', '2026-12-09')).toBeNull();
  });
});

describe('first available', () => {
  const cal = (from: string, days: number, taken: (d: string) => boolean) =>
    Array.from({ length: days }, (_, i) => { const date = addDays(from, i); return { date, available: !taken(date), minStay: null }; });

  test('finds the earliest free stay', () => {
    const calendars = { Geco: cal('2026-12-01', 90, (d) => d < '2026-12-20') };
    expect(findFirstAvailableStay(calendars, '2026-12-09', '2027-03-01', 3, false))
      .toEqual({ arrivalDate: '2026-12-20', departureDate: '2026-12-23', freeSlugs: ['Geco'] });
  });

  test('weekend mode only takes Fridays', () => {
    const calendars = { Geco: cal('2026-12-01', 90, (d) => d < '2026-12-20') };
    // 2026-12-25 is a Friday.
    expect(findFirstAvailableStay(calendars, '2026-12-09', '2027-03-01', 2, true)?.arrivalDate).toBe('2026-12-25');
  });

  test('nothing free returns null', () => {
    expect(findFirstAvailableStay({ Geco: cal('2026-12-01', 30, () => true) }, '2026-12-09', '2026-12-30', 2, false)).toBeNull();
  });

  test('month narrows the window', () => {
    expect(availabilityWindow('2026-12-09', '2027-03')).toEqual({ from: '2027-03-01', to: '2027-03-31' });
    expect(availabilityWindow('2026-12-09', '2026-12')).toEqual({ from: '2026-12-09', to: '2026-12-31' });
    expect(availabilityWindow('2026-12-09', 'junk')).toEqual({ from: '2026-12-09', to: '2027-04-08' });
  });
});
