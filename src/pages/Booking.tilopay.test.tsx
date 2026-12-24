import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { CookieConsentService } from '../services/CookieConsent.service';
import { resetExchangeRateStore } from '../services/exchangeRateStore';
import BookingPage, { isRefundableStay } from './Booking.page';

/**
 * Card payment through Tilopay, offered beside PayPal once the booking API
 * lists it in /api/payment-methods. The server is faked per URL.
 */

jest.mock('../services/PostHog.service', () => ({
  __esModule: true,
  capture: jest.fn(),
  loadPostHog: jest.fn(() => Promise.resolve(null)),
  initPostHog: jest.fn(),
  optIn: jest.fn(),
  optOut: jest.fn(),
}));

const originalFetch = global.fetch;
const originalLocation = window.location;
const SESSION_ID = '3d0f8ac0-5c30-4b09-bb49-12fd1df120f1';
const PROPERTY_ID = 'b8a1f2e7-86d3-4c30-8f6a-8046a5f9a111';

afterEach(() => {
  global.fetch = originalFetch;
  Object.defineProperty(window, 'location', { configurable: true, value: originalLocation });
  window.sessionStorage.clear();
  window.localStorage.clear();
  CookieConsentService.clearConsent();
  resetExchangeRateStore();
  jest.clearAllMocks();
  jest.restoreAllMocks();
});

function LocationProbe() {
  const location = useLocation();
  return <div data-testid="location">{`${location.pathname}${location.search}`}</div>;
}

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <BookingPage />
      <LocationProbe />
    </MemoryRouter>
  );
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

type Route = (url: string, init?: RequestInit) => Response | undefined;

function mockApi(routes: Record<string, Response | Route>): jest.Mock {
  const fetchMock = jest.fn(async (input: unknown, init?: RequestInit) => {
    const url = String(input);
    if (url.includes('/api/exchange-rate')) return json({ error: { code: 'exchange_rate_unavailable' } }, 503);
    const key = Object.keys(routes).find((path) => url.endsWith(path));
    if (!key) throw new Error(`Unexpected fetch call: ${url}`);
    const route = routes[key];
    const response = typeof route === 'function' ? route(url, init) : route.clone();
    if (!response) throw new Error(`No answer for ${url}`);
    return response;
  });
  global.fetch = fetchMock as unknown as typeof fetch;
  return fetchMock;
}

function mockLocationAssign(): jest.Mock {
  const assign = jest.fn();
  Object.defineProperty(window, 'location', { configurable: true, value: { ...originalLocation, assign } });
  return assign;
}

const property = {
  propertyId: PROPERTY_ID,
  slug: 'Geco',
  listingUrl: '/Geco',
  name: 'Casa Geco',
  guestCapacity: 5,
  thumbnailUrl: 'https://example.com/geco.jpg',
  amenities: [{ code: 'wifi', label: '100Mbps WiFi' }],
  price: { currency: 'USD', totalAmountCents: 51000, nightlyAverageCents: 12750, nights: 4, includesTaxes: false, rateSource: 'smoobu' },
  actions: { viewListingUrl: '/Geco', canCreatePayPalHold: true, canUseManualDepositHandoff: true },
};

const searchResponse = {
  bookingSessionId: SESSION_ID,
  quoteId: 'qt_TEST',
  quoteExpiresAt: '2099-06-01T12:00:00Z',
  arrivalDate: '2099-06-10',
  departureDate: '2099-06-14',
  guests: 2,
  language: 'en',
  resultsCount: 1,
  properties: [property],
  availabilityWarnings: [],
};

function holdResponse(method: 'paypal' | 'tilopay') {
  return {
    booking: {
      bookingSessionId: SESSION_ID,
      reservationPublicId: 'KWL-7H3K9QPA',
      status: 'hold_active',
      language: 'en',
      arrivalDate: '2099-06-10',
      departureDate: '2099-06-14',
      guests: 2,
      property: { ...property, price: undefined, actions: undefined },
      price: property.price,
      hold: { status: 'active', expiresAt: '2099-06-01T12:15:00Z' },
      payment: { method, status: 'pending' },
    },
    nextAction: method === 'tilopay' ? 'start_card_payment' : 'create_paypal_order',
  };
}

const confirmedBooking = {
  bookingSessionId: SESSION_ID,
  reservationPublicId: 'KWL-7H3K9QPA',
  status: 'booking_confirmed',
  language: 'en',
  arrivalDate: '2099-06-10',
  departureDate: '2099-06-14',
  guests: 2,
  confirmedAt: '2099-06-01T12:20:00Z',
  property: { propertyId: PROPERTY_ID, slug: 'Geco', listingUrl: '/Geco', name: 'Casa Geco' },
  price: { currency: 'USD', totalAmountCents: 51000 },
};

function paymentMethods(providers: string[], installments = false) {
  return json({ paymentMethods: { card: { enabled: true, provider: providers[0], providers, installments: { enabled: installments } }, bankDeposit: { enabled: true } } });
}

const posthog = () => (jest.requireMock('../services/PostHog.service') as { capture: jest.Mock }).capture;
const methodChoice = () => screen.findByRole('group', { name: 'How would you like to pay?' });

/** Search, then the home's single "Book" button: checkout opens with no method chosen. */
async function openCheckout(path = '/en/book') {
  renderAt(path);
  fireEvent.change(screen.getAllByLabelText(path.startsWith('/es') ? 'Llegada' : 'Check-in')[0], { target: { value: '2099-06-10' } });
  fireEvent.change(screen.getAllByLabelText(path.startsWith('/es') ? 'Salida' : 'Check-out')[0], { target: { value: '2099-06-14' } });
  fireEvent.click(screen.getByRole('button', { name: path.startsWith('/es') ? /^buscar$/i : /^search$/i }));
  await screen.findByText('Casa Geco');
}

async function bookFirstHome(label = 'Book') {
  fireEvent.click(await screen.findByRole('button', { name: label }));
  await screen.findByRole('heading', { name: /^(Checkout|Finalizar reserva)$/ });
}

function fillGuestDetails() {
  fireEvent.change(screen.getByLabelText('First name'), { target: { value: 'Ana' } });
  fireEvent.change(screen.getByLabelText('Last name'), { target: { value: 'Guest' } });
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'ana@example.com' } });
  fireEvent.change(screen.getByLabelText('Phone'), { target: { value: '+50688888888' } });
  fireEvent.click(screen.getByLabelText('I accept the booking terms.'));
}

/** Shown once card is picked; the country follows the guest's own until they change it. */
function fillBillingAddress() {
  fireEvent.change(screen.getByLabelText('Country', { selector: 'select' }), { target: { value: 'US' } });
  fireEvent.change(screen.getByLabelText('Street address'), { target: { value: '100 Main St' } });
  fireEvent.change(screen.getByLabelText('City'), { target: { value: 'Miami' } });
  fireEvent.change(screen.getByLabelText('State or region'), { target: { value: 'Florida' } });
}
const BILLING_ADDRESS = { address: '100 Main St', city: 'Miami', state: 'Florida', country: 'US' };

const depositHold = {
  ...holdResponse('paypal'),
  booking: { ...holdResponse('paypal').booking, hold: { status: 'active', createdAt: '2099-06-01T12:00:00Z', expiresAt: '2099-06-03T00:00:00Z' }, payment: { method: 'manual_deposit', status: 'pending' } },
  bankInfo: { sinpePhone: '8888-8888', sinpeName: 'Kalawala', bankAccount: { accountHolder: 'Kalawala SRL', colonesIban: 'CR01', dolaresIban: 'CR02' } },
  depositAccessToken: 'deposit-access-token-value',
  depositAccessTokenExpiresInSeconds: 86400,
  nextAction: 'upload_deposit_receipt',
};

test('each home has one Book button and the payment choice waits for checkout', async () => {
  mockApi({ '/api/search': json(searchResponse), '/api/payment-methods': paymentMethods(['paypal', 'tilopay']) });
  await openCheckout();
  expect(await screen.findByText('Pay by bank transfer / SINPE, card or PayPal')).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: /paypal/i })).not.toBeInTheDocument();
  expect(screen.queryByRole('button', { name: /sinpe/i })).not.toBeInTheDocument();

  await bookFirstHome();
  const choice = await methodChoice();
  await within(choice).findByLabelText('Credit or debit card');
  const options = within(choice).getAllByRole('radio');
  // Bank transfer / SINPE first and recommended; nothing chosen for the guest.
  expect(options.map((radio) => (radio as HTMLInputElement).id)).toEqual(['checkoutMethod-manual_deposit', 'checkoutMethod-tilopay', 'checkoutMethod-paypal']);
  expect(options.every((radio) => !(radio as HTMLInputElement).checked)).toBe(true);
  expect(within(choice).getByText('Recommended')).toBeInTheDocument();
});

test('the results card names PayPal, not card, while the server lists only PayPal', async () => {
  const fetchMock = mockApi({ '/api/search': json(searchResponse), '/api/payment-methods': paymentMethods(['paypal']) });
  await openCheckout();
  await waitFor(() => expect(fetchMock).toHaveBeenCalledWith('/api/payment-methods', expect.anything()));
  expect(await screen.findByText('Pay by bank transfer / SINPE or PayPal')).toBeInTheDocument();
  await bookFirstHome();
  const choice = await methodChoice();
  expect(within(choice).queryByLabelText('Credit or debit card')).not.toBeInTheDocument();
});

test('submitting without a payment method asks for one and creates no hold', async () => {
  const fetchMock = mockApi({ '/api/search': json(searchResponse), '/api/payment-methods': paymentMethods(['paypal', 'tilopay']) });
  await openCheckout();
  await bookFirstHome();
  fillGuestDetails();
  fireEvent.click(screen.getByRole('button', { name: /continue to payment/i }));
  expect(await screen.findByText('Choose how you would like to pay.')).toBeInTheDocument();
  expect(fetchMock.mock.calls.some(([url]) => String(url).endsWith('/api/holds'))).toBe(false);
});

test('Spanish guests start with bank transfer / SINPE chosen', async () => {
  mockApi({ '/api/search': json({ ...searchResponse, language: 'es' }), '/api/payment-methods': paymentMethods(['paypal', 'tilopay']) });
  await openCheckout('/es/reservar');
  await bookFirstHome('Reservar');
  const choice = await screen.findByRole('group', { name: '¿Cómo quieres pagar?' });
  expect((within(choice).getAllByRole('radio')[0] as HTMLInputElement).checked).toBe(true);
  expect(screen.getByRole('button', { name: 'Reservar estas fechas' })).toBeInTheDocument();
});

test('a guest who picks card holds with Tilopay and is sent to its payment page', async () => {
  CookieConsentService.acceptAll();
  let holdBody: any = null;
  const fetchMock = mockApi({
    '/api/search': json(searchResponse),
    '/api/payment-methods': paymentMethods(['paypal', 'tilopay']),
    '/api/holds': (_url, init) => { holdBody = JSON.parse(String(init?.body)); return json(holdResponse('tilopay')); },
    '/api/tilopay/order': json({ paymentUrl: 'https://secure.tilopay.test/pay/1', orderId: 'KWL-7H3K9QPA', booking: holdResponse('tilopay').booking, nextAction: 'redirect_to_payment' }),
  });
  const assign = mockLocationAssign();

  await openCheckout();
  await bookFirstHome();
  expect(posthog()).toHaveBeenCalledWith('book_clicked', expect.objectContaining({ property_id: PROPERTY_ID }));
  expect(posthog()).toHaveBeenCalledWith('booking_form_viewed', expect.objectContaining({ payment_type: 'unselected' }));
  const choice = await methodChoice();
  fireEvent.click(await within(choice).findByLabelText('Credit or debit card'));
  expect(within(choice).getByAltText('Tilopay').parentElement).toHaveTextContent('Secure payment with .');
  ['Visa', 'Mastercard', 'American Express'].forEach((name) => expect(within(choice).getByAltText(name)).toBeInTheDocument());
  expect(screen.getByText('Secure, encrypted payment. We never see or store your card details.')).toBeInTheDocument();
  expect(posthog()).toHaveBeenCalledWith('payment_option_clicked', expect.objectContaining({ payment_type: 'tilopay', methods_offered: expect.arrayContaining(['tilopay', 'paypal']) }));
  // Picking a radio is not the choice yet; submitting is.
  expect(posthog()).not.toHaveBeenCalledWith('payment_method_selected', expect.anything());
  fillGuestDetails();
  fillBillingAddress();
  fireEvent.click(screen.getByRole('button', { name: /continue to payment/i }));

  await screen.findByText('Your stay is on hold');
  expect(holdBody.paymentMethod).toBe('tilopay');
  expect(posthog()).toHaveBeenCalledWith('payment_method_selected', expect.objectContaining({ payment_type: 'tilopay' }));
  expect(posthog().mock.calls.filter(([name]) => name === 'payment_method_selected')).toHaveLength(1);
  expect(screen.getByText('Complete the card payment before the timer ends so we can confirm your booking.')).toBeInTheDocument();
  expect(screen.queryByRole('group', { name: 'How would you like to pay?' })).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /continue to payment/i }));
  await waitFor(() => expect(assign).toHaveBeenCalledWith('https://secure.tilopay.test/pay/1'));
  const orderCall = fetchMock.mock.calls.find(([url]) => String(url) === '/api/tilopay/order');
  expect(JSON.parse(String(orderCall?.[1]?.body))).toEqual({ bookingSessionId: SESSION_ID, billingAddress: BILLING_ADDRESS });
  expect(orderCall?.[1]?.headers).toMatchObject({ 'Idempotency-Key': expect.stringMatching(/^tilopay-order-/) });
  expect(JSON.parse(window.sessionStorage.getItem('kalawala_tilopay_checkout') ?? '{}')).toMatchObject({ bookingSessionId: SESSION_ID, orderId: 'KWL-7H3K9QPA' });
  expect(posthog()).toHaveBeenCalledWith('payment_started', expect.objectContaining({ payment_type: 'tilopay' }));
});

test('only card guests are asked for a billing address, and it is required', async () => {
  const fetchMock = mockApi({ '/api/search': json(searchResponse), '/api/payment-methods': paymentMethods(['paypal', 'tilopay']) });
  await openCheckout();
  await bookFirstHome();
  const choice = await methodChoice();
  fireEvent.click(await within(choice).findByLabelText('PayPal'));
  expect(screen.queryByLabelText('Street address')).not.toBeInTheDocument();

  fireEvent.click(within(choice).getByLabelText('Credit or debit card'));
  fillGuestDetails();
  // The country the guest typed above is suggested as the billing country.
  fireEvent.change(screen.getByLabelText('Country', { selector: 'input' }), { target: { value: 'costa rica' } });
  expect(screen.getByLabelText('Country', { selector: 'select' })).toHaveValue('CR');
  fireEvent.click(screen.getByRole('button', { name: /continue to payment/i }));

  await waitFor(() => expect(screen.getByLabelText('Street address')).toHaveClass('is-invalid'));
  expect(screen.getByLabelText('City')).toHaveClass('is-invalid');
  expect(screen.getByLabelText('State or region')).toHaveClass('is-invalid');
  expect(screen.getByLabelText('Postal code (if you have one)')).not.toHaveClass('is-invalid');
  expect(fetchMock.mock.calls.some(([url]) => String(url).endsWith('/api/holds'))).toBe(false);
});

test('a guest who picks PayPal gets a PayPal hold', async () => {
  let holdBody: any = null;
  mockApi({
    '/api/search': json(searchResponse),
    '/api/payment-methods': paymentMethods(['paypal', 'tilopay']),
    '/api/holds': (_url, init) => { holdBody = JSON.parse(String(init?.body)); return json(holdResponse('paypal')); },
  });
  await openCheckout();
  await bookFirstHome();
  fireEvent.click(await within(await methodChoice()).findByLabelText('PayPal'));
  fillGuestDetails();
  fireEvent.click(screen.getByRole('button', { name: /continue to payment/i }));
  await screen.findByText('Your stay is on hold');
  expect(holdBody.paymentMethod).toBe('paypal');
});

test('instalments are offered only when the server switches them on, and go through Tilopay', async () => {
  CookieConsentService.acceptAll();
  let holdBody: any = null;
  mockApi({
    '/api/search': json(searchResponse),
    '/api/payment-methods': paymentMethods(['paypal', 'tilopay'], true),
    '/api/holds': (_url, init) => { holdBody = JSON.parse(String(init?.body)); return json(holdResponse('tilopay')); },
    '/api/tilopay/order': json({ paymentUrl: 'https://secure.tilopay.test/pay/1', orderId: 'KWL-7H3K9QPA', booking: holdResponse('tilopay').booking }),
  });
  const assign = mockLocationAssign();
  await openCheckout();
  await bookFirstHome();
  fireEvent.click(await within(await methodChoice()).findByLabelText('Minicuotas BAC: pay in instalments'));
  expect(screen.getByText(/12 to 36 monthly payments, only with a BAC credit card/)).toBeInTheDocument();
  fillGuestDetails();
  fillBillingAddress();
  fireEvent.click(screen.getByRole('button', { name: /continue to payment/i }));
  await screen.findByText('Your stay is on hold');
  expect(holdBody.paymentMethod).toBe('tilopay');
  expect(screen.getByText('Card payment in instalments')).toBeInTheDocument();
  expect(posthog()).toHaveBeenCalledWith('payment_method_selected', expect.objectContaining({ payment_type: 'tilopay_installments' }));

  fireEvent.click(screen.getByRole('button', { name: /continue to payment/i }));
  await waitFor(() => expect(assign).toHaveBeenCalled());
  expect(JSON.parse(window.sessionStorage.getItem('kalawala_tilopay_checkout') ?? '{}')).toMatchObject({ installments: true });
  expect(posthog()).toHaveBeenCalledWith('payment_started', expect.objectContaining({ payment_type: 'tilopay_installments' }));
});

test('no instalments option while the server has them off', async () => {
  mockApi({ '/api/search': json(searchResponse), '/api/payment-methods': paymentMethods(['paypal', 'tilopay'], false) });
  await openCheckout();
  await bookFirstHome();
  expect(within(await methodChoice()).queryByLabelText('Minicuotas BAC: pay in instalments')).not.toBeInTheDocument();
});

test('a guest can release a card hold and pick another method on a fresh quote', async () => {
  CookieConsentService.acceptAll();
  const holdBodies: any[] = [];
  let searches = 0;
  const fetchMock = mockApi({
    '/api/search': () => { searches += 1; return json(searches === 1 ? searchResponse : { ...searchResponse, quoteId: 'qt_FRESH', bookingSessionId: 'aaaaaaaa-5c30-4b09-bb49-12fd1df120f1' }); },
    '/api/payment-methods': paymentMethods(['paypal', 'tilopay']),
    [`/api/holds/${SESSION_ID}/release`]: json({ bookingSessionId: SESSION_ID, reservationPublicId: 'KWL-7H3K9QPA', status: 'released' }),
    '/api/holds': (_url, init) => { holdBodies.push(JSON.parse(String(init?.body))); return json(holdBodies.length === 1 ? holdResponse('tilopay') : holdResponse('paypal')); },
  });
  await openCheckout();
  await bookFirstHome();
  fireEvent.click(await within(await methodChoice()).findByLabelText('Credit or debit card'));
  fillGuestDetails();
  fillBillingAddress();
  fireEvent.click(screen.getByRole('button', { name: /continue to payment/i }));
  await screen.findByText('Your stay is on hold');

  fireEvent.click(screen.getByRole('button', { name: 'Choose another payment method' }));
  const choice = await methodChoice();
  const releaseCall = fetchMock.mock.calls.find(([url]) => String(url).endsWith('/release'));
  expect(releaseCall?.[1]).toMatchObject({ method: 'POST', headers: expect.objectContaining({ 'Idempotency-Key': expect.stringMatching(/^hold-release-/) }) });
  expect(posthog()).toHaveBeenCalledWith('hold_released', expect.objectContaining({ payment_type: 'tilopay' }));
  // The guest's details are kept; only the method is asked again.
  expect(screen.getByLabelText('First name')).toHaveValue('Ana');

  fireEvent.click(within(choice).getByLabelText('PayPal'));
  fireEvent.click(screen.getByRole('button', { name: /continue to payment/i }));
  await screen.findByText('Your stay is on hold');
  expect(holdBodies[1]).toMatchObject({ paymentMethod: 'paypal', quoteId: 'qt_FRESH' });
});

test('a hold the server keeps (payment may be through) stays, with a message', async () => {
  mockApi({
    '/api/search': json(searchResponse),
    '/api/payment-methods': paymentMethods(['paypal', 'tilopay']),
    [`/api/holds/${SESSION_ID}/release`]: json({ error: { code: 'payment_may_be_complete', message: 'x', retryable: false } }, 409),
    '/api/holds': json(holdResponse('tilopay')),
  });
  await openCheckout();
  await bookFirstHome();
  fireEvent.click(await within(await methodChoice()).findByLabelText('Credit or debit card'));
  fillGuestDetails();
  fillBillingAddress();
  fireEvent.click(screen.getByRole('button', { name: /continue to payment/i }));
  await screen.findByText('Your stay is on hold');
  fireEvent.click(screen.getByRole('button', { name: 'Choose another payment method' }));
  expect(await screen.findByText('Your payment may already have gone through, so we kept this booking. Please contact us before paying again.')).toBeInTheDocument();
  expect(screen.getByText('Your stay is on hold')).toBeInTheDocument();
});

test('a bank transfer hold asks for the receipt within an hour, then shows the real wait once it is sent', async () => {
  const now = Date.parse('2099-06-01T12:20:00Z');
  jest.spyOn(Date, 'now').mockReturnValue(now);
  let releaseInit: RequestInit | undefined;
  mockApi({
    '/api/search': json(searchResponse),
    '/api/payment-methods': paymentMethods(['paypal', 'tilopay']),
    '/api/deposit-holds': json(depositHold),
    [`/api/holds/${SESSION_ID}/release`]: (_url, init) => { releaseInit = init; return json({ status: 'released' }); },
  });
  await openCheckout();
  await bookFirstHome();
  fireEvent.click(await within(await methodChoice()).findByLabelText(/^Bank transfer \/ SINPE Móvil/));
  fillGuestDetails();
  fireEvent.click(screen.getByRole('button', { name: 'Reserve these dates' }));

  // 40 minutes left of the hour from 12:00, though the hold itself runs to the 3rd.
  expect(await screen.findByText('Send your payment receipt within')).toBeInTheDocument();
  expect(screen.getByText('40:00')).toBeInTheDocument();
  expect(screen.queryByText('Your reservation expires in')).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Choose another payment method' }));
  await methodChoice();
  expect(releaseInit?.headers).toMatchObject({ Authorization: 'Bearer deposit-access-token-value' });
});

test('after the hour the bank transfer hold shows its real time left', async () => {
  jest.spyOn(Date, 'now').mockReturnValue(Date.parse('2099-06-01T13:30:00Z'));
  window.localStorage.setItem('kalawala_deposit_checkout', JSON.stringify(depositHold));
  mockApi({});
  renderAt('/en/book');
  expect(await screen.findByText('Your reservation expires in')).toBeInTheDocument();
  expect(screen.queryByText('Send your payment receipt within')).not.toBeInTheDocument();
});

test('a Tilopay hold reopened from the payment email continues with the card', async () => {
  mockApi({
    [`/api/holds/${SESSION_ID}`]: json(holdResponse('tilopay')),
    '/api/payment-methods': paymentMethods(['paypal', 'tilopay']),
    '/api/tilopay/order': json({ paymentUrl: 'https://secure.tilopay.test/pay/9', orderId: 'KWL-7H3K9QPA', booking: holdResponse('tilopay').booking }),
  });
  const assign = mockLocationAssign();
  renderAt(`/en/book?bookingSessionId=${SESSION_ID}`);
  await screen.findByText('Your stay is on hold');
  expect(screen.getByText('Complete the card payment before the timer ends so we can confirm your booking.')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /continue to payment/i }));
  await waitFor(() => expect(assign).toHaveBeenCalledWith('https://secure.tilopay.test/pay/9'));
});

test('confirms the booking on return from Tilopay', async () => {
  window.sessionStorage.setItem('kalawala_tilopay_checkout', JSON.stringify({ bookingSessionId: SESSION_ID, orderId: 'KWL-7H3K9QPA', language: 'en' }));
  const fetchMock = mockApi({
    '/api/tilopay/confirm': json({ booking: confirmedBooking, payment: { method: 'tilopay', status: 'captured', orderId: 'KWL-7H3K9QPA', transactionId: '4300', capturedAt: '2099-06-01T12:20:00Z' } }),
  });

  renderAt('/en/book/return/?code=1&order=KWL-7H3K9QPA&tpt=4300&auth=123456');
  expect(screen.getByText('Confirming your card payment')).toBeInTheDocument();
  await screen.findByText('Your stay is booked.');

  const [url, init] = fetchMock.mock.calls[0];
  expect(url).toBe('/api/tilopay/confirm');
  expect(JSON.parse(String(init.body))).toEqual({ bookingSessionId: SESSION_ID, returnQuery: 'code=1&order=KWL-7H3K9QPA&tpt=4300&auth=123456' });
  expect(screen.getByText('KWL-7H3K9QPA')).toBeInTheDocument();
  expect(window.sessionStorage.getItem('kalawala_tilopay_checkout')).toBeNull();
  expect(window.sessionStorage.getItem('kalawala_booking_confirmation')).toContain('KWL-7H3K9QPA');
  expect(screen.getByTestId('location')).toHaveTextContent('/en/book/confirmed');
  expect(screen.getByText('Card payment')).toBeInTheDocument();
});

test('a declined card keeps the dates and lets the guest pay again', async () => {
  window.sessionStorage.setItem('kalawala_tilopay_checkout', JSON.stringify({ bookingSessionId: SESSION_ID, orderId: 'KWL-7H3K9QPA', propertyId: PROPERTY_ID, installments: true, language: 'en', billingAddress: BILLING_ADDRESS }));
  const fetchMock = mockApi({
    '/api/tilopay/confirm': json({ error: { code: 'payment_declined', message: 'The card was declined.', retryable: false } }, 402),
    '/api/tilopay/order': json({ paymentUrl: 'https://secure.tilopay.test/pay/2', orderId: 'KWL-7H3K9QPA', booking: holdResponse('tilopay').booking }),
  });
  const assign = mockLocationAssign();

  renderAt('/en/book/return/?code=2&order=KWL-7H3K9QPA');
  await screen.findByText('Your card was declined. Your dates are still held, so you can try again or use another card.');
  expect(screen.queryByText('Your stay is booked.')).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Try the card payment again' }));
  await waitFor(() => expect(assign).toHaveBeenCalledWith('https://secure.tilopay.test/pay/2'));
  const orderCall = fetchMock.mock.calls.find(([url]) => String(url) === '/api/tilopay/order');
  expect(JSON.parse(String(orderCall?.[1]?.body))).toEqual({ bookingSessionId: SESSION_ID, billingAddress: BILLING_ADDRESS });

  // Counted without cookie consent too, as Minicuotas, and with nothing that names the booking.
  expect(posthog()).toHaveBeenCalledWith('payment_failed', { payment_type: 'tilopay_installments', property_id: PROPERTY_ID, stage: 'return', reason: 'payment_declined', language: 'en' });
  expect(posthog()).toHaveBeenCalledWith('payment_started', { payment_type: 'tilopay_installments', property_id: PROPERTY_ID, value_cents: null, currency: null, retry: true, language: 'en' });
});

test('after a decline the guest can correct the billing address before paying again', async () => {
  window.sessionStorage.setItem('kalawala_tilopay_checkout', JSON.stringify({ bookingSessionId: SESSION_ID, orderId: 'KWL-7H3K9QPA', language: 'en', billingAddress: { ...BILLING_ADDRESS, city: 'Miamy', postalCode: '3310' } }));
  const fetchMock = mockApi({
    '/api/tilopay/confirm': json({ error: { code: 'payment_declined', message: 'The card was declined.', retryable: false } }, 402),
    '/api/tilopay/order': json({ paymentUrl: 'https://secure.tilopay.test/pay/2', orderId: 'KWL-7H3K9QPA', booking: holdResponse('tilopay').booking }),
  });
  const assign = mockLocationAssign();

  renderAt('/en/book/return/?code=5&order=KWL-7H3K9QPA');
  fireEvent.click(await screen.findByRole('button', { name: 'Change billing address' }));
  expect(screen.getByLabelText('City')).toHaveValue('Miamy');
  expect(screen.getByLabelText('Country')).toHaveValue('US');

  fireEvent.change(screen.getByLabelText('City'), { target: { value: '' } });
  fireEvent.click(screen.getByRole('button', { name: 'Try the card payment again' }));
  expect(screen.getByLabelText('City')).toHaveClass('is-invalid');
  expect(assign).not.toHaveBeenCalled();

  fireEvent.change(screen.getByLabelText('City'), { target: { value: 'Miami' } });
  fireEvent.change(screen.getByLabelText('Postal code (if you have one)'), { target: { value: '33101' } });
  fireEvent.click(screen.getByRole('button', { name: 'Try the card payment again' }));
  await waitFor(() => expect(assign).toHaveBeenCalledWith('https://secure.tilopay.test/pay/2'));
  const corrected = { ...BILLING_ADDRESS, postalCode: '33101' };
  const orderCall = fetchMock.mock.calls.find(([url]) => String(url) === '/api/tilopay/order');
  expect(JSON.parse(String(orderCall?.[1]?.body)).billingAddress).toEqual(corrected);
  expect(JSON.parse(window.sessionStorage.getItem('kalawala_tilopay_checkout') ?? '{}').billingAddress).toEqual(corrected);
});

test('a payment Tilopay reports in the wrong mode asks the guest not to pay again', async () => {
  window.sessionStorage.setItem('kalawala_tilopay_checkout', JSON.stringify({ bookingSessionId: SESSION_ID, orderId: 'KWL-7H3K9QPA', language: 'en' }));
  mockApi({ '/api/tilopay/confirm': json({ error: { code: 'payment_not_verified', message: 'x', retryable: false } }, 409) });

  renderAt('/en/book/return/?code=1&order=KWL-7H3K9QPA');
  expect(screen.getByText('Please keep this page open while we verify your card payment.')).toBeInTheDocument();
  expect(screen.queryByText(/PayPal/)).not.toBeInTheDocument();
  const warning = await screen.findByText('We could not verify this payment. Please do not pay again: contact us and we will sort it out.');
  const alert = warning.closest('[role="alert"]');
  expect(alert).not.toHaveTextContent(/try again/i);
  expect(alert).toHaveTextContent(/WhatsApp/);
  expect(screen.queryByRole('button', { name: 'Try the card payment again' })).not.toBeInTheDocument();
});

test('a PayPal return is still captured with PayPal even after an earlier card attempt', async () => {
  window.sessionStorage.setItem('kalawala_tilopay_checkout', JSON.stringify({ bookingSessionId: 'old-session', orderId: 'KWL-OLD', language: 'en' }));
  window.sessionStorage.setItem('kalawala_paypal_checkout', JSON.stringify({ bookingSessionId: SESSION_ID, paypalOrderId: 'PAY-ORDER-123', language: 'en' }));
  const fetchMock = mockApi({
    [`/api/bookings/${SESSION_ID}/paypal/capture`]: json({ booking: confirmedBooking, payment: { method: 'paypal', status: 'captured', paypalOrderId: 'PAY-ORDER-123', paypalCaptureId: 'CAP-1' } }),
  });

  renderAt('/en/book/return?token=PAY-ORDER-123&PayerID=PAYER-456');
  await screen.findByText('Your stay is booked.');
  expect(fetchMock.mock.calls.map(([url]) => String(url))).toEqual([`/api/bookings/${SESSION_ID}/paypal/capture`]);
});

const listingBookPath = '/en/book?arrivalDate=2099-06-10&departureDate=2099-06-14&guests=2&property=Geco&autoSearch=true&src=listing_offer&book=1';

test('Book on a listing offer opens checkout for that home straight away, with the payment choice', async () => {
  mockApi({ '/api/search': json(searchResponse), '/api/payment-methods': paymentMethods(['paypal', 'tilopay']) });
  renderAt(listingBookPath);

  await screen.findByRole('heading', { name: 'Checkout' });
  const choice = await methodChoice();
  await within(choice).findByLabelText('Credit or debit card');
  // The one-shot parameters are gone, so a refresh or Back does not reopen it.
  expect(screen.getByTestId('location').textContent).not.toMatch(/book=1|autoSearch|src=/);
});

test('Back from that checkout shows the other homes for the same dates, without searching again', async () => {
  const fetchMock = mockApi({ '/api/search': json(searchResponse), '/api/payment-methods': paymentMethods(['paypal', 'tilopay']) });
  renderAt(listingBookPath);
  await screen.findByRole('heading', { name: 'Checkout' });

  fireEvent.click(screen.getAllByRole('button', { name: /back/i })[0]);
  await screen.findByRole('button', { name: 'Book' });
  expect(fetchMock.mock.calls.filter(([url]) => String(url).includes('/api/search'))).toHaveLength(1);
});

test('when the home is no longer free for those dates the guest stays on the results', async () => {
  const rana = { ...searchResponse.properties[0], propertyId: 'rana-id', slug: 'Rana', name: 'Casa Rana' };
  mockApi({ '/api/search': json({ ...searchResponse, properties: [rana] }), '/api/payment-methods': paymentMethods(['paypal', 'tilopay']) });
  renderAt(listingBookPath);
  expect(await screen.findByText(/is not available for these dates/)).toBeInTheDocument();
  expect(screen.getByText('Casa Rana')).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Checkout' })).not.toBeInTheDocument();
});

describe('a card hold whose time ran out', () => {
  const NOT_CHARGED = 'Your card was not charged.';
  const FRESH_SESSION = 'aaaaaaaa-5c30-4b09-bb49-12fd1df120f1';
  const errorBody = (code: string, status = 409) => json({ error: { code, message: 'x', retryable: false } }, status);

  function endedHold(method: 'paypal' | 'tilopay' = 'tilopay', status = 'hold_expired') {
    const hold = holdResponse(method);
    return { ...hold, booking: { ...hold.booking, status, hold: { status: 'expired', expiresAt: '2020-01-01T00:00:00Z' } } };
  }

  /** The guest opens the ended booking again, from the email or a reload. */
  function reopen(routes: Record<string, Response | Route> = {}, hold: unknown = endedHold()) {
    const fetchMock = mockApi({
      [`/api/holds/${SESSION_ID}`]: json(hold),
      '/api/payment-methods': paymentMethods(['paypal', 'tilopay']),
      '/api/tilopay/confirm': errorBody('payment_already_failed'),
      [`/api/holds/${SESSION_ID}/release`]: errorBody('hold_not_releasable'),
      '/api/search': json({ ...searchResponse, quoteId: 'qt_FRESH', bookingSessionId: FRESH_SESSION }),
      ...routes,
    });
    renderAt(`/en/book?bookingSessionId=${SESSION_ID}`);
    return fetchMock;
  }

  test('says nothing was charged and offers the same dates, not the dead payment buttons', async () => {
    const fetchMock = reopen();
    expect(await screen.findByText(NOT_CHARGED)).toBeInTheDocument();
    expect(screen.getByText('Your time to pay ran out')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /continue to payment/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Choose another payment method' })).not.toBeInTheDocument();
    expect(screen.queryByText('Booking expired')).not.toBeInTheDocument();
    expect(posthog().mock.calls.filter(([name]) => name === 'payment_failed')).toEqual([['payment_failed', expect.objectContaining({ payment_type: 'tilopay', stage: 'hold_expired', reason: 'payment_already_failed' })]]);

    fireEvent.click(screen.getByRole('button', { name: 'Book these dates again' }));
    await methodChoice();
    expect(screen.getByText('Casa Geco', { selector: '.booking-checkout-panel__summary strong' })).toBeInTheDocument();
    const search = fetchMock.mock.calls.find(([url]) => String(url).endsWith('/api/search'));
    expect(JSON.parse(String(search?.[1]?.body))).toMatchObject({ arrivalDate: '2099-06-10', departureDate: '2099-06-14', guests: 2 });
    // The old hold is let go first, or it could make the dates look taken.
    const urls = fetchMock.mock.calls.map(([url]) => String(url));
    expect(urls.findIndex((url) => url.endsWith('/release'))).toBeLessThan(urls.findIndex((url) => url.endsWith('/api/search')));
  });

  test('when someone else took the dates, says so and shows the other homes', async () => {
    reopen({ '/api/search': json({ ...searchResponse, properties: [{ ...property, propertyId: 'other', slug: 'Pitaya', name: 'Casa Pitaya' }] }) });
    fireEvent.click(await screen.findByRole('button', { name: 'Book these dates again' }));
    expect(await screen.findByText('This home is no longer available for those dates.')).toBeInTheDocument();
    expect(screen.getAllByText('Casa Pitaya').length).toBeGreaterThan(0);
  });

  test.each([
    ['payment_received_after_hold_expired', 'Your payment arrived after the hold ended. We will refund it in full; please contact us.'],
    ['payment_not_verified', undefined],
  ])('never offers to pay again when money may have arrived (%s)', async (code, message) => {
    reopen({ '/api/tilopay/confirm': errorBody(code) });
    const alert = await screen.findByRole('alert');
    if (message) expect(alert).toHaveTextContent(message);
    expect(alert).not.toHaveTextContent('Please reload the page');
    expect(screen.queryByText(NOT_CHARGED)).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Book these dates again' })).not.toBeInTheDocument();
  });

  test('makes no claim about the card when Tilopay cannot be asked', async () => {
    reopen({ '/api/tilopay/confirm': errorBody('provider_unavailable', 503) });
    expect(await screen.findByRole('button', { name: 'Book these dates again' })).toBeInTheDocument();
    expect(screen.queryByText(NOT_CHARGED)).not.toBeInTheDocument();
  });

  test('a payment that did go through ends in the confirmation', async () => {
    reopen({ '/api/tilopay/confirm': json({ booking: confirmedBooking, payment: { method: 'tilopay', status: 'captured', orderId: 'KWL-7H3K9QPA', transactionId: '4300' } }) }, endedHold('tilopay', 'hold_active'));
    expect(await screen.findByText('Your stay is booked.')).toBeInTheDocument();
  });

  test('a PayPal hold offers the dates again without asking Tilopay', async () => {
    const fetchMock = reopen({}, endedHold('paypal'));
    expect(await screen.findByRole('button', { name: 'Book these dates again' })).toBeInTheDocument();
    expect(fetchMock.mock.calls.some(([url]) => String(url).includes('/tilopay/'))).toBe(false);
  });

  test('the server ending the hold first switches the page over too', async () => {
    reopen({ '/api/tilopay/order': errorBody('hold_expired') }, holdResponse('tilopay'));
    fireEvent.click(await screen.findByRole('button', { name: /continue to payment/i }));
    expect(await screen.findByText(NOT_CHARGED)).toBeInTheDocument();
  });

  test('coming back from Tilopay too late opens the ended booking instead of an error', async () => {
    window.sessionStorage.setItem('kalawala_tilopay_checkout', JSON.stringify({ bookingSessionId: SESSION_ID, orderId: 'KWL-7H3K9QPA', language: 'en' }));
    mockApi({ '/api/tilopay/confirm': errorBody('hold_expired') });
    const replace = jest.fn();
    Object.defineProperty(window, 'location', { configurable: true, value: { ...originalLocation, replace } });
    renderAt('/en/book/return/?code=2&order=KWL-7H3K9QPA');
    await waitFor(() => expect(replace).toHaveBeenCalledWith(`/en/book?bookingSessionId=${SESSION_ID}`));
  });

  test('the page switches over by itself when the timer ends', async () => {
    const ending = holdResponse('tilopay');
    ending.booking.hold.expiresAt = new Date(Date.now() + 1500).toISOString();
    reopen({}, ending);
    expect(await screen.findByRole('button', { name: /continue to payment/i })).toBeInTheDocument();
    expect(await screen.findByText(NOT_CHARGED, undefined, { timeout: 6000 })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /continue to payment/i })).not.toBeInTheDocument();
  }, 10000);
});

// ── what cancelling costs ──

const SERVICE_FEES = /Service fees \(payment processing\) may not be refunded, even on a flexible booking\./;
const CANCEL_COST = /has no cost if you paid by SINPE or bank transfer, but it may have one if you paid by card or PayPal\./;
const GUARANTEE = 'Full refund guaranteed if you cancel up to 24 hours before check-in.';

test('flexible checkout shows the fee terms and the SINPE refund guarantee', async () => {
  mockApi({ '/api/search': json(searchResponse), '/api/payment-methods': paymentMethods(['paypal', 'tilopay']) });
  await openCheckout();
  await bookFirstHome();
  const choice = await methodChoice();
  await within(choice).findByLabelText('Credit or debit card');
  expect(screen.getByText(SERVICE_FEES)).toHaveTextContent(CANCEL_COST);
  // One promise, inside the bank transfer / SINPE option only.
  const guarantee = within(choice).getByText(GUARANTEE);
  expect(guarantee.parentElement).toContainElement(document.getElementById('checkoutMethod-manual_deposit'));
});

test('the non-refundable rate never promises a refund', async () => {
  mockApi({ '/api/search': json(searchResponse), '/api/payment-methods': paymentMethods(['paypal', 'tilopay']) });
  await openCheckout();
  fireEvent.click(screen.getByRole('button', { name: /^Non-refundable/ }));
  await bookFirstHome();
  await methodChoice();
  expect(screen.getByText(SERVICE_FEES)).toBeInTheDocument();
  expect(screen.queryByText(CANCEL_COST)).not.toBeInTheDocument();
  expect(screen.queryByText(GUARANTEE)).not.toBeInTheDocument();
});

test('a stay is refundable only on the flexible rate, before the deadline, up to 28 nights', () => {
  const stay = { arrivalDate: '2099-06-10', departureDate: '2099-06-14' };
  // Check-in is 15:00 in Costa Rica (21:00 UTC), so the last moment is a day before that.
  const deadline = Date.parse('2099-06-09T21:00:00Z');
  expect(isRefundableStay(stay, false, deadline - 1)).toBe(true);
  expect(isRefundableStay(stay, false, deadline)).toBe(false);
  expect(isRefundableStay(stay, true, deadline - 1)).toBe(false);
  expect(isRefundableStay({ ...stay, departureDate: '2099-07-08' }, false, deadline - 1)).toBe(true);
  expect(isRefundableStay({ ...stay, departureDate: '2099-07-09' }, false, deadline - 1)).toBe(false);
});
