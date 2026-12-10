import {
  catalogKey,
  filterBookable,
  getPropertyCatalogSnapshot,
  isBookable,
  loadPropertyCatalog,
  markNotBookable,
  primePropertyCatalog,
  resetPropertyCatalog,
} from '../PropertyCatalog.service';
import { loadCalendarMonth, resetCalendarMonthCache } from '../calendarMonthCache';
import type { CatalogProperty } from '../BookingApi.service';
import { PROPERTY_DISPLAY_NAMES, allHomesSnippet, allHomesSnippetES, homesSnippet, NamSnippet, VillaSnippet } from '../../utils/constants';
import { routeKeyForSlug } from '../../routes.config';

/**
 * Kalawala's slugs in the booking engine, in its display order
 * (booking-server: booking-api/src/clients/kalawala/properties.ts).
 */
const ENGINE_SLUGS = ['Geco', 'Rana', 'Tucano', 'Pappagallo', 'VillaMar', 'VillaCoral', 'Areka', 'Plumeria', 'Giulia', 'Delfin', 'Lirio'];

function catalogEntry(slug: string, bookable = true): CatalogProperty {
  return {
    propertyId: `id-${slug}`,
    slug,
    name: `Casa ${slug}`,
    guestCapacity: 2,
    thumbnailUrl: 'https://example.com/x.jpg',
    amenities: [],
    petFriendly: false,
    bookable,
    parentSlug: null,
    unitSlugs: [],
  };
}

function catalog(notBookable: string[] = []) {
  return ENGINE_SLUGS.map((slug) => catalogEntry(slug, !notBookable.includes(slug)));
}

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

const originalFetch = global.fetch;

beforeEach(() => {
  resetPropertyCatalog();
  resetCalendarMonthCache();
});

afterEach(() => {
  global.fetch = originalFetch;
});

describe('fail open', () => {
  test('every home is bookable before the catalog has loaded', () => {
    expect(getPropertyCatalogSnapshot().status).toBe('idle');
    for (const slug of ENGINE_SLUGS) expect(isBookable(slug)).toBe(true);
  });

  test('a network error leaves every home bookable', async () => {
    global.fetch = jest.fn(() => Promise.reject(new TypeError('Failed to fetch'))) as unknown as typeof fetch;

    await loadPropertyCatalog();

    expect(getPropertyCatalogSnapshot().status).toBe('failed');
    for (const slug of ENGINE_SLUGS) expect(isBookable(slug)).toBe(true);
  });

  test('an error status leaves every home bookable', async () => {
    global.fetch = jest.fn(async () => jsonResponse({ error: { code: 'internal_error' } }, 500)) as unknown as typeof fetch;

    await loadPropertyCatalog();

    expect(getPropertyCatalogSnapshot().status).toBe('failed');
    expect(isBookable('Geco')).toBe(true);
  });

  test('a malformed body leaves every home bookable', async () => {
    global.fetch = jest.fn(async () => jsonResponse({ homes: 'nope' })) as unknown as typeof fetch;

    await loadPropertyCatalog();

    expect(getPropertyCatalogSnapshot().status).toBe('failed');
    expect(isBookable('Geco')).toBe(true);
  });

  test('a slug the engine does not know stays bookable', () => {
    primePropertyCatalog(catalog());
    expect(isBookable('Atlantis')).toBe(true);
  });
});

describe('loading', () => {
  test('fetches /api/properties once per page load and reads bookable from it', async () => {
    global.fetch = jest.fn(async () => jsonResponse({ properties: catalog(['Geco']) })) as unknown as typeof fetch;

    await Promise.all([loadPropertyCatalog(), loadPropertyCatalog()]);
    await loadPropertyCatalog();

    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect((global.fetch as jest.Mock).mock.calls[0][0]).toBe('/api/properties');
    expect(getPropertyCatalogSnapshot().status).toBe('loaded');
    expect(getPropertyCatalogSnapshot().properties.map((p) => p.slug)).toEqual(ENGINE_SLUGS);
    expect(isBookable('Geco')).toBe(false);
    expect(isBookable('Rana')).toBe(true);
  });

  test('does not break on parentSlug / unitSlugs being set', async () => {
    const complex = { ...catalogEntry('Colibri'), unitSlugs: ['Colibri1', 'Colibri2'] };
    const unit = { ...catalogEntry('Colibri1', false), parentSlug: 'Colibri' };
    global.fetch = jest.fn(async () => jsonResponse({ properties: [complex, unit] })) as unknown as typeof fetch;

    await loadPropertyCatalog();

    expect(isBookable('Colibri')).toBe(true);
    expect(isBookable('Colibri1')).toBe(false);
  });
});

describe('slug mapping', () => {
  beforeEach(() => primePropertyCatalog(catalog(['Geco', 'VillaMar'])));

  test.each([
    ['Geco'], ['GecoES'], ['geco'], ['GECO'],
  ])('%s maps to the engine slug Geco', (id) => {
    expect(isBookable(id)).toBe(false);
  });

  test.each([
    ['VillaMar'], ['VillaMarES'], ['Villa Mar'], ['Villa MarES'], ['villamar'],
  ])('%s maps to the engine slug VillaMar', (id) => {
    expect(isBookable(id)).toBe(false);
  });

  test('the ES suffix is only stripped when uppercase, as pathForLegacyId does', () => {
    expect(catalogKey('GecoES')).toBe('geco');
    expect(catalogKey('Villa CoralES')).toBe('villacoral');
    expect(catalogKey('Delfines')).toBe('delfines');
  });

  test('other homes are unaffected', () => {
    expect(isBookable('VillaCoral')).toBe(true);
    expect(isBookable('Villa CoralES')).toBe(true);
    expect(isBookable('RanaES')).toBe(true);
  });

  test('every home the site names resolves to an engine slug', () => {
    const engineKeys = new Set(ENGINE_SLUGS.map(catalogKey));
    const siteIds = [
      ...Object.keys(PROPERTY_DISPLAY_NAMES),
      ...[homesSnippet, NamSnippet, VillaSnippet, allHomesSnippet, allHomesSnippetES].flat().map((l) => l.name),
    ];
    for (const id of siteIds) expect(engineKeys).toContain(catalogKey(id));
    // ...and every engine slug has a listing page.
    for (const slug of ENGINE_SLUGS) expect(routeKeyForSlug(slug)).toBeDefined();
  });
});

describe('refusals from the engine', () => {
  test('markNotBookable overrides a bookable catalog entry and an unloaded catalog', () => {
    expect(isBookable('Rana')).toBe(true);
    markNotBookable('Rana');
    expect(isBookable('Rana')).toBe(false);
    expect(isBookable('RanaES')).toBe(false);

    primePropertyCatalog(catalog());
    expect(isBookable('Rana')).toBe(false);
  });

  test('a 404 property_not_bookable from the calendar marks the home', async () => {
    global.fetch = jest.fn(async () =>
      jsonResponse({ error: { code: 'property_not_bookable', message: 'This home is not available for booking right now.' } }, 404)
    ) as unknown as typeof fetch;

    await expect(loadCalendarMonth('Tucano', '2099-07', 'en')).rejects.toMatchObject({ code: 'property_not_bookable' });

    expect(isBookable('Tucano')).toBe(false);
  });

  test('other calendar errors do not', async () => {
    global.fetch = jest.fn(async () => jsonResponse({ error: { code: 'provider_unavailable' } }, 503)) as unknown as typeof fetch;

    await expect(loadCalendarMonth('Tucano', '2099-07', 'en')).rejects.toBeDefined();

    expect(isBookable('Tucano')).toBe(true);
  });
});

describe('filterBookable', () => {
  test('returns the same array when nothing is hidden', () => {
    primePropertyCatalog(catalog());
    expect(filterBookable(allHomesSnippet, (l) => l.name, getPropertyCatalogSnapshot())).toBe(allHomesSnippet);
  });

  test('drops non-bookable homes and keeps the hard-coded order', () => {
    primePropertyCatalog(catalog(['Geco', 'VillaCoral']));
    const names = filterBookable(allHomesSnippetES, (l) => l.name, getPropertyCatalogSnapshot()).map((l) => l.name);
    expect(names).toEqual(['PappagalloES', 'PlumeriaES', 'GiuliaES']);
  });
});
