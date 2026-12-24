import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CookieConsentService } from '../services/CookieConsent.service';
import { resetExchangeRateStore } from '../services/exchangeRateStore';
import { isBookable, primePropertyCatalog, resetPropertyCatalog } from '../services/PropertyCatalog.service';
import type { CatalogProperty } from '../services/BookingApi.service';
import BookingPage from './Booking.page';

/**
 * A home deleted in Smoobu is refused by the booking engine with
 * `property_not_bookable` (409 on POST /api/holds and /api/deposit-holds).
 * The booking page shows "not available for booking right now" for it, both
 * when a hold is refused and when a guest arrives with it in the URL.
 * (The calendar's 404 is covered on the listing page, in
 * components/__tests__/catalogBookable.test.tsx.)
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

beforeEach(() => {
  resetPropertyCatalog();
});

afterEach(() => {
  global.fetch = originalFetch;
  window.sessionStorage.clear();
  window.localStorage.clear();
  CookieConsentService.clearConsent();
  resetExchangeRateStore();
  resetPropertyCatalog();
  jest.clearAllMocks();
});

const GECO_ID = 'b8a1f2e7-86d3-4c30-8f6a-8046a5f9a111';

function property(slug: string, name: string, propertyId: string) {
  return {
    propertyId,
    slug,
    listingUrl: `/${slug}`,
    name,
    guestCapacity: 5,
    thumbnailUrl: `https://example.com/${slug}.jpg`,
    amenities: [],
    price: { currency: 'USD', totalAmountCents: 51000, nightlyAverageCents: 12750, nights: 4, includesTaxes: false, rateSource: 'smoobu' },
    actions: { viewListingUrl: `/${slug}`, canCreatePayPalHold: true, canUseManualDepositHandoff: true },
  };
}

function searchResult(properties = [property('Geco', 'Casa Geco', GECO_ID)]) {
  return {
    bookingSessionId: '3d0f8ac0-5c30-4b09-bb49-12fd1df120f1',
    quoteId: 'qt_FIRST',
    quoteExpiresAt: '2099-06-01T12:00:00Z',
    arrivalDate: '2099-06-10',
    departureDate: '2099-06-14',
    guests: 2,
    language: 'en',
    resultsCount: properties.length,
    properties,
    availabilityWarnings: [],
  };
}

const notBookable = { error: { code: 'property_not_bookable', message: 'This home is not available for booking right now.' } };

function mockJsonResponses(responses: Array<{ body: unknown; status?: number }>) {
  const queue = [...responses];
  global.fetch = jest.fn(async (url?: unknown) => {
    if (/\/api\/(exchange-rate|payment-methods)/.test(String(url))) {
      return new Response(JSON.stringify({ error: { code: 'exchange_rate_unavailable' } }), { status: 503, headers: { 'Content-Type': 'application/json' } });
    }
    const next = queue.shift();
    if (!next) throw new Error(`Unexpected fetch call: ${String(url)}`);
    return new Response(JSON.stringify(next.body), { status: next.status ?? 200, headers: { 'Content-Type': 'application/json' } });
  }) as typeof fetch;
}

function activeSlide() {
  // eslint-disable-next-line testing-library/no-node-access
  const el = document.querySelector('.booking-wizard-slide--active');
  if (!el) throw new Error('No active booking wizard slide found');
  return within(el as HTMLElement);
}

async function reachCheckout(paymentMethod: RegExp) {
  render(
    <MemoryRouter initialEntries={['/en/book']}>
      <BookingPage />
    </MemoryRouter>
  );
  fireEvent.change(activeSlide().getByLabelText('Check-in'), { target: { value: '2099-06-10' } });
  fireEvent.change(activeSlide().getByLabelText('Check-out'), { target: { value: '2099-06-14' } });
  fireEvent.click(screen.getByRole('button', { name: /^search$/i }));
  await screen.findByText('Casa Geco');
  // One "Book" button per home; the payment method is picked in checkout.
  fireEvent.click(screen.getByRole('button', { name: 'Book' }));
  await screen.findByRole('heading', { name: 'Checkout' });
  fireEvent.click(screen.getByLabelText(paymentMethod));

  fireEvent.change(screen.getByLabelText('First name'), { target: { value: 'Ana' } });
  fireEvent.change(screen.getByLabelText('Last name'), { target: { value: 'Guest' } });
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'ana@example.com' } });
  fireEvent.change(screen.getByLabelText('Phone'), { target: { value: '+50688888888' } });
  fireEvent.change(screen.getByLabelText('Create a password to manage your booking (optional)'), { target: { value: 'long-secure-password' } });
  fireEvent.click(screen.getByLabelText('I accept the booking terms.'));
}

const NOTICE = 'This home is not available for booking right now. Please choose another home.';

test('PayPal hold: 409 property_not_bookable shows the not-bookable notice and drops the home', async () => {
  mockJsonResponses([{ body: searchResult() }, { body: notBookable, status: 409 }]);

  await reachCheckout(/^PayPal$/);
  fireEvent.click(screen.getByRole('button', { name: /continue to payment/i }));

  expect(await screen.findByText(NOTICE)).toBeInTheDocument();
  expect(screen.queryByText('We could not create the booking hold right now. Please try again.')).not.toBeInTheDocument();
  expect(isBookable('Geco')).toBe(false);
});

test('deposit hold: 409 property_not_bookable shows the not-bookable notice', async () => {
  mockJsonResponses([{ body: searchResult() }, { body: notBookable, status: 409 }]);

  await reachCheckout(/^Bank transfer \/ SINPE Móvil/);
  fireEvent.click(screen.getByRole('button', { name: 'Reserve these dates' }));

  expect(await screen.findByText(NOTICE)).toBeInTheDocument();
  expect(isBookable('Geco')).toBe(false);
});

function catalogWith(notBookableSlug: string): CatalogProperty[] {
  return ['Geco', 'Rana'].map((slug) => ({
    propertyId: `id-${slug}`, slug, name: slug, guestCapacity: 5, thumbnailUrl: '', amenities: [],
    petFriendly: false, bookable: slug !== notBookableSlug, parentSlug: null, unitSlugs: [],
  }));
}

test('arriving with a deleted home in the URL says so before any search', () => {
  primePropertyCatalog(catalogWith('Geco'));
  global.fetch = jest.fn(async () => new Response('{}', { status: 503 })) as unknown as typeof fetch;

  render(
    <MemoryRouter initialEntries={['/es/book?property=Geco']}>
      <BookingPage />
    </MemoryRouter>
  );

  expect(activeSlide().getByText('Casa Geco no está disponible para reservar en este momento.')).toBeInTheDocument();
  expect(activeSlide().getByText('Estas son las casas que puedes reservar para tu estadía.')).toBeInTheDocument();
});

test('search results explain a deleted home instead of "not free for these dates"', async () => {
  primePropertyCatalog(catalogWith('Geco'));
  mockJsonResponses([{ body: searchResult([property('Rana', 'Casa Rana', 'd06f7d50-cbbe-4ec6-954c-3e0f9ac2f2e7')]) }]);

  render(
    <MemoryRouter initialEntries={['/en/book?arrivalDate=2099-06-10&departureDate=2099-06-14&guests=2&autoSearch=true&property=Geco']}>
      <BookingPage />
    </MemoryRouter>
  );

  await screen.findByText('Casa Rana');
  const slide = activeSlide();
  expect(slide.getByText('Casa Geco is not available for booking right now.')).toBeInTheDocument();
  expect(slide.queryByText('Casa Geco is not available for these dates.')).not.toBeInTheDocument();
});

test('a home missing from the results with everything bookable keeps the dates message', async () => {
  mockJsonResponses([{ body: searchResult([property('Rana', 'Casa Rana', 'd06f7d50-cbbe-4ec6-954c-3e0f9ac2f2e7')]) }]);

  render(
    <MemoryRouter initialEntries={['/en/book?arrivalDate=2099-06-10&departureDate=2099-06-14&guests=2&autoSearch=true&property=Geco']}>
      <BookingPage />
    </MemoryRouter>
  );

  await screen.findByText('Casa Rana');
  expect(activeSlide().getByText('Casa Geco is not available for these dates.')).toBeInTheDocument();
  expect(activeSlide().queryByText('Casa Geco is not available for booking right now.')).not.toBeInTheDocument();
});
