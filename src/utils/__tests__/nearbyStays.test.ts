import { findNearbyStays, monthsToLoad, NightAvailability } from '../nearbyStays';
import { addDays } from '../dates';

function calendar(from: string, days: number, taken: string[] = [], minStay: number | null = null): NightAvailability[] {
  return Array.from({ length: days }, (_, i) => {
    const date = addDays(from, i);
    return { date, available: !taken.includes(date), minStay };
  });
}

describe('findNearbyStays', () => {
  const today = '2026-12-01';

  test('offers the closest same-length stays, in date order', () => {
    // Taken 20–24; the searched stay (20→23) is impossible.
    const taken = ['2026-12-20', '2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24'];
    const result = findNearbyStays({ Geco: calendar('2026-12-01', 60, taken) }, '2026-12-20', '2026-12-23', today);
    expect(result.map((r) => `${r.arrivalDate}>${r.departureDate}`)).toEqual([
      '2026-12-16>2026-12-19',
      '2026-12-17>2026-12-20',
      '2026-12-25>2026-12-28',
    ]);
    expect(result[0].freeSlugs).toEqual(['Geco']);
  });

  test('never suggests an arrival in the past', () => {
    const result = findNearbyStays({ Geco: calendar('2026-11-20', 40, ['2026-12-02']) }, '2026-12-02', '2026-12-04', today);
    expect(result.every((r) => r.arrivalDate >= today)).toBe(true);
    expect(result[0].arrivalDate).toBe('2026-12-03');
  });

  test('respects the minimum stay on the arrival night', () => {
    const result = findNearbyStays({ Geco: calendar('2026-12-01', 60, ['2026-12-20'], 5) }, '2026-12-20', '2026-12-23', today);
    expect(result).toEqual([]);
  });

  test('a night missing from the calendar counts as taken', () => {
    const result = findNearbyStays({ Geco: calendar('2026-12-01', 10) }, '2026-12-20', '2026-12-23', today);
    expect(result).toEqual([]);
  });

  test('lists every home free for a stay', () => {
    const result = findNearbyStays(
      { Geco: calendar('2026-12-01', 60, ['2026-12-20']), Rana: calendar('2026-12-01', 60, ['2026-12-20']) },
      '2026-12-20', '2026-12-21', today, 1,
    );
    expect(result[0].freeSlugs.sort()).toEqual(['Geco', 'Rana']);
  });
});

test('monthsToLoad spans a week before to two weeks after, across a year end', () => {
  expect(monthsToLoad('2026-12-28', '2027-01-02')).toEqual(['2026-12', '2027-01']);
  expect(monthsToLoad('2026-12-05', '2026-12-08')).toEqual(['2026-11', '2026-12']);
});
