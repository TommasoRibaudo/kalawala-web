import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CookieConsentService } from '../services/CookieConsent.service';
import { resetExchangeRateStore } from '../services/exchangeRateStore';
import { resetPropertyCatalog } from '../services/PropertyCatalog.service';
import { resetCalendarMonthCache } from '../services/calendarMonthCache';
import BookingPage from './Booking.page';

/**
 * An empty search offers the same stay length on nearby dates, read from the
 * homes' calendars, and picking one runs that search.
 */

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

/** Geco's June 2099: taken 8–15, free otherwise. Every other home has no calendar. */
function calendarFor(month: string) {
  const [y, m] = month.split('-').map(Number);
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return {
    property: { slug: 'Geco' },
    month,
    currency: 'USD',
    days: Array.from({ length: days }, (_, i) => {
      const date = `${month}-${String(i + 1).padStart(2, '0')}`;
      const taken = month === '2099-06' && i + 1 >= 8 && i + 1 <= 15;
      return { date, available: !taken, priceCents: 12000, minStay: null };
    }),
    stats: { availableNightCount: days, minPriceCents: 12000, maxPriceCents: 12000, averagePriceCents: 12000 },
  };
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

test('an empty search offers nearby dates and searching one shows the home', async () => {
  const searches: Array<{ arrivalDate: string; departureDate: string; source?: string }> = [];
  global.fetch = jest.fn(async (url?: unknown, init?: RequestInit) => {
    const u = String(url);
    if (u.includes('/api/search')) {
      const body = JSON.parse(String(init?.body));
      searches.push(body);
      return json(searchResult(body.arrivalDate, body.departureDate, searches.length === 1 ? [] : [GECO]));
    }
    const cal = u.match(/\/api\/calendar\/([^?]+)\?month=([\d-]+)/);
    if (cal) return cal[1] === 'Geco' ? json(calendarFor(cal[2])) : json({ error: { code: 'not_found' } }, 404);
    return json({ error: { code: 'unavailable' } }, 503);
  }) as typeof fetch;

  render(
    <MemoryRouter initialEntries={['/en/book']}>
      <BookingPage />
    </MemoryRouter>
  );
  // eslint-disable-next-line testing-library/no-node-access
  const slide = within(document.querySelector('.booking-wizard-slide--active') as HTMLElement);
  fireEvent.change(slide.getByLabelText('Check-in'), { target: { value: '2099-06-10' } });
  fireEvent.change(slide.getByLabelText('Check-out'), { target: { value: '2099-06-13' } });
  fireEvent.click(screen.getByRole('button', { name: /^search$/i }));

  expect(await screen.findByText('No houses available for these dates')).toBeInTheDocument();
  expect(await screen.findByText('Free on nearby dates')).toBeInTheDocument();

  // Nearest 3-night stays that avoid June 8–15: arrive the 4th, 5th or 16th.
  const options = screen.getAllByRole('button', { name: /homes? free/ });
  expect(options).toHaveLength(3);
  expect(options[0]).toHaveTextContent(/Jun 4.*Jun 7/);

  fireEvent.click(options[options.length - 1]);
  expect(await screen.findByText('Casa Geco')).toBeInTheDocument();
  expect(searches[1]).toMatchObject({ arrivalDate: '2099-06-16', departureDate: '2099-06-19', source: 'nearby_dates' });
});
