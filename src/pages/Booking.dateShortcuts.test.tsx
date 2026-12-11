import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CookieConsentService } from '../services/CookieConsent.service';
import { resetExchangeRateStore } from '../services/exchangeRateStore';
import { resetPropertyCatalog } from '../services/PropertyCatalog.service';
import { resetCalendarMonthCache } from '../services/calendarMonthCache';
import BookingPage from './Booking.page';

/**
 * `?when=` shortcuts on /book links (utils/dateShortcuts.ts): fixed ones become
 * dates straight away, "first available" ones are read from the calendars.
 * "Today" is pinned to Wednesday 2099-06-03.
 */

jest.mock('../utils/dates', () => ({ ...jest.requireActual('../utils/dates'), getCostaRicaToday: () => '2099-06-03' }));

jest.mock('react-google-recaptcha-v3', () => ({
  __esModule: true,
  GoogleReCaptchaProvider: ({ children }: { children: React.ReactNode }) => children,
  useGoogleReCaptcha: () => ({ executeRecaptcha: undefined }),
}));

jest.mock('../services/PostHog.service', () => ({
  __esModule: true,
  capture: jest.fn(),
  loadPostHog: jest.fn(() => Promise.resolve(null)),
  initPostHogIfConsented: jest.fn(),
  optIn: jest.fn(),
  optOut: jest.fn(),
}));

const originalFetch = global.fetch;

afterEach(() => {
  global.fetch = originalFetch;
  window.sessionStorage.clear();
  window.localStorage.clear();
  CookieConsentService.clearConsent();
  resetExchangeRateStore();
  resetPropertyCatalog();
  resetCalendarMonthCache();
  jest.clearAllMocks();
});

const GECO = {
  propertyId: 'b8a1f2e7-86d3-4c30-8f6a-8046a5f9a111',
  slug: 'Geco',
  listingUrl: '/Geco',
  name: 'Casa Geco',
  guestCapacity: 5,
  thumbnailUrl: 'https://example.com/geco.jpg',
  amenities: [],
  price: { currency: 'USD', totalAmountCents: 51000, nightlyAverageCents: 12750, nights: 4, includesTaxes: false, rateSource: 'smoobu' },
  actions: { viewListingUrl: '/Geco', canCreatePayPalHold: true, canUseManualDepositHandoff: true },
};

function searchResult(arrivalDate: string, departureDate: string, properties: unknown[]) {
  return {
    bookingSessionId: '3d0f8ac0-5c30-4b09-bb49-12fd1df120f1',
    quoteId: 'qt_1',
    quoteExpiresAt: '2099-06-01T12:00:00Z',
    arrivalDate,
    departureDate,
    guests: 2,
    language: 'en',
    resultsCount: properties.length,
    properties,
    availabilityWarnings: [],
  };
}

/** Geco's June 2099: taken 1–15, free otherwise. Every other home has no calendar. */
function calendarFor(month: string) {
  const [y, m] = month.split('-').map(Number);
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return {
    property: { slug: 'Geco' },
    month,
    currency: 'USD',
    days: Array.from({ length: days }, (_, i) => {
      const date = `${month}-${String(i + 1).padStart(2, '0')}`;
      const taken = month === '2099-06' && i + 1 <= 15;
      return { date, available: !taken, priceCents: 12000, minStay: null };
    }),
    stats: { availableNightCount: days, minPriceCents: 12000, maxPriceCents: 12000, averagePriceCents: 12000 },
  };
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}


function mockApi(searches: Array<Record<string, unknown>>) {
  global.fetch = jest.fn(async (url?: unknown, init?: RequestInit) => {
    const u = String(url);
    if (u.includes('/api/search')) {
      const body = JSON.parse(String(init?.body));
      searches.push(body);
      return json(searchResult(body.arrivalDate, body.departureDate, [GECO]));
    }
    const cal = u.match(/\/api\/calendar\/([^?]+)\?month=([\d-]+)/);
    if (cal) return cal[1] === 'Geco' ? json(calendarFor(cal[2])) : json({ error: { code: 'not_found' } }, 404);
    return json({ error: { code: 'unavailable' } }, 503);
  }) as typeof fetch;
}

function renderAt(url: string) {
  return render(
    <MemoryRouter initialEntries={[url]}>
      <BookingPage />
    </MemoryRouter>
  );
}

test('when=next-weekend searches the coming weekend straight away', async () => {
  const searches: Array<Record<string, unknown>> = [];
  mockApi(searches);
  renderAt('/es/book?when=proximo-fin-de-semana&guests=4');
  expect(await screen.findByText('Casa Geco')).toBeInTheDocument();
  expect(searches).toHaveLength(1);
  expect(searches[0]).toMatchObject({ arrivalDate: '2099-06-12', departureDate: '2099-06-14', guests: 4, source: 'link_next-weekend' });
});

test('when=first-available-weekend reads the calendars and searches the first free weekend', async () => {
  const searches: Array<Record<string, unknown>> = [];
  mockApi(searches);
  renderAt('/en/book?when=first-available-weekend');
  expect(await screen.findByText('Casa Geco')).toBeInTheDocument();
  // June 5 and 12 fall in Geco's taken stretch; the 19th is the first free Friday.
  expect(searches[0]).toMatchObject({ arrivalDate: '2099-06-19', departureDate: '2099-06-21', source: 'link_first-available-weekend' });
});

test('explicit dates beat a shortcut', async () => {
  const searches: Array<Record<string, unknown>> = [];
  mockApi(searches);
  renderAt('/en/book?when=next-weekend&arrivalDate=2099-07-01&departureDate=2099-07-04');
  expect(await screen.findByText('Casa Geco')).toBeInTheDocument();
  expect(searches[0]).toMatchObject({ arrivalDate: '2099-07-01', departureDate: '2099-07-04' });
});
