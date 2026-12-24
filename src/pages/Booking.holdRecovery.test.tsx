import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CookieConsentService } from '../services/CookieConsent.service';
import { resetExchangeRateStore } from '../services/exchangeRateStore';
import BookingPage from './Booking.page';

/**
 * Hold creation recovers by itself from an expired search quote and from the
 * holdCreate CAPTCHA escalation. On 2026-12-08 a Delfines guest lost a booking
 * to exactly these two: the quote ran out while they filled in the deposit
 * form, the retry hit captcha_required, and the deposit form had no CAPTCHA
 * handling at all.
 *
 * This file mocks reCAPTCHA (Booking.page.test.tsx runs without a site key, so
 * executeRecaptcha is undefined there).
 */

const mockExecuteRecaptcha = jest.fn();

// CRA's jest config resets mock implementations before every test.
beforeEach(() => {
  mockExecuteRecaptcha.mockImplementation(async (action?: string) => `captcha-token-${action}`);
});

jest.mock('react-google-recaptcha-v3', () => ({
  __esModule: true,
  GoogleReCaptchaProvider: ({ children }: { children: React.ReactNode }) => children,
  useGoogleReCaptcha: () => ({ executeRecaptcha: mockExecuteRecaptcha }),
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
  jest.clearAllMocks();
});

const PROPERTY_ID = 'b8a1f2e7-86d3-4c30-8f6a-8046a5f9a111';

function searchResult(overrides: { quoteId?: string; bookingSessionId?: string; quoteExpiresAt?: string; totalAmountCents?: number; properties?: unknown[] } = {}) {
  return {
    bookingSessionId: overrides.bookingSessionId ?? '3d0f8ac0-5c30-4b09-bb49-12fd1df120f1',
    quoteId: overrides.quoteId ?? 'qt_FIRST',
    quoteExpiresAt: overrides.quoteExpiresAt ?? '2099-06-01T12:00:00Z',
    arrivalDate: '2099-06-10',
    departureDate: '2099-06-14',
    guests: 2,
    language: 'en',
    resultsCount: 1,
    properties: overrides.properties ?? [
      {
        propertyId: PROPERTY_ID,
        slug: 'Geco',
        listingUrl: '/Geco',
        name: 'Casa Geco',
        guestCapacity: 5,
        thumbnailUrl: 'https://example.com/geco.jpg',
        amenities: [],
        price: { currency: 'USD', totalAmountCents: overrides.totalAmountCents ?? 51000, nightlyAverageCents: 12750, nights: 4, includesTaxes: false, rateSource: 'smoobu' },
        actions: { viewListingUrl: '/Geco', canCreatePayPalHold: true, canUseManualDepositHandoff: true },
      },
    ],
    availabilityWarnings: [],
  };
}

const FRESH_SESSION = '9a1c2b3d-0000-4000-8000-000000000002';

function holdBooking(paymentMethod: 'manual_deposit' | 'paypal', bookingSessionId = FRESH_SESSION) {
  return {
    bookingSessionId,
    reservationPublicId: 'KWL-RECOVER1',
    status: 'hold_active',
    language: 'en',
    arrivalDate: '2099-06-10',
    departureDate: '2099-06-14',
    guests: 2,
    property: { propertyId: PROPERTY_ID, slug: 'Geco', listingUrl: '/Geco', name: 'Casa Geco', guestCapacity: 5, thumbnailUrl: 'https://example.com/geco.jpg', amenities: [] },
    price: { currency: 'USD', totalAmountCents: 51000, nightlyAverageCents: 12750, nights: 4, includesTaxes: false, rateSource: 'smoobu' },
    hold: { status: 'active', expiresAt: '2099-06-02T12:00:00Z' },
    payment: { method: paymentMethod, status: 'pending' },
  };
}

function depositHold(bookingSessionId = FRESH_SESSION) {
  return {
    booking: holdBooking('manual_deposit', bookingSessionId),
    bankInfo: { sinpePhone: '8772 7355', sinpeName: 'Test Name', bankAccount: { accountHolder: 'Test srl', colonesIban: 'CR00COLONES', dolaresIban: 'CR00DOLARES' } },
    depositAccessToken: 'deposit-access-token-value',
    depositAccessTokenExpiresInSeconds: 86400,
    nextAction: 'upload_deposit_receipt',
  };
}

function apiError(code: string) {
  return { error: { code, message: code } };
}

function mockJsonResponses(responses: Array<{ body: unknown; status?: number }>) {
  const queue = [...responses];
  global.fetch = jest.fn(async (url?: unknown) => {
    if (/\/api\/(exchange-rate|payment-methods)/.test(String(url))) {
      return new Response(JSON.stringify(apiError('exchange_rate_unavailable')), { status: 503, headers: { 'Content-Type': 'application/json' } });
    }
    const next = queue.shift();
    if (!next) throw new Error(`Unexpected fetch call: ${String(url)}`);
    return new Response(JSON.stringify(next.body), { status: next.status ?? 200, headers: { 'Content-Type': 'application/json' } });
  }) as typeof fetch;
}

function bookingApiCalls(): Array<[string, RequestInit & { body: string; headers: Record<string, string> }]> {
  return (global.fetch as jest.Mock).mock.calls.filter(([url]) => !/\/api\/(exchange-rate|payment-methods)/.test(String(url)));
}

function activeSlide() {
  // The wizard keeps every step mounted; only the active slide is the one on screen.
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

const reachDepositCheckout = () => reachCheckout(/^Bank transfer \/ SINPE Móvil/);
const reserveDeposit = () => fireEvent.click(screen.getByRole('button', { name: 'Reserve these dates' }));

function bodyOf(call: [string, RequestInit & { body: string }]) {
  return JSON.parse(call[1].body);
}

test('deposit hold: an expired quote is refreshed and the hold retried with the new quote', async () => {
  mockJsonResponses([
    { body: searchResult() },
    { body: apiError('quote_expired'), status: 409 },
    { body: searchResult({ quoteId: 'qt_FRESH', bookingSessionId: FRESH_SESSION }) },
    { body: depositHold() },
  ]);

  await reachDepositCheckout();
  reserveDeposit();

  await screen.findByText('CR00COLONES');
  const calls = bookingApiCalls();
  expect(calls.map(([url]) => url)).toEqual(['/api/search', '/api/deposit-holds', '/api/search', '/api/deposit-holds']);
  expect(bodyOf(calls[1]).quoteId).toBe('qt_FIRST');
  expect(bodyOf(calls[2])).toEqual(expect.objectContaining({ arrivalDate: '2099-06-10', departureDate: '2099-06-14', guests: 2 }));
  expect(bodyOf(calls[3])).toEqual(expect.objectContaining({ quoteId: 'qt_FRESH', bookingSessionId: FRESH_SESSION, propertyId: PROPERTY_ID }));
});

test('deposit hold: a quote already past its expiry is refreshed before the hold call', async () => {
  mockJsonResponses([
    { body: searchResult({ quoteExpiresAt: '2000-01-01T00:00:00Z' }) },
    { body: searchResult({ quoteId: 'qt_FRESH', bookingSessionId: FRESH_SESSION }) },
    { body: depositHold() },
  ]);

  await reachDepositCheckout();
  reserveDeposit();

  await screen.findByText('CR00COLONES');
  const calls = bookingApiCalls();
  expect(calls.map(([url]) => url)).toEqual(['/api/search', '/api/search', '/api/deposit-holds']);
  expect(bodyOf(calls[2]).quoteId).toBe('qt_FRESH');
});

test('deposit hold: captcha_required mints a reCAPTCHA token and retries with it', async () => {
  mockJsonResponses([
    { body: searchResult() },
    { body: apiError('captcha_required'), status: 403 },
    { body: depositHold() },
  ]);

  await reachDepositCheckout();
  reserveDeposit();

  await screen.findByText('CR00COLONES');
  expect(mockExecuteRecaptcha).toHaveBeenCalledWith('hold');
  const calls = bookingApiCalls();
  expect(calls.map(([url]) => url)).toEqual(['/api/search', '/api/deposit-holds', '/api/deposit-holds']);
  expect(calls[1][1].headers['X-Captcha-Token']).toBeUndefined();
  expect(calls[2][1].headers['X-Captcha-Token']).toBe('captcha-token-hold');
});

test('deposit hold: the guest\'s exact sequence (expired quote, then CAPTCHA) still ends in a hold', async () => {
  mockJsonResponses([
    { body: searchResult() },
    { body: apiError('quote_expired'), status: 409 },
    { body: searchResult({ quoteId: 'qt_FRESH', bookingSessionId: FRESH_SESSION }) },
    { body: apiError('captcha_required'), status: 403 },
    { body: depositHold() },
  ]);

  await reachDepositCheckout();
  reserveDeposit();

  await screen.findByText('CR00COLONES');
  const last = bookingApiCalls()[4];
  expect(bodyOf(last).quoteId).toBe('qt_FRESH');
  expect(last[1].headers['X-Captcha-Token']).toBe('captcha-token-hold');
});

test('deposit hold: a second captcha_required shows the security-check message, not a generic failure', async () => {
  mockJsonResponses([
    { body: searchResult() },
    { body: apiError('captcha_required'), status: 403 },
    { body: apiError('captcha_required'), status: 403 },
  ]);

  await reachDepositCheckout();
  reserveDeposit();

  await screen.findByText('Security check failed. Please try again.');
  expect(bookingApiCalls()).toHaveLength(3);
});

test('deposit hold: a refreshed quote with a different total asks the guest to review instead of holding', async () => {
  mockJsonResponses([
    { body: searchResult() },
    { body: apiError('quote_expired'), status: 409 },
    { body: searchResult({ quoteId: 'qt_FRESH', bookingSessionId: FRESH_SESSION, totalAmountCents: 60000 }) },
  ]);

  await reachDepositCheckout();
  reserveDeposit();

  await screen.findByText('The price for these dates has changed since you searched. Please check the new total and reserve again.');
  expect(bookingApiCalls().map(([url]) => url)).toEqual(['/api/search', '/api/deposit-holds', '/api/search']);
});

test('deposit hold: a refreshed quote without the home says it is no longer available', async () => {
  mockJsonResponses([
    { body: searchResult() },
    { body: apiError('quote_expired'), status: 409 },
    { body: searchResult({ quoteId: 'qt_FRESH', properties: [] }) },
  ]);

  await reachDepositCheckout();
  reserveDeposit();

  await screen.findByText('This home is no longer available for those dates.');
  expect(bookingApiCalls()).toHaveLength(3);
});

test('deposit hold: quote_expired is retried only once', async () => {
  mockJsonResponses([
    { body: searchResult() },
    { body: apiError('quote_expired'), status: 409 },
    { body: searchResult({ quoteId: 'qt_FRESH', bookingSessionId: FRESH_SESSION }) },
    { body: apiError('quote_expired'), status: 409 },
  ]);

  await reachDepositCheckout();
  reserveDeposit();

  await screen.findByText('We could not create the booking hold right now. Please try again.');
  expect(bookingApiCalls()).toHaveLength(4);
});

test('PayPal hold: an expired quote is refreshed and the hold retried with the new quote', async () => {
  mockJsonResponses([
    { body: searchResult() },
    { body: apiError('quote_expired'), status: 409 },
    { body: searchResult({ quoteId: 'qt_FRESH', bookingSessionId: FRESH_SESSION }) },
    { body: { booking: holdBooking('paypal'), nextAction: 'create_paypal_order' } },
  ]);

  await reachCheckout(/^PayPal$/);
  fireEvent.click(screen.getByRole('button', { name: /continue to payment/i }));

  await screen.findByText('Your stay is on hold');
  const calls = bookingApiCalls();
  expect(calls.map(([url]) => url)).toEqual(['/api/search', '/api/holds', '/api/search', '/api/holds']);
  await waitFor(() => expect(bodyOf(calls[3]).quoteId).toBe('qt_FRESH'));
});
