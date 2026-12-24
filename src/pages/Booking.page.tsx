import React from 'react';
import { Alert, Button, Col, Container, Form, Row, Spinner } from 'react-bootstrap';
import { Helmet } from 'react-helmet';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faBath, faBuildingColumns, faCalendarDays, faCar, faCheck, faChevronDown, faChevronLeft, faChevronRight, faChevronUp, faFilter, faKitchenSet, faLocationDot, faLock, faMobileScreen, faPaw, faPlus, faSnowflake, faSwimmingPool, faUser, faWifi } from '@fortawesome/free-solid-svg-icons';
import { countryCodeFromText, countryOptions } from './Booking.countries';
import amexLogo from '../assets/images/payments/amex.svg';
import mastercardLogo from '../assets/images/payments/mastercard.svg';
import paypalLogo from '../assets/images/payments/paypal.svg';
import tilopayLogo from '../assets/images/payments/tilopay.svg';
import visaLogo from '../assets/images/payments/visa.svg';
import { GoogleReCaptchaProvider, useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import FixedNavigation from '../components/FixedNavigation/FixedNavigation.component';
import { bookingLanguage, useLocale } from '../i18n';
import { readStashedDepositToken } from '../utils/depositLinkToken';
import { persistPortalSession, markNoPortalAccess, hasNoPortalAccess } from '../services/PortalSession.service';
import { PHONE_PLACEHOLDER, initialPhoneValue } from '../utils/phonePrefix';
import {
  BookingApiError,
  BookingAvailableProperty,
  BookingPrice,
  DepositHandoffResponse,
  BookingLanguage,
  BookingSearchResponse,
  PayPalCaptureResponse,
  DepositHoldResponse,
  PayPalHoldResponse,
  CardPaymentProvider,
  TilopayConfirmResponse,
  capturePayPalOrder,
  cardProvidersFrom,
  confirmTilopayPayment,
  TilopayBillingAddress,
  createDepositHold,
  createPayPalHold,
  createPayPalOrder,
  createTilopayOrder,
  fetchHoldState,
  getPaymentMethods,
  installmentsOfferedFrom,
  releaseHold,
  getDepositHandoff,
  portalLogin,
  recordDepositHandoffEvent,
  searchAvailability,
  uploadDepositReceipt,
  isPropertyNotBookableError,
} from '../services/BookingApi.service';
import { filterBookable, markNotBookable, usePropertyCatalog } from '../services/PropertyCatalog.service';
import {
  trackBookingSearch,
  trackAvailabilityResults,
  trackNearbyDateSelected,
  trackCheckoutStarted,
  trackBookingConfirmed,
  trackManualDepositHandoffClicked,
  trackPaymentMethodSelected,
  trackPropertyViewed,
  trackBookingFormViewed,
  trackBookingFormStarted,
  trackPaymentStarted,
  trackPaymentCompleted,
  trackPaypalApproved,
  trackContactWhatsappClicked,
  trackBookClicked,
  trackHoldReleased,
  trackPaymentOptionClicked,
  trackBookingFormRejected,
  trackHoldFailed,
  trackPaymentFailed,
  type PaymentType,
} from '../services/BookingAnalytics.service';
import { useExchangeRate } from '../hooks/useExchangeRate';
import { useDisplayRates } from '../hooks/useDisplayRates';
import { isPrerender } from '../utils/isPrerender';
import { formatColones, formatEuroRate, formatExchangeRate, localizePrice, primaryCurrencyFor, PriceFigure } from '../utils/money';
import { addDays, getCostaRicaToday } from '../utils/dates';
import {
  PROPERTY_DISPLAY_NAMES,
  IImageDescription,
  gecoImageDescriptions, gecoImageDescriptionsES,
  ranaImageDescriptions, ranaImageDescriptionsES,
  tucanoImageDescriptions, tucanoImageDescriptionsES,
  pappagalloImageDescriptions, pappagalloImageDescriptionsES,
  VillaMarImageDescriptions, VillaMarImageDescriptionsES,
  VillaCoralImageDescriptions, VillaCoralImageDescriptionsES,
  ArekaImageDescriptions, ArekaImageDescriptionsES,
  PlumeriaImageDescriptions, PlumeriaImageDescriptionsES,
  LirioImageDescriptions, LirioImageDescriptionsES,
  GiuliaImageDescriptions, GiuliaImageDescriptionsES,
  delfinImageDescriptions, delfinImageDescriptionsES,
} from '../utils/constants';
import { bookingStrings, BookingStrings } from './Booking.i18n';
import NearbyStays from '../components/NearbyStays/NearbyStays.component';
import type { NearbyStay } from '../utils/nearbyStays';
import { isAvailabilityShortcut, parseShortcut, resolveFixedShortcut, type ParsedShortcut, type ResolvedStay } from '../utils/dateShortcuts';
import { resolveAvailabilityShortcut } from '../services/availabilityShortcuts';
import './Booking.style.scss';
import { pathForKey, routeKeyForSlug } from '../routes.config';
import { datedListingUrl, saveStayQuote } from '../components/DatedStayOffer/datedStay';
import { canonicalUrl } from '../i18n/seo';

type WizardStep = 'search' | 'results' | 'checkout' | 'deposit' | 'confirmation';

type WarningStringKey =
  | 'warningMinimumStay'
  | 'warningGuestCapacity'
  | 'warningArrivalDay'
  | 'warningLeadTime'
  | 'warningGapRule';

const amenityIcons: Record<string, typeof faWifi> = { ac: faSnowflake, kitchen: faKitchenSet, parking: faCar, wifi: faWifi, bath: faBath, pet: faPaw, pool: faSwimmingPool };

const PUERTO_VIEJO_CENTER_SLUGS = new Set(['geco', 'rana', 'tucano', 'pappagallo', 'delfin']);

// Clears FixedNavigation's sticky bar (80px floor height, more if its content
// wraps to two lines on a narrow viewport) when scrolling the results section
// into view.
const RESULTS_SCROLL_OFFSET = 96;

const BOOKING_TERMS_URL = 'https://drive.google.com/file/d/13eURKhO8Bazf3UN-K3U-q9mMguow4Mf4/view?usp=drive_link';

// How often an open deposit-checkout tab re-checks its hold while waiting on
// the guest (to upload a receipt) or on staff (to review one). Staff can
// reject a deposit at any time via the emailed link — without this poll, an
// already-open tab has no way to learn that happened and keeps showing a hold
// that no longer exists (#332).
const DEPOSIT_HOLD_POLL_INTERVAL_MS = 20_000;

// Search quotes live ten minutes server-side (QUOTE_TTL_MS in the booking
// server's search.ts), and guests often take longer than that to fill in the
// checkout form. A quote this close to expiring is refreshed before the hold
// call rather than sent off to fail.
const QUOTE_REFRESH_MARGIN_MS = 30_000;

function isQuoteStale(quote: BookingSearchResponse, nowMs = Date.now()): boolean {
  const expiresAtMs = Date.parse(quote.quoteExpiresAt);
  return Number.isFinite(expiresAtMs) && expiresAtMs - nowMs < QUOTE_REFRESH_MARGIN_MS;
}

function isApiError(error: unknown, status: number, code: string): boolean {
  return error instanceof BookingApiError && error.status === status && error.code === code;
}

/** The API's error code, for analytics; anything else (offline, say) is 'unknown'. */
function errorReason(error: unknown): string { return error instanceof BookingApiError && error.code ? error.code : 'unknown'; }

/** The server kept the hold because money may already have reached it. */
function isHoldKeptError(error: unknown): boolean {
  return error instanceof BookingApiError && error.status === 409 && (error.code === 'payment_may_be_complete' || error.code === 'deposit_under_review' || error.code === 'booking_already_confirmed');
}

/**
 * What Tilopay says about a card hold whose time ran out. Only "unpaid" lets
 * the page tell the guest that nothing was charged; the two paid ones send them
 * to staff instead of offering to pay again.
 */
type ExpiredHoldPayment = 'checking' | 'unpaid' | 'unknown' | 'paid_too_late' | 'not_verified';
function expiredHoldPaymentFrom(error: unknown): ExpiredHoldPayment {
  if (!(error instanceof BookingApiError)) return 'unknown';
  switch (error.code) {
    case 'payment_received_after_hold_expired': return 'paid_too_late';
    case 'payment_not_verified': return 'not_verified';
    // The server answers these only after Tilopay reported no payment, or when none was ever started.
    case 'hold_expired': case 'payment_already_failed': case 'invalid_booking_state':
    case 'payment_not_completed': case 'payment_cancelled': case 'payment_declined': return 'unpaid';
    default: return 'unknown';
  }
}
function isHoldExpiredError(error: unknown): boolean {
  return error instanceof BookingApiError && (error.code === 'hold_expired' || error.code === 'payment_already_failed');
}

/** True once `expiresAt` has passed. The second's grace lets the server's clock get there too. */
function useTimeUp(expiresAt: string | undefined): boolean {
  const isUp = () => { const ms = Date.parse(expiresAt ?? ''); return Number.isFinite(ms) && Date.now() >= ms + 1000; };
  const [, setTicks] = React.useState(0);
  const up = isUp();
  React.useEffect(() => {
    if (!expiresAt || up) return;
    const id = window.setInterval(() => { if (isUp()) setTicks((n) => n + 1); }, 1000);
    return () => window.clearInterval(id);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expiresAt, up]);
  return up;
}

/**
 * How a guest can pay, in checkout. One "Book" button per home opens checkout
 * and the guest picks one of these after their details.
 */
type CheckoutMethod = 'manual_deposit' | 'tilopay' | 'tilopay_installments' | 'paypal';

/** The methods this home can be booked with now, bank transfer / SINPE first. */
function checkoutMethodsFor(property: BookingAvailableProperty, cardProviders: CardPaymentProvider[], installmentsOffered: boolean): CheckoutMethod[] {
  const methods: CheckoutMethod[] = [];
  if (property.actions?.canUseManualDepositHandoff !== false) methods.push('manual_deposit');
  if (property.actions?.canCreatePayPalHold !== false) {
    if (cardProviders.includes('tilopay')) methods.push('tilopay');
    if (installmentsOffered && cardProviders.includes('tilopay')) methods.push('tilopay_installments');
    if (cardProviders.includes('paypal')) methods.push('paypal');
  }
  return methods;
}

/** The guest's pick, or the only method there is. */
function effectiveCheckoutMethod(selected: CheckoutMethod | null, available: CheckoutMethod[]): CheckoutMethod | null {
  if (selected && available.includes(selected)) return selected;
  return available.length === 1 ? available[0] : null;
}

/**
 * Nothing is preselected: the hold is made with the method, and a silent
 * default sends guests who can't use it into a hold they can't pay. Spanish
 * visitors are the exception, bank transfer / SINPE being the local norm.
 */
function defaultCheckoutMethod(property: BookingAvailableProperty, language: BookingLanguage): CheckoutMethod | null {
  return language === 'es' && property.actions?.canUseManualDepositHandoff !== false ? 'manual_deposit' : null;
}

type HoldAttemptOutcome<T> =
  | { ok: true; value: T; quote: BookingSearchResponse; property: BookingAvailableProperty }
  | { ok: false; message: string; reason: string };

/**
 * Mirrors `isPetFriendly` in the backend catalog: the `pet` amenity is what
 * makes a home pet friendly, so the badge on the card and the pet filter can
 * never disagree. Today that is Casa Geco, Rana, Tucano, Pappagallo and Lirio.
 */
function isPetFriendly(property: BookingAvailableProperty): boolean {
  return property.amenities.some((amenity) => amenity.code === 'pet');
}

function getPropertyLocation(slug: string, strings: BookingStrings): string {
  return PUERTO_VIEJO_CENTER_SLUGS.has(slug.toLowerCase())
    ? strings.locationPuertoViejo
    : strings.locationPlayaChiquita;
}

type LocationFilter = 'all' | 'center' | 'chiquita';

function locationBucket(slug: string): Exclude<LocationFilter, 'all'> {
  return PUERTO_VIEJO_CENTER_SLUGS.has(slug.toLowerCase()) ? 'center' : 'chiquita';
}

// Casa Geco, Rana and Delfin are the homes with private *fenced* parking — the
// same set the marketing catalog marks with `parking: true` and the booking
// catalog labels "Private fenced parking". The search API only sends a generic
// `parking` amenity whose label is already localized, so the fenced distinction
// is matched here by slug rather than by parsing that label back apart.
const FENCED_PARKING_SLUGS = new Set(['geco', 'rana', 'delfin']);

function hasPool(property: BookingAvailableProperty): boolean {
  return property.amenities.some((amenity) => amenity.code === 'pool');
}

function hasFencedParking(property: BookingAvailableProperty): boolean {
  return FENCED_PARKING_SLUGS.has(property.slug.toLowerCase());
}

type SortOption = 'price_asc' | 'price_desc' | 'size_asc' | 'size_desc';
const SORT_OPTIONS: readonly SortOption[] = ['price_asc', 'price_desc', 'size_asc', 'size_desc'];

function parseSortParam(value: string | null): SortOption | null {
  return (SORT_OPTIONS as readonly string[]).includes(value ?? '') ? (value as SortOption) : null;
}

function sortProperties(properties: BookingAvailableProperty[], sort: SortOption): BookingAvailableProperty[] {
  const sorted = [...properties];
  sorted.sort((a, b) => {
    if (sort === 'size_asc' || sort === 'size_desc') {
      const diff = a.guestCapacity - b.guestCapacity;
      return sort === 'size_asc' ? diff : -diff;
    }
    // Price sorts push a home whose quote is missing a price to the end in both
    // directions, so a priceless result never leads the list.
    const pa = a.price?.totalAmountCents ?? null;
    const pb = b.price?.totalAmountCents ?? null;
    if (pa === null && pb === null) return 0;
    if (pa === null) return 1;
    if (pb === null) return -1;
    return sort === 'price_asc' ? pa - pb : pb - pa;
  });
  return sorted;
}

// Room-by-room photo sets, keyed the same way as PROPERTY_DISPLAY_NAMES —
// reused from the listing pages' galleries so the result card can show more
// than the single search-response thumbnail.
const PROPERTY_GALLERY_IMAGES: Record<string, { en: IImageDescription[]; es: IImageDescription[] }> = {
  Geco: { en: gecoImageDescriptions, es: gecoImageDescriptionsES },
  Rana: { en: ranaImageDescriptions, es: ranaImageDescriptionsES },
  Tucano: { en: tucanoImageDescriptions, es: tucanoImageDescriptionsES },
  Pappagallo: { en: pappagalloImageDescriptions, es: pappagalloImageDescriptionsES },
  VillaMar: { en: VillaMarImageDescriptions, es: VillaMarImageDescriptionsES },
  VillaCoral: { en: VillaCoralImageDescriptions, es: VillaCoralImageDescriptionsES },
  Areka: { en: ArekaImageDescriptions, es: ArekaImageDescriptionsES },
  Plumeria: { en: PlumeriaImageDescriptions, es: PlumeriaImageDescriptionsES },
  Lirio: { en: LirioImageDescriptions, es: LirioImageDescriptionsES },
  Giulia: { en: GiuliaImageDescriptions, es: GiuliaImageDescriptionsES },
  Delfin: { en: delfinImageDescriptions, es: delfinImageDescriptionsES },
};

function getPropertyGalleryImages(property: BookingAvailableProperty, language: BookingLanguage): IImageDescription[] {
  const key = Object.keys(PROPERTY_GALLERY_IMAGES).find((k) => k.toLowerCase() === property.slug.toLowerCase());
  const gallery = key ? PROPERTY_GALLERY_IMAGES[key] : undefined;
  // Photo alt-text/room descriptions only exist in English and Spanish
  // site-wide (the listing pages' own ImagesContainer has the same gap) —
  // every other locale falls back to English, matching that existing
  // convention rather than inventing a different one here.
  const images = gallery ? (language === 'es' ? gallery.es : gallery.en) : undefined;
  return images && images.length > 0 ? images : [{ roomType: property.name, roomDescription: '', imageLink: property.thumbnailUrl }];
}

const warningMessages: Record<string, WarningStringKey> = {
  minimum_stay_not_met: 'warningMinimumStay',
  guest_capacity_exceeded: 'warningGuestCapacity',
  arrival_day_restricted: 'warningArrivalDay',
  lead_time_restricted: 'warningLeadTime',
  gap_rule_restricted: 'warningGapRule',
};

interface PayPalHoldFormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  message: string;
  portalPassword: string;
  termsAccepted: boolean;
  /** The cardholder's address, asked only of guests paying by card with Tilopay. */
  billingStreet: string;
  billingCity: string;
  billingRegion: string;
  billingPostalCode: string;
  /** ISO code; empty until picked, then the guest's own country is suggested. */
  billingCountry: string;
}

const initialPayPalHoldForm: PayPalHoldFormState = {
  firstName: '', lastName: '', email: '', phone: '', country: '', message: '', portalPassword: '', termsAccepted: false,
  billingStreet: '', billingCity: '', billingRegion: '', billingPostalCode: '', billingCountry: '',
};

/** A fresh checkout form, with the phone already holding the page language's country code. */
function initialHoldFormFor(language: BookingLanguage): PayPalHoldFormState {
  return { ...initialPayPalHoldForm, phone: initialPhoneValue(language) };
}

type DepositReceiptState =
  | { status: 'idle' }
  | { status: 'uploading' }
  | { status: 'uploaded' }
  | { status: 'error'; message: string };

interface StoredPayPalCheckout {
  bookingSessionId: string;
  paypalOrderId: string;
  reservationPublicId?: string;
  /**
   * Carried across the PayPal round trip purely so the paypal_approved event
   * on return can be broken down by home — the return URL has no property in it.
   */
  propertyId?: string;
  language: BookingLanguage;
}

const paypalCheckoutStorageKey = 'kalawala_paypal_checkout';

/** What the Tilopay round trip needs on return: Tilopay's return URL carries only its own parameters. */
interface StoredTilopayCheckout {
  bookingSessionId: string;
  orderId: string;
  propertyId?: string;
  language: BookingLanguage;
  /** The guest chose to pay in instalments (BAC Minicuotas). */
  installments?: boolean;
  /** Kept for a retry from the return page, and cleared with the rest once paid. */
  billingAddress?: TilopayBillingAddress;
}
const tilopayCheckoutStorageKey = 'kalawala_tilopay_checkout';
const depositCheckoutStorageKey = 'kalawala_deposit_checkout';
const bookingConfirmationStorageKey = 'kalawala_booking_confirmation';
const bookingConfirmationTrackedPrefix = 'kalawala_booking_confirmation_tracked_';
const portalAutoLoginKey = 'kalawala_portal_autologin';

// Step indicator
const WIZARD_STEPS: { key: WizardStep; labelKey: 'stepSearch' | 'stepResults' | 'stepCheckout' | 'stepConfirmation' }[] = [
  { key: 'search', labelKey: 'stepSearch' },
  { key: 'results', labelKey: 'stepResults' },
  { key: 'checkout', labelKey: 'stepCheckout' },
  { key: 'confirmation', labelKey: 'stepConfirmation' },
];

function stepIndex(step: WizardStep): number {
  if (step === 'deposit') return 2;
  return WIZARD_STEPS.findIndex((s) => s.key === step);
}

/**
 * Every step of the wizard renders its error inline, in normal document flow
 * — nothing hides it, but nothing brings it to the guest's attention either.
 * A guest scrolled down into the results grid, or mid-form lower on the page,
 * never sees an alert that appears above their current scroll position (#333).
 * This scrolls a newly-appeared alert into view and moves focus to it (so
 * screen readers announce it immediately, not just eventually via
 * `role="alert"`), and always carries the same recovery instructions — reload
 * and retry, then contact us — since by the time a guest sees any of these
 * they're already stuck, whatever the underlying cause.
 */
const WizardAlert = ({ message, strings, className, variant = 'danger', language = 'en' }: { message: string | null | undefined; strings: BookingStrings; className?: string; variant?: 'danger' | 'warning'; language?: BookingLanguage }) => {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!message) return;
    // Optional-chained on the method itself, not just the ref: jsdom (and
    // conceivably some real old browser) has no scrollIntoView at all, which
    // throws synchronously rather than silently no-op'ing — that would crash
    // the whole page via the error boundary instead of just skipping the scroll.
    ref.current?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
    ref.current?.focus();
  }, [message]);

  if (!message) return null;

  // The booking limits (too many unpaid holds) can only be resolved by talking
  // to staff, so those messages carry a WhatsApp button, not just the link below.
  const needsStaff = [strings.cardBookingsPaused, strings.depositBookingsPaused, strings.tooManyPendingCardBookings, strings.tooManyPendingDepositBookings].includes(message);

  return (
    <Alert ref={ref} tabIndex={-1} className={className} variant={variant} role="alert">
      <span>{message}</span>
      {needsStaff && (
        <p className="booking-wizard-alert__whatsapp">
          <a className="btn btn-success" href="https://wa.me/50684632276" target="_blank" rel="noopener noreferrer" onClick={() => trackContactWhatsappClicked({ location: 'booking_hold_limit', language })}>{strings.messageUsOnWhatsapp}</a>
        </p>
      )}
      <p className="booking-wizard-alert__help">
        {/* "Try again" would contradict "do not pay again". */}
        {message !== strings.cardNotVerified && message !== strings.cardPaidTooLate && <>{strings.errorRecoveryHelp}{' '}</>}
        <a href="https://wa.me/50684632276" target="_blank" rel="noopener noreferrer">{strings.contactByWhatsapp}</a>
        {' · '}
        <a href="mailto:reservas.kalawala@gmail.com">{strings.contactByEmail}</a>
      </p>
    </Alert>
  );
};

const StepIndicator = ({ currentStep, strings }: { currentStep: WizardStep; strings: BookingStrings }) => {
  const current = stepIndex(currentStep);
  return (
    <nav className="booking-wizard-steps" aria-label="Booking progress">
      <ol>
        {WIZARD_STEPS.map((s, i) => {
          const isDone = i < current;
          const isActive = i === current;
          return (
            <li key={s.key} className={`booking-wizard-step${isActive ? ' booking-wizard-step--active' : ''}${isDone ? ' booking-wizard-step--done' : ''}`} aria-current={isActive ? 'step' : undefined}>
              <span className="booking-wizard-step__dot">{isDone ? <FontAwesomeIcon icon={faCheck} /> : i + 1}</span>
              <span className="booking-wizard-step__label">{strings[s.labelKey]}</span>
            </li>
          );
        })}
      </ol>
      {/* Below the tablet breakpoint the four labels above collapse to
          screen-reader-only text (see .booking-wizard-step__label's mobile
          rule) — this is the sighted replacement, naming just the active step
          so a guest who left mid-flow and came back isn't reading a bare dot.
          aria-hidden since the list above already announces the same name to
          assistive tech. */}
      <p className="booking-wizard-steps__current" aria-hidden="true">{strings[WIZARD_STEPS[current].labelKey]}</p>
    </nav>
  );
};

const BookingPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const locale = useLocale();
    // PHASE 4: the lowercase-/bookes hand-typed-URL special case this used to
  // need is gone. Locale used to live as an "ES" suffix stuck onto the page
  // slug, so a hand-typed lowercase "es" would slip past the case-sensitive
  // suffix check; now locale is its own already-lowercase path segment
  // (/es/book), so there's no case mismatch left to guard against.
  const language: BookingLanguage = bookingLanguage(locale);
  const strings = bookingStrings[language];
  const [searchParams, setSearchParams] = useSearchParams();
  const isPayPalReturnRoute = isBookingReturnPath(location.pathname);
  const isConfirmationRoute = isBookingConfirmedPath(location.pathname);
  const paypalReturnAttemptedRef = React.useRef(false);
  const confirmationTrackedRef = React.useRef<string | null>(null);
  // booking_form_started is a once-per-form-opening event; reset whenever a
  // checkout form opens so a guest who backs out and picks another home counts
  // as starting that second form too.
  const formStartTrackedRef = React.useRef(false);
  const paymentStartTrackedRef = React.useRef<string | null>(null);
  const today = React.useMemo(() => getCostaRicaToday(), []);
  // A guest who left to pay by SINPE and comes back (tab reload, back button, or
  // reopening the site) would otherwise land on a blank search — the deposit
  // step is in-memory only. Rehydrate it from localStorage so the timer, bank
  // details and receipt upload are all still there (#308). Never on the PayPal
  // return/confirmation routes, which own the wizard. Read once via a ref so the
  // decision is stable across renders.
  const resumedDepositRef = React.useRef<DepositHoldResponse | null>();
  if (resumedDepositRef.current === undefined) {
    resumedDepositRef.current = (isPayPalReturnRoute || isConfirmationRoute) ? null : readDepositCheckoutState();
  }
  const resumedDeposit = resumedDepositRef.current;

  // A guest who opens a payment-pending/deposit-instructions email link cold
  // (different device, cleared storage) carries no local resume state at all —
  // rebuild it from the API instead, keyed off a bookingSessionId (and, for a
  // manual-deposit hold, a depositAccessToken) URL param (#325). Read once via
  // a ref, same as resumedDepositRef above, and skip it entirely when
  // localStorage already resolved the deposit case.
  const resumeFromUrlRef = React.useRef<{ bookingSessionId: string; depositAccessToken?: string } | null>();
  if (resumeFromUrlRef.current === undefined) {
    const paramBookingSessionId = searchParams.get('bookingSessionId');
    resumeFromUrlRef.current = (!resumedDeposit && !isPayPalReturnRoute && !isConfirmationRoute && paramBookingSessionId)
      ? { bookingSessionId: paramBookingSessionId, depositAccessToken: searchParams.get('depositAccessToken') ?? readStashedDepositToken(paramBookingSessionId) }
      : null;
  }
  const [isResumingHold, setIsResumingHold] = React.useState(() => resumeFromUrlRef.current !== null);

  // `?when=next-weekend` and friends (see utils/dateShortcuts.ts): links that
  // cannot know a guest's dates, mainly ads, name a stay instead. Explicit
  // dates in the link win. Fixed shortcuts become the initial dates here;
  // "first available" ones are resolved from the calendars after mount.
  const linkShortcutRef = React.useRef<{ parsed: ParsedShortcut; fixed: ResolvedStay | null } | null>();
  if (linkShortcutRef.current === undefined) {
    const parsed = searchParams.get('arrivalDate') ? null : parseShortcut(searchParams.get('when'));
    linkShortcutRef.current = parsed
      ? { parsed, fixed: isAvailabilityShortcut(parsed.shortcut) ? null : resolveFixedShortcut(parsed, today, searchParams.get('nights')) }
      : null;
  }
  const linkStay = linkShortcutRef.current?.fixed ?? null;
  const [arrivalDate, setArrivalDate] = React.useState(() => linkStay?.arrivalDate ?? getInitialArrivalDate(searchParams.get('arrivalDate'), today));
  const [departureDate, setDepartureDate] = React.useState(() => linkStay?.departureDate ?? getInitialDepartureDate(searchParams.get('departureDate'), searchParams.get('arrivalDate'), today));
  const [guests, setGuests] = React.useState(() => getInitialGuestCount(searchParams.get('guests')));
  // Set when the guest arrived from a listing page. It only promotes that home
  // to the top of the results — the search itself stays portfolio-wide.
  const [featuredSlug] = React.useState(() => sanitiseSlug(searchParams.get('property')));
  // Book on a listing page's stay offer (book=1): the guest already chose this
  // home and these dates, so once the search returns a fresh quote the page
  // goes straight to checkout for it, without stopping on the results.
  const [bookIntent, setBookIntent] = React.useState(() => searchParams.get('book') === '1' && sanitiseSlug(searchParams.get('property')) !== null);
  // The listing link brought the guest here for a home that has since been
  // taken off the market (deleted in Smoobu): say so up front.
  const propertyCatalog = usePropertyCatalog();
  const featuredNotBookable = featuredSlug !== null && !propertyCatalog.isBookable(featuredSlug);
  const [result, setResult] = React.useState<BookingSearchResponse | null>(() => resumedDeposit ? searchResultFromHold(resumedDeposit) : null);
  const [error, setError] = React.useState<string | null>(null);
  const [depositHandoff, setDepositHandoff] = React.useState<DepositHandoffResponse | null>(null);
  const [depositError, setDepositError] = React.useState<string | null>(null);
  const [depositLoadingPropertyId, setDepositLoadingPropertyId] = React.useState<string | null>(null);
  const [depositProperty, setDepositProperty] = React.useState<BookingAvailableProperty | null>(() => resumedDeposit ? depositPropertyFromHold(resumedDeposit) : null);
  const [depositHoldResponse, setDepositHoldResponse] = React.useState<DepositHoldResponse | null>(resumedDeposit ?? null);
  const [receiptState, setReceiptState] = React.useState<DepositReceiptState>({ status: 'idle' });
  const [checkoutProperty, setCheckoutProperty] = React.useState<BookingAvailableProperty | null>(null);
  const [holdForm, setHoldForm] = React.useState<PayPalHoldFormState>(() => initialHoldFormFor(language));
  const [holdFieldErrors, setHoldFieldErrors] = React.useState<Record<string, string>>({});
  // Bumped whenever a submit leaves field errors behind (from the browser's own
  // checks or the API's), so the effect below can bring the first one into view:
  // the Reserve button sits far below the top fields, so an error the guest
  // cannot see reads as a button that does nothing.
  const [fieldErrorFocusRequest, setFieldErrorFocusRequest] = React.useState(0);
  React.useEffect(() => {
    if (fieldErrorFocusRequest === 0) return;
    const frame = window.requestAnimationFrame(() => {
      const firstInvalid = document.querySelector<HTMLElement>('.booking-checkout-panel .is-invalid');
      if (!firstInvalid) return;
      firstInvalid.scrollIntoView?.({ block: 'center', behavior: 'smooth' });
      firstInvalid.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [fieldErrorFocusRequest]);
  const [holdError, setHoldError] = React.useState<string | null>(null);
  const [holdResponse, setHoldResponse] = React.useState<PayPalHoldResponse | null>(null);
  const [isCreatingHold, setIsCreatingHold] = React.useState(false);
  const [paypalOrderError, setPayPalOrderError] = React.useState<string | null>(null);
  const [isCreatingPayPalOrder, setIsCreatingPayPalOrder] = React.useState(false);
  const [paypalCaptureResult, setPayPalCaptureResult] = React.useState<PayPalCaptureResponse | null>(null);
  // Card providers the server offers now. Tilopay appears only once it is
  // switched on server-side; until the answer arrives (or if it fails) the
  // checkout is PayPal-only, exactly as before.
  const [cardProviders, setCardProviders] = React.useState<CardPaymentProvider[]>(['paypal']);
  const [installmentsOffered, setInstallmentsOffered] = React.useState(false);
  // How the guest chose to pay, in checkout. Null until they pick (the hold is
  // made with it, so it is never silently defaulted except for Spanish, where
  // bank transfer / SINPE is the local norm).
  const [checkoutMethod, setCheckoutMethod] = React.useState<CheckoutMethod | null>(null);
  const [isReleasingHold, setIsReleasingHold] = React.useState(false);
  // The hold ran out: by the clock, by its status when reopened, or because the
  // server said so. The payment buttons can't work any more, so checkout offers
  // to book the same dates again instead.
  const [serverExpiredSessionId, setServerExpiredSessionId] = React.useState<string | null>(null);
  const holdTimeUp = useTimeUp(holdResponse?.booking.hold.expiresAt);
  const heldSessionId = holdResponse?.booking.bookingSessionId;
  const heldStatus: string | undefined = holdResponse?.booking.status;
  const isHoldExpired = Boolean(holdResponse) && heldStatus !== 'booking_confirmed'
    && (holdTimeUp || serverExpiredSessionId === heldSessionId || (heldStatus !== 'hold_active' && heldStatus !== 'paypal_order_created'));
  const [expiredHoldPayment, setExpiredHoldPayment] = React.useState<ExpiredHoldPayment>('checking');
  // Set on the return page when a Tilopay payment can be tried again.
  const [tilopayRetrySessionId, setTilopayRetrySessionId] = React.useState<string | null>(null);
  // Tilopay comes back to the same return page as PayPal, with its own
  // parameters and without PayPal's `token`.
  const isTilopayReturn = isPayPalReturnRoute && !searchParams.get('token') && (Boolean(searchParams.get('order')) || Boolean(readTilopayCheckoutState()));
  const [paypalCaptureError, setPayPalCaptureError] = React.useState<string | null>(null);
  const [isCapturingPayPal, setIsCapturingPayPal] = React.useState(isPayPalReturnRoute);
  const [bookingConfirmation, setBookingConfirmation] = React.useState<PayPalCaptureResponse | null>(() => isConfirmationRoute ? readBookingConfirmationState() : null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  // Phase 3a collapsed the two navigation components into one. `language` is
  // passed explicitly rather than left to useLocale(): on this page it can be
  // Spanish while the URL is not (see the lowercase /bookes fallback above).
  const [searchCaptchaRequired, setSearchCaptchaRequired] = React.useState(false);
  const [holdCaptchaRequired, setHoldCaptchaRequired] = React.useState(false);
  const { executeRecaptcha } = useGoogleReCaptcha();
  // Cancellation policy is a filter-bar control like the rest below, not a
  // search-time input — it only changes the displayed price/what rides along
  // to the hold, so it is seeded from and written back to the URL the same way.
  const [nonRefundable, setNonRefundable] = React.useState(() => searchParams.get('rate') === 'nonrefundable');
  // Filters the results down to the pet-friendly homes and rides along to the
  // hold so the booking itself records the pet. Seeded from the URL like the
  // other filters so a shared link restores it, but kept as its own toggle
  // because it also declares the pet on the booking.
  const [withPet, setWithPet] = React.useState(() => searchParams.get('pets') === '1');
  // Results-refinement filters and sort. Unlike dates/guests they never re-run
  // the search — they narrow and reorder the quote already on screen — but they
  // live in the URL so a filtered, sorted view is a shareable link.
  const [poolOnly, setPoolOnly] = React.useState(() => searchParams.get('pool') === '1');
  const [fencedParkingOnly, setFencedParkingOnly] = React.useState(() => searchParams.get('parking') === '1');
  const [locationFilter, setLocationFilter] = React.useState<LocationFilter>(() => {
    const value = searchParams.get('location');
    return value === 'center' || value === 'chiquita' ? value : 'all';
  });
  const [sortOption, setSortOption] = React.useState<SortOption | null>(() => parseSortParam(searchParams.get('sort')));
  const minDepartureDate = addDays(arrivalDate || today, 1);
  // Distinguishes "just landed here from the widget/a shared link and the very
  // first search is still in flight" from a guest manually resubmitting this
  // same step — only the former should hide the full search form behind a
  // loading state (#312: guests were seeing the "pick your dates" form flash
  // for a moment, with dates already filled in, right before results appeared).
  const [isAutoSearching, setIsAutoSearching] = React.useState(false);
  const resultsAnchorRef = React.useRef<HTMLDivElement>(null);

  // Derive wizard step
  const wizardStep: WizardStep = React.useMemo(() => {
    if (isConfirmationRoute || bookingConfirmation) return 'confirmation';
    if (isPayPalReturnRoute) return 'confirmation';
    // Staff confirms a manual-deposit hold from a signed link in their own
    // email, entirely outside this tab (see the poll below). Without this
    // check the guest — whether waiting on this tab or reopening a resume
    // link afterwards — stayed on the deposit step, which reads any
    // non-'hold_active' status other than 'cancelled' as expired (#331).
    if (depositHoldResponse?.booking.status === 'booking_confirmed') return 'confirmation';
    if (depositProperty) return 'deposit';
    if (checkoutProperty) return 'checkout';
    if (result) return 'results';
    return 'search';
  }, [isConfirmationRoute, bookingConfirmation, isPayPalReturnRoute, depositHoldResponse, depositProperty, checkoutProperty, result]);

  React.useEffect(() => {
    // Landing on results: scroll past the (re-openable) search bar and
    // straight to the homes, rather than to the top of the page — the guest
    // already gave us dates/guests once, they shouldn't have to scroll past
    // that form again to see what came back.
    //
    // Deliberately window.scrollTo, not resultsAnchorRef.scrollIntoView: the
    // anchor sits inside .booking-wizard-viewport, the sliding carousel that
    // holds all four wizard steps side by side (overflow: hidden, positioned
    // via transform, not scroll). scrollIntoView doesn't know that — it also
    // scrolled that ancestor's hidden horizontal scrollbar to bring the
    // anchor into view, which permanently shifted the whole carousel off
    // screen (#313). Computing the offset by hand only ever touches the
    // window's own vertical scroll position.
    if (wizardStep === 'results' && resultsAnchorRef.current) {
      const top = window.scrollY + resultsAnchorRef.current.getBoundingClientRect().top - RESULTS_SCROLL_OFFSET;
      window.scrollTo({ top, behavior: 'smooth' });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [wizardStep]);

  // Fetches the resume state kicked off by resumeFromUrlRef above, then drops
  // the guest straight into the checkout/deposit step for their hold instead
  // of the blank search form (#325). Runs once — resumeFromUrlRef is set
  // during the first render and never changes after.
  React.useEffect(() => {
    const resumeParams = resumeFromUrlRef.current;
    if (!resumeParams) return;
    let cancelled = false;

    (async () => {
      try {
        const state = await fetchHoldState(resumeParams.bookingSessionId, resumeParams.depositAccessToken);
        if (cancelled) return;
        setResult(searchResultFromHold(state));
        if (state.booking.payment.method === 'manual_deposit') {
          const deposit = state as DepositHoldResponse;
          persistDepositCheckoutState(deposit);
          setDepositProperty(depositPropertyFromHold(deposit));
          setDepositHoldResponse(deposit);
        } else {
          setCheckoutProperty(depositPropertyFromHold(state));
          setHoldResponse(state);
        }
      } catch {
        // Expired hold, invalid/expired token, or the booking already
        // completed — fall through to a normal blank search, same as opening
        // the booking page with no params at all.
      } finally {
        if (!cancelled) {
          setIsResumingHold(false);
          navigate(pathForKey('book', language), { replace: true });
        }
      }
    })();

    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Once the deposit hold expires it is released server-side, so drop the
  // persisted copy — a later reload should not resume a dead hold (#308).
  React.useEffect(() => {
    const expiresAt = depositHoldResponse?.booking.hold.expiresAt;
    if (!expiresAt) return;
    const ms = Date.parse(expiresAt) - Date.now();
    if (!Number.isFinite(ms)) return;
    if (ms <= 0) { clearDepositCheckoutState(); return; }
    const id = window.setTimeout(() => clearDepositCheckoutState(), ms);
    return () => window.clearTimeout(id);
  }, [depositHoldResponse]);

  // Staff can confirm or reject a manual-deposit hold at any time via the
  // signed link in their email — entirely outside this tab. Without a poll,
  // an already-open tab has no way to learn that happened and just keeps
  // showing the upload/awaiting-review panel for a booking that is already
  // cancelled server-side. Stops once the hold leaves 'hold_active' (rejected,
  // expired, or converted to a confirmed booking).
  React.useEffect(() => {
    if (!depositHoldResponse || depositHoldResponse.booking.status !== 'hold_active') return;
    let cancelled = false;
    const poll = async () => {
      try {
        const state = await fetchHoldState(depositHoldResponse.booking.bookingSessionId, depositHoldResponse.depositAccessToken);
        if (!cancelled && state.booking.status !== depositHoldResponse.booking.status) {
          setDepositHoldResponse(state as DepositHoldResponse);
        }
      } catch {
        // Transient network/API hiccup — the next tick retries.
      }
    };
    const id = window.setInterval(poll, DEPOSIT_HOLD_POLL_INTERVAL_MS);
    return () => { cancelled = true; window.clearInterval(id); };
  }, [depositHoldResponse]);

  const updateBookingQuery = React.useCallback((updates: Record<string, string | number>) => {
    const nextParams = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => { nextParams.set(key, String(value)); });
    setSearchParams(nextParams, { replace: true });
  }, [searchParams, setSearchParams]);

  // A filter at its default (off / "all" / no sort) drops out of the URL rather
  // than lingering as `pool=0`, so a shared link only ever carries the filters
  // the guest actually set. replace:true keeps every filter tap out of the back
  // button's history, same as the date/guest writes above.
  const setFilterParam = React.useCallback((key: string, value: string | null) => {
    const nextParams = new URLSearchParams(searchParams.toString());
    if (value === null || value === '') { nextParams.delete(key); } else { nextParams.set(key, value); }
    setSearchParams(nextParams, { replace: true });
  }, [searchParams, setSearchParams]);

  const handleNonRefundableChange = (value: boolean) => { setNonRefundable(value); setFilterParam('rate', value ? 'nonrefundable' : null); };
  const handleWithPetChange = (value: boolean) => { setWithPet(value); setFilterParam('pets', value ? '1' : null); };
  const handlePoolChange = (value: boolean) => { setPoolOnly(value); setFilterParam('pool', value ? '1' : null); };
  const handleFencedParkingChange = (value: boolean) => { setFencedParkingOnly(value); setFilterParam('parking', value ? '1' : null); };
  const handleLocationChange = (value: LocationFilter) => { setLocationFilter(value); setFilterParam('location', value === 'all' ? null : value); };
  const handleSortChange = (value: SortOption | null) => { setSortOption(value); setFilterParam('sort', value); };
  // A nearby stay offered under an empty result: take its dates and search
  // again. The search runs from an effect so it reads the new dates, not the
  // ones doSearch closed over when the button was rendered.
  const [pendingSearchSource, setPendingSearchSource] = React.useState<string | null>(null);
  const handleSelectNearbyStay = (stay: NearbyStay) => {
    trackNearbyDateSelected({ arrival_date: stay.arrivalDate, departure_date: stay.departureDate, offset_days: stay.offsetDays, free_homes: stay.freeSlugs.length, language });
    setArrivalDate(stay.arrivalDate); setDepartureDate(stay.departureDate); setSearchCaptchaRequired(false);
    updateBookingQuery({ arrivalDate: stay.arrivalDate, departureDate: stay.departureDate });
    setPendingSearchSource('nearby_dates');
  };

  const handleClearFilters = () => {
    setNonRefundable(false); setWithPet(false); setPoolOnly(false); setFencedParkingOnly(false); setLocationFilter('all'); setSortOption(null);
    const nextParams = new URLSearchParams(searchParams.toString());
    ['rate', 'pets', 'pool', 'parking', 'location', 'sort'].forEach((key) => nextParams.delete(key));
    setSearchParams(nextParams, { replace: true });
  };

  // Asked once, when a guest first opens the card checkout, not on every page view.
  const cardProvidersRequestedRef = React.useRef(false);
  const loadCardProviders = React.useCallback(() => {
    if (cardProvidersRequestedRef.current) return;
    cardProvidersRequestedRef.current = true;
    getPaymentMethods()
      .then((response) => {
        const providers = cardProvidersFrom(response);
        // PayPal stays on the page whatever the answer: the server answers its
        // own refusal if it is ever switched off.
        setCardProviders(providers.includes('paypal') ? providers : ['paypal', ...providers]);
        setInstallmentsOffered(installmentsOfferedFrom(response));
      })
      .catch(() => { cardProvidersRequestedRef.current = false; /* keep PayPal only; ask again next time */ });
  }, []);

  // Once there are homes to book, ask which card providers are on, so the
  // results already say "card or PayPal" when Tilopay is.
  React.useEffect(() => { if (result) loadCardProviders(); }, [result, loadCardProviders]);

  // PayPal return capture. Tilopay sends the guest back to the same page with
  // its own parameters (`order`, `code`, no `token`), handled by its own branch.
  React.useEffect(() => {
    if (!isPayPalReturnRoute || paypalReturnAttemptedRef.current) return;
    paypalReturnAttemptedRef.current = true;
    const storedTilopay = readTilopayCheckoutState();
    if (isTilopayReturn) {
      const bookingSessionId = storedTilopay?.bookingSessionId ?? '';
      const confirmLanguage = storedTilopay?.language ?? language;
      if (!bookingSessionId) { setIsCapturingPayPal(false); setPayPalCaptureError(strings.cardReturnMissing); return; }
      setIsCapturingPayPal(true); setPayPalCaptureError(null); setTilopayRetrySessionId(null);
      confirmTilopayPayment({ bookingSessionId, returnQuery: location.search, language: confirmLanguage })
        .then((response) => {
          const confirmation = confirmationFromTilopay(response, storedTilopay?.installments === true);
          setPayPalCaptureResult(confirmation); setBookingConfirmation(confirmation); persistBookingConfirmationState(confirmation); clearTilopayCheckoutState(bookingSessionId);
          navigate(confirmedBookingPath(language), { replace: true });
        })
        .catch((confirmError) => {
          // Checkout reports this one, once it has asked what became of the money.
          if (isHoldExpiredError(confirmError)) { openExpiredHold(bookingSessionId, language); return; }
          trackPaymentFailed({ payment_type: storedTilopay?.installments ? 'tilopay_installments' : 'tilopay', property_id: storedTilopay?.propertyId ?? '', stage: 'return', reason: errorReason(confirmError), language: confirmLanguage });
          setPayPalCaptureError(getTilopayConfirmErrorMessage(confirmError, strings));
          if (isRetryableTilopayError(confirmError)) {
            setTilopayRetrySessionId(bookingSessionId);
            // So the guest can correct the address before paying again: a typo can be why the bank declined.
            const address = storedTilopay?.billingAddress;
            if (address) setHoldForm((current) => ({ ...current, billingStreet: address.address, billingCity: address.city, billingRegion: address.state, billingPostalCode: address.postalCode ?? '', billingCountry: address.country }));
          }
        })
        .finally(() => { setIsCapturingPayPal(false); });
      return;
    }
    const paypalOrderId = searchParams.get('token')?.trim() ?? '';
    const payerId = searchParams.get('PayerID')?.trim() ?? searchParams.get('payerId')?.trim() ?? '';
    const storedCheckout = readPayPalCheckoutState();
    const bookingSessionId = searchParams.get('bookingSessionId')?.trim() || storedCheckout?.bookingSessionId || '';
    const captureLanguage = storedCheckout?.language ?? language;
    if (!paypalOrderId || !payerId || !bookingSessionId) { setIsCapturingPayPal(false); setPayPalCaptureError(strings.paypalReturnMissing); return; }
    // The guest approved at PayPal and came back. Capture can still fail after
    // this, so it is a distinct step from payment_completed — the gap between
    // the two is exactly the set of bookings lost to capture errors.
    trackPaypalApproved({ paypal_order_id: paypalOrderId, property_id: storedCheckout?.propertyId ?? '', language: captureLanguage });
    setIsCapturingPayPal(true); setPayPalCaptureError(null);
    capturePayPalOrder({ bookingSessionId, paypalOrderId, payerId, language: captureLanguage })
      .then((response) => { setPayPalCaptureResult(response); setBookingConfirmation(response); persistBookingConfirmationState(response); clearPayPalCheckoutState(bookingSessionId); navigate(confirmedBookingPath(language), { replace: true }); })
      .catch((captureError) => { trackPaymentFailed({ payment_type: 'paypal', property_id: storedCheckout?.propertyId ?? '', stage: 'return', reason: errorReason(captureError), language: captureLanguage }); setPayPalCaptureError(getPayPalCaptureErrorMessage(captureError, strings)); })
      .finally(() => { setIsCapturingPayPal(false); });
  }, [isPayPalReturnRoute, isTilopayReturn, language, location.search, navigate, searchParams, strings]);

  /** How a card or PayPal hold is being paid. The server only knows "tilopay"; that it is in instalments is known here. */
  const cardHoldPaymentType = (hold: PayPalHoldResponse): PaymentType => {
    if (hold.booking.payment.method !== 'tilopay') return 'paypal';
    const stored = readTilopayCheckoutState();
    const installments = checkoutMethod === 'tilopay_installments' || (stored?.bookingSessionId === hold.booking.bookingSessionId && stored.installments === true);
    return installments ? 'tilopay_installments' : 'tilopay';
  };
  const expiredTrackedRef = React.useRef<string | null>(null);

  // A card hold ran out: ask whether the money arrived all the same, before
  // telling the guest they weren't charged.
  React.useEffect(() => {
    if (!isHoldExpired || !holdResponse || !heldSessionId) return;
    const trackExpired = (reason: string) => {
      if (expiredTrackedRef.current === heldSessionId) return;
      expiredTrackedRef.current = heldSessionId;
      trackPaymentFailed({ payment_type: cardHoldPaymentType(holdResponse), property_id: holdResponse.booking.property?.propertyId ?? '', stage: 'hold_expired', reason, language });
    };
    if (holdResponse.booking.payment.method !== 'tilopay') { trackExpired('hold_expired'); setExpiredHoldPayment('unknown'); return; }
    let cancelled = false;
    setExpiredHoldPayment('checking');
    confirmTilopayPayment({ bookingSessionId: heldSessionId, returnQuery: '', language })
      .then((response) => {
        if (cancelled) return;
        const confirmation = confirmationFromTilopay(response, readTilopayCheckoutState()?.installments === true);
        setBookingConfirmation(confirmation); persistBookingConfirmationState(confirmation); clearTilopayCheckoutState(heldSessionId);
        navigate(confirmedBookingPath(language), { replace: true });
      })
      .catch((checkError) => { if (cancelled) return; trackExpired(errorReason(checkError)); setExpiredHoldPayment(expiredHoldPaymentFrom(checkError)); });
    return () => { cancelled = true; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHoldExpired, heldSessionId]);

  // Confirmation analytics
  React.useEffect(() => {
    if (!isConfirmationRoute) return;
    const confirmation = readBookingConfirmationState();
    setBookingConfirmation(confirmation);
    if (!confirmation) return;
    const reservationId = confirmation.booking.reservationPublicId;
    if (confirmationTrackedRef.current === reservationId || wasBookingConfirmationTracked(reservationId)) return;
    maybeTrackBookingConfirmation(confirmation);
    // Separate from maybeTrackBookingConfirmation, which bails out when the
    // capture response is missing property or price metadata. The funnel's last
    // step must not disappear just because the revenue fields did.
    trackPaymentCompleted({
      payment_type: confirmationPaymentType(confirmation),
      reservation_id: reservationId,
      property_id: confirmation.booking.property?.propertyId ?? '',
      value_cents: confirmation.booking.price?.totalAmountCents ?? null,
      currency: confirmation.booking.price?.currency ?? null,
      outcome: 'confirmed',
      language: confirmation.booking.language,
    });
    markBookingConfirmationTracked(reservationId);
    confirmationTrackedRef.current = reservationId;
  }, [isConfirmationRoute]);

  const handleArrivalChange = (value: string) => {
    setArrivalDate(value); setSearchCaptchaRequired(false);
    const updates: Record<string, string> = { arrivalDate: value };
    if (value && departureDate <= value) { const nd = addDays(value, 1); setDepartureDate(nd); updates.departureDate = nd; }
    updateBookingQuery(updates);
  };
  const doSearch = React.useCallback(async (captchaToken?: string, sourceOverride?: string, overrides?: { guests?: number; automatic?: boolean }) => {
    const effectiveGuests = overrides?.guests ?? guests;
    setError(null); setDepositError(null); setCheckoutProperty(null); setHoldError(null); setHoldResponse(null); setHoldFieldErrors({}); setPayPalOrderError(null); setSearchCaptchaRequired(false); setIsSubmitting(true);
    const source = sourceOverride ?? 'booking_page';
    try {
      trackBookingSearch({ arrival_date: arrivalDate, departure_date: departureDate, guests: effectiveGuests, language, source, ...(overrides?.automatic ? { automatic: true } : {}) });
      const response = await searchAvailability({ arrivalDate, departureDate, guests: effectiveGuests, language, source, ...(captchaToken ? { captchaToken } : {}) });
      setResult(response);
      const minPriceCents = response.properties.length > 0 ? Math.min(...response.properties.map((p) => p.price?.totalAmountCents).filter((v): v is number => v != null)) : null;
      const firstCurrency = response.properties.find((p) => p.price?.currency)?.price?.currency ?? null;
      trackAvailabilityResults({ available_count: response.properties.length, min_price_cents: minPriceCents === Infinity ? null : minPriceCents, currency: firstCurrency, arrival_date: arrivalDate, departure_date: departureDate, guests: effectiveGuests, language });
    } catch (searchError) {
      if (searchError instanceof BookingApiError && searchError.status === 403 && searchError.code === 'captcha_required' && !captchaToken && executeRecaptcha) {
        setSearchCaptchaRequired(true);
        executeRecaptcha('search').then((token) => { setSearchCaptchaRequired(false); void doSearch(token, source, overrides); }).catch(() => setError(strings.captchaError));
      } else { setResult(null); setError(getSearchErrorMessage(searchError, strings)); }
    } finally { setIsSubmitting(false); }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [arrivalDate, departureDate, guests, language, strings, executeRecaptcha]);

  React.useEffect(() => {
    if (!pendingSearchSource) return;
    setPendingSearchSource(null);
    doSearch(undefined, pendingSearchSource, { automatic: pendingSearchSource.startsWith('link_') }).finally(() => setIsAutoSearching(false));
  }, [pendingSearchSource, doSearch]);

  // Changing the guest count updates state/URL instantly, but that alone never
  // re-ran the search — guests would tap +/- on the results step and see no
  // change at all (#312). A result already on screen means we are past the
  // initial search, so re-run it with the new count; debounced so a burst of
  // +/- taps or digit keystrokes collapses into one request.
  const guestSearchTimeoutRef = React.useRef<number | null>(null);
  const scheduleGuestSearch = React.useCallback((n: number) => {
    if (!result) return;
    if (guestSearchTimeoutRef.current) window.clearTimeout(guestSearchTimeoutRef.current);
    guestSearchTimeoutRef.current = window.setTimeout(() => { doSearch(undefined, undefined, { guests: n }); }, 500);
  }, [result, doSearch]);
  React.useEffect(() => () => { if (guestSearchTimeoutRef.current) window.clearTimeout(guestSearchTimeoutRef.current); }, []);

  const handleGuestInputChange = (value: number) => { const n = Number.isFinite(value) ? value : 0; setGuests(n); setSearchCaptchaRequired(false); updateBookingQuery({ guests: n }); scheduleGuestSearch(n); };
  const handleGuestStepChange = (value: number) => { const n = Math.max(1, value); setGuests(n); setSearchCaptchaRequired(false); updateBookingQuery({ guests: n }); scheduleGuestSearch(n); };

  // Auto-search when arriving from BookingSearchWidget with autoSearch=true, or
  // when a guest opens a shared link that already carries both dates.
  const autoSearchFiredRef = React.useRef(false);
  React.useEffect(() => {
    if (autoSearchFiredRef.current) return;
    // A resumed deposit already owns the wizard; a stale autoSearch in the URL
    // (e.g. from the back button) must not overwrite it with a fresh search.
    if (resumedDeposit) return;
    const cameFromWidget = searchParams.get('autoSearch') === 'true';
    const hasSharedDates = Boolean(searchParams.get('arrivalDate') && searchParams.get('departureDate'));
    const shortcut = linkShortcutRef.current?.parsed ?? null;
    if (shortcut && isAvailabilityShortcut(shortcut.shortcut)) {
      if (isPayPalReturnRoute || isConfirmationRoute) return;
      autoSearchFiredRef.current = true;
      setIsAutoSearching(true);
      resolveAvailabilityShortcut({
        shortcut: shortcut.shortcut, guests, language, today,
        nightsParam: searchParams.get('nights'), monthParam: searchParams.get('month'),
        isBookable: propertyCatalog.isBookable,
      }).then((stay) => {
        const nextParams = new URLSearchParams(searchParams.toString());
        ['when', 'nights', 'month', 'autoSearch', 'src'].forEach((key) => nextParams.delete(key));
        if (!stay) { setSearchParams(nextParams, { replace: true }); setIsAutoSearching(false); return; }
        nextParams.set('arrivalDate', stay.arrivalDate); nextParams.set('departureDate', stay.departureDate);
        setSearchParams(nextParams, { replace: true });
        setArrivalDate(stay.arrivalDate); setDepartureDate(stay.departureDate);
        setPendingSearchSource(`link_${shortcut.shortcut}`);
      }).catch(() => setIsAutoSearching(false));
      return;
    }
    if (!cameFromWidget && !hasSharedDates && !linkStay) return;
    if (!arrivalDate || !departureDate) return;
    if (isPayPalReturnRoute || isConfirmationRoute) return;
    autoSearchFiredRef.current = true;
    // Remove autoSearch param so refreshing doesn't re-trigger. `src` goes too:
    // it describes how this one search was launched, and leaving it in the URL
    // would misattribute every later search on this page to the widget.
    const widgetSource = sanitiseSearchSource(searchParams.get('src')) ?? (shortcut ? `link_${shortcut.shortcut}` : undefined);
    const nextParams = new URLSearchParams(searchParams.toString());
    nextParams.delete('autoSearch');
    nextParams.delete('src');
    // One-shot: a refresh or Back after checkout must not reopen it.
    nextParams.delete('book');
    // A shortcut becomes the dates it stood for, so a copied link keeps them.
    if (linkStay) {
      ['when', 'nights', 'month'].forEach((key) => nextParams.delete(key));
      nextParams.set('arrivalDate', linkStay.arrivalDate); nextParams.set('departureDate', linkStay.departureDate);
    }
    setSearchParams(nextParams, { replace: true });
    // Only the widget hop (dates picked a moment ago on another page, then
    // redirected here) gets the loading swap-out — that's the flash guests
    // were seeing. A shared link lands here fresh; showing its dates in the
    // form while the first search runs is a normal, expected loading state.
    if (cameFromWidget) setIsAutoSearching(true);
    // The widget hop is a search the guest asked for on another page; a link
    // that carries dates searches on its own, before the guest does anything.
    doSearch(undefined, widgetSource, { automatic: !cameFromWidget }).finally(() => setIsAutoSearching(false));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validation = validateSearch(arrivalDate, departureDate, guests, today, strings);
    setFieldErrors(validation);
    if (Object.keys(validation).length > 0) { setResult(null); return; }
    doSearch();
  };

  // A home's single "Book" button: opens checkout, where the guest gives their
  // details and then picks how to pay. No hold exists until they submit.
  const handleBook = (property: BookingAvailableProperty) => {
    // A stale or missing quote is reported on the results step the guest is
    // looking at; the checkout panel isn't mounted yet (#333).
    if (!result?.quoteId || !result.bookingSessionId) { setDepositError(strings.checkoutUnavailable); return; }
    setDepositError(null); setDepositProperty(null); setDepositHoldResponse(null); setReceiptState({ status: 'idle' });
    setCheckoutProperty(property); setHoldForm(initialHoldFormFor(language)); setHoldFieldErrors({}); setHoldError(null); setHoldResponse(null); setPayPalOrderError(null);
    const preselected = defaultCheckoutMethod(property, language);
    setCheckoutMethod(preselected); loadCardProviders();
    trackBookClicked({ quote_id: result.quoteId, property_id: property.propertyId, property_slug: property.slug, property_name: property.name, value_cents: property.price?.totalAmountCents ?? null, currency: property.price?.currency ?? null, language });
    formStartTrackedRef.current = false;
    trackBookingFormViewed({ quote_id: result.quoteId, property_id: property.propertyId, property_slug: property.slug, property_name: property.name, payment_type: preselected ?? 'unselected', value_cents: property.price?.totalAmountCents ?? null, currency: property.price?.currency ?? null, language });
  };

  // Layout effect so the results step is never painted on the way to checkout.
  // If the home is no longer free (or not bookable, or not pet-friendly with
  // pets on), the guest stays on the results, which say so and show the rest.
  React.useLayoutEffect(() => {
    if (!bookIntent || !result || !featuredSlug) return;
    setBookIntent(false);
    const home = result.properties.find((p) => p.slug.toLowerCase() === featuredSlug.toLowerCase());
    if (!home || !propertyCatalog.isBookable(home.slug) || (withPet && !isPetFriendly(home))) return;
    handleBook(home);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookIntent, result]);

  /**
   * Runs a hold-create call with the two recoveries a guest can't do on their
   * own. On 2026-12-08 a Delfines guest lost a booking to exactly these two:
   *
   * - quote_expired: the search quote ran out while they filled in the form.
   *   Re-search the same dates for a fresh quote and resubmit once. A stale
   *   quote is refreshed up front so it doesn't spend a hold attempt.
   * - captcha_required: the holdCreate abuse policy escalates after a couple
   *   of attempts. Mint a reCAPTCHA token and resubmit once.
   *
   * If the refreshed quote no longer has this home, or its total moved, the
   * guest gets a message instead of a hold at a price they never saw. Any
   * other error is rethrown for the caller's usual handling.
   */
  const createHoldWithRecovery = async <T,>(
    quote: BookingSearchResponse,
    property: BookingAvailableProperty,
    create: (quote: BookingSearchResponse, property: BookingAvailableProperty, captchaToken?: string) => Promise<T>,
    onPropertyRefreshed: (property: BookingAvailableProperty) => void,
  ): Promise<HoldAttemptOutcome<T>> => {
    let currentQuote = quote;
    let currentProperty = property;
    let quoteRefreshed = false;
    let captchaTried = false;
    let captchaToken: string | undefined;

    const refreshQuote = async (): Promise<string | null> => {
      quoteRefreshed = true;
      const request = { arrivalDate: currentQuote.arrivalDate, departureDate: currentQuote.departureDate, guests: currentQuote.guests, language };
      let fresh: BookingSearchResponse;
      try {
        fresh = await searchAvailability(request);
      } catch (searchError) {
        if (!isApiError(searchError, 403, 'captcha_required') || !executeRecaptcha) throw searchError;
        fresh = await searchAvailability({ ...request, captchaToken: await executeRecaptcha('search') });
      }
      setResult(fresh);
      currentQuote = fresh;
      const freshProperty = fresh.properties.find((p) => p.propertyId === currentProperty.propertyId);
      if (!freshProperty) return strings.propertyNoLongerAvailable;
      const priceChanged = freshProperty.price?.totalAmountCents !== currentProperty.price?.totalAmountCents;
      currentProperty = freshProperty;
      onPropertyRefreshed(freshProperty);
      return priceChanged ? strings.quotePriceChanged : null;
    };

    if (isQuoteStale(currentQuote)) {
      const message = await refreshQuote();
      if (message) return { ok: false, message, reason: message === strings.quotePriceChanged ? 'price_changed' : 'no_longer_available' };
    }

    for (;;) {
      // reCAPTCHA tokens are single-use, so each one goes out exactly once.
      const token = captchaToken;
      captchaToken = undefined;
      try {
        const value = await create(currentQuote, currentProperty, token);
        return { ok: true, value, quote: currentQuote, property: currentProperty };
      } catch (holdError) {
        if (isApiError(holdError, 403, 'captcha_required') && !captchaTried && executeRecaptcha) {
          captchaTried = true;
          setHoldCaptchaRequired(true);
          try { captchaToken = await executeRecaptcha('hold'); }
          catch { return { ok: false, message: strings.captchaError, reason: 'captcha_failed' }; }
          finally { setHoldCaptchaRequired(false); }
          continue;
        }
        if (isApiError(holdError, 409, 'quote_expired') && !quoteRefreshed) {
          const message = await refreshQuote();
          if (message) return { ok: false, message, reason: message === strings.quotePriceChanged ? 'price_changed' : 'no_longer_available' };
          continue;
        }
        throw holdError;
      }
    }
  };

  // The bank transfer / SINPE hold, from the checkout form. On success the
  // wizard moves to the deposit step, which shows the bank details.
  const createDepositHoldFor = async (searchResult: BookingSearchResponse, checkoutHome: BookingAvailableProperty) => {
    stashPortalAutoLogin(holdForm.portalPassword);
    setIsCreatingHold(true);
    try {
      const outcome = await createHoldWithRecovery(
        searchResult,
        checkoutHome,
        (quote, property, captchaToken) => createDepositHold({ quoteId: quote.quoteId, bookingSessionId: quote.bookingSessionId, propertyId: property.propertyId, language, guest: { firstName: holdForm.firstName, lastName: holdForm.lastName, email: holdForm.email, phone: holdForm.phone, country: holdForm.country, message: holdForm.message }, ...(holdForm.portalPassword ? { portalPassword: holdForm.portalPassword } : {}), termsAccepted: holdForm.termsAccepted, ...(nonRefundable ? { nonRefundable: true } : {}), ...(withPet ? { withPet: true } : {}), ...(captchaToken ? { captchaToken } : {}) }),
        setCheckoutProperty,
      );
      if (!outcome.ok) { trackHoldFailed({ quote_id: searchResult.quoteId, property_id: checkoutHome.propertyId, payment_type: 'manual_deposit', reason: outcome.reason, language }); setHoldError(outcome.message); return; }
      const { value: response, quote, property } = outcome;
      setDepositHoldResponse(response); setDepositProperty(property); setCheckoutProperty(null);
      // Stash the whole hold so the SINPE round-trip can rebuild this step (#308).
      persistDepositCheckoutState(response);
      // The booking is not confirmed yet, but the guest will need these to log in
      // once staff verify the transfer.
      if (response.booking?.reservationPublicId) { rememberPortalAccess(response.booking.reservationPublicId, holdForm.portalPassword); }
      if (property.price) { trackCheckoutStarted({ quote_id: quote.quoteId, property_id: property.propertyId, property_slug: property.slug, property_name: property.name, value_cents: property.price.totalAmountCents, currency: property.price.currency, arrival_date: quote.arrivalDate, departure_date: quote.departureDate, guests: quote.guests, language }); }
      trackManualDepositHandoffClicked({ contact_method: 'deposit_checkout', quote_id: quote.quoteId, property_id: property.propertyId, property_slug: property.slug, language });
      // The hold response renders the bank details, so the guest is now off to
      // their bank — the deposit path's equivalent of the PayPal redirect.
      trackPaymentStarted({ payment_type: 'manual_deposit', reservation_id: response.booking.reservationPublicId, booking_session_id: response.booking.bookingSessionId, property_id: property.propertyId, value_cents: property.price?.totalAmountCents ?? null, currency: property.price?.currency ?? null, language });
    } catch (error) {
      trackHoldFailed({ quote_id: searchResult.quoteId, property_id: checkoutHome.propertyId, payment_type: 'manual_deposit', reason: errorReason(error), language });
      // 409 property_not_bookable: deleted in Smoobu since the search.
      if (isPropertyNotBookableError(error)) markNotBookable(checkoutHome.slug);
      const serverFieldErrors = getHoldFieldErrors(error, strings);
      if (serverFieldErrors) { setHoldFieldErrors(serverFieldErrors); setFieldErrorFocusRequest((n) => n + 1); }
      else setHoldError(getHoldErrorMessage(error, strings));
    } finally {
      setIsCreatingHold(false);
    }
  };

  const handleUploadReceipt = async (file: File) => {
    if (!depositHoldResponse) return;
    setReceiptState({ status: 'uploading' });
    try {
      await uploadDepositReceipt({ bookingSessionId: depositHoldResponse.booking.bookingSessionId, depositAccessToken: depositHoldResponse.depositAccessToken, file, language });
      setReceiptState({ status: 'uploaded' });
      // As far as the guest is concerned they have paid. Staff verification
      // happens days later and off-session, hence 'awaiting_verification'
      // rather than 'confirmed' — this is funnel completion, not revenue.
      trackPaymentCompleted({ payment_type: 'manual_deposit', reservation_id: depositHoldResponse.booking.reservationPublicId, property_id: depositProperty?.propertyId ?? '', value_cents: depositProperty?.price?.totalAmountCents ?? null, currency: depositProperty?.price?.currency ?? null, outcome: 'awaiting_verification', language });
    } catch (error) {
      setReceiptState({ status: 'error', message: getReceiptErrorMessage(error, strings) });
    }
  };

  /**
   * Lets go of the guest's own unpaid hold (POST /holds/:id/release), then
   * searches the same dates again: the released booking session can't be
   * held twice, so the next hold needs a fresh quote. `then` says where the
   * guest goes: back to the checkout form to pick another method, or back to
   * the results. If the server keeps the hold (money may have reached it) the
   * guest stays where they are with a message.
   *
   * 'rebook' is the same for a hold whose time ran out. Releasing still matters
   * then: the server clears ended holds once a minute, and until it does the
   * guest's own old hold would make the dates look taken.
   */
  const handleReleaseHold = async (then: 'change_method' | 'results' | 'rebook') => {
    const deposit = depositHoldResponse;
    const hold = deposit ?? holdResponse;
    const home = depositProperty ?? checkoutProperty;
    if (!hold || !result || !home) { handleBackToResults(); return; }
    const showError = (message: string) => { if (deposit) setDepositError(message); else setPayPalOrderError(message); };
    setIsReleasingHold(true); setDepositError(null); setPayPalOrderError(null); setHoldError(null);
    let released = false;
    try {
      await releaseHold({ bookingSessionId: hold.booking.bookingSessionId, depositAccessToken: deposit?.depositAccessToken, language });
      released = true;
    } catch (releaseError) {
      const kept = isHoldKeptError(releaseError);
      // An ended hold has nothing left to release; the search below shows what is free.
      const alreadyEnded = then === 'rebook' || isHoldExpired || isApiError(releaseError, 409, 'hold_not_releasable');
      if (kept || !alreadyEnded) {
        setIsReleasingHold(false);
        showError(kept ? strings.changeMethodPaid : strings.changeMethodError);
        return;
      }
    }
    if (released) trackHoldReleased({ reservation_id: hold.booking.reservationPublicId, booking_session_id: hold.booking.bookingSessionId, property_id: home.propertyId, payment_type: deposit ? 'manual_deposit' : cardHoldPaymentType(hold), language });
    clearDepositCheckoutState(); clearTilopayCheckoutState(hold.booking.bookingSessionId); clearPayPalCheckoutState(hold.booking.bookingSessionId);
    setDepositHoldResponse(null); setDepositProperty(null); setReceiptState({ status: 'idle' }); setHoldResponse(null);
    paymentStartTrackedRef.current = null;
    // A hold reopened from an email carries its own dates, not the search form's.
    setArrivalDate(result.arrivalDate); setDepartureDate(result.departureDate); setGuests(result.guests);
    let fresh: BookingSearchResponse | null = null;
    try {
      const request = { arrivalDate: result.arrivalDate, departureDate: result.departureDate, guests: result.guests, language };
      try { fresh = await searchAvailability(request); }
      catch (searchError) {
        if (!isApiError(searchError, 403, 'captcha_required') || !executeRecaptcha) throw searchError;
        fresh = await searchAvailability({ ...request, captchaToken: await executeRecaptcha('search') });
      }
      setResult(fresh);
    } catch {
      // The dates are free again; the guest searches again from the start.
      setIsReleasingHold(false); handleBackToSearch(); return;
    }
    setIsReleasingHold(false);
    const freshHome = fresh.properties.find((p) => p.propertyId === home.propertyId);
    if (then === 'results' || !freshHome) {
      setCheckoutProperty(null); setHoldError(null);
      if (then !== 'results') setDepositError(strings.propertyNoLongerAvailable);
      return;
    }
    setCheckoutProperty(freshHome); setCheckoutMethod(then === 'rebook' ? checkoutMethod ?? defaultCheckoutMethod(freshHome, language) : null); setHoldFieldErrors({});
    if (freshHome.price?.totalAmountCents !== home.price?.totalAmountCents) setHoldError(strings.quotePriceChanged);
  };

  // "Back" from checkout. Once a hold exists it is released first, so the
  // dates aren't left blocked until the hold runs out.
  const handleBackFromCheckout = () => {
    if (holdResponse || depositHoldResponse) { void handleReleaseHold('results'); return; }
    handleBackToResults();
  };

  const handleCheckoutMethodChange = (method: CheckoutMethod) => {
    setCheckoutMethod(method);
    if (result && checkoutProperty) trackPaymentOptionClicked({ quote_id: result.quoteId, property_id: checkoutProperty.propertyId, payment_type: method, methods_offered: checkoutMethodsFor(checkoutProperty, cardProviders, installmentsOffered), language });
    setHoldFieldErrors((c) => { const n = { ...c }; delete n.paymentMethod; return n; });
  };

  const updateHoldForm = (updates: Partial<PayPalHoldFormState>) => {
    // First keystroke in the form, whichever field it lands in. Both payment
    // paths render the same form, so the property comes from whichever of the
    // two is open.
    const formProperty = checkoutProperty ?? depositProperty;
    if (!formStartTrackedRef.current && result?.quoteId && formProperty) {
      formStartTrackedRef.current = true;
      trackBookingFormStarted({ quote_id: result.quoteId, property_id: formProperty.propertyId, property_slug: formProperty.slug, payment_type: checkoutMethod ?? 'unselected', first_field: Object.keys(updates)[0] ?? 'unknown', language });
    }
    setHoldForm((c) => ({ ...c, ...updates }));
    setHoldFieldErrors((c) => { const n = { ...c }; Object.keys(updates).forEach((k) => { delete n[k]; }); return n; });
  };

  const handleBackToResults = () => { setCheckoutProperty(null); setHoldError(null); setHoldResponse(null); setHoldFieldErrors({}); setPayPalOrderError(null); setHoldCaptchaRequired(false); setDepositError(null); setDepositProperty(null); setDepositHoldResponse(null); setReceiptState({ status: 'idle' }); clearDepositCheckoutState(); };
  const handleBackToSearch = () => { setResult(null); setError(null); handleBackToResults(); };

  // Submit of the checkout form: guest details plus the chosen payment method.
  // The hold is created with that method, which can't change afterwards
  // except by releasing the hold (handleReleaseHold).
  const handleCheckoutSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!result || !checkoutProperty) { setHoldError(strings.checkoutUnavailable); return; }
    const methodsOffered = checkoutMethodsFor(checkoutProperty, cardProviders, installmentsOffered);
    const method = effectiveCheckoutMethod(checkoutMethod, methodsOffered);
    const validation = validatePayPalHoldForm(holdForm, strings);
    if (!method) validation.paymentMethod = strings.methodRequired;
    if (isTilopayMethod(method)) Object.assign(validation, validateBillingAddress(holdForm, language, strings));
    setHoldFieldErrors(validation); setHoldError(null); setHoldCaptchaRequired(false); setDepositError(null);
    if (Object.keys(validation).length > 0 || !method) {
      trackBookingFormRejected({ quote_id: result.quoteId, property_id: checkoutProperty.propertyId, payment_type: method ?? 'unselected', fields: Object.keys(validation), language });
      setFieldErrorFocusRequest((n) => n + 1);
      return;
    }
    // One per submit, with the method the hold is made with (#analytics).
    if (checkoutProperty.price) { trackPaymentMethodSelected({ quote_id: result.quoteId, property_id: checkoutProperty.propertyId, payment_type: method, value_cents: checkoutProperty.price.totalAmountCents, currency: checkoutProperty.price.currency, methods_offered: methodsOffered, language }); }
    if (method === 'manual_deposit') { await createDepositHoldFor(result, checkoutProperty); return; }
    await createCardHoldFor(result, checkoutProperty, method);
  };

  const createCardHoldFor = async (searchResult: BookingSearchResponse, checkoutHome: BookingAvailableProperty, method: Exclude<CheckoutMethod, 'manual_deposit'>) => {
    stashPortalAutoLogin(holdForm.portalPassword);
    setIsCreatingHold(true);
    try {
      const outcome = await createHoldWithRecovery(
        searchResult,
        checkoutHome,
        (quote, property, captchaToken) => createPayPalHold({ quoteId: quote.quoteId, bookingSessionId: quote.bookingSessionId, propertyId: property.propertyId, language, guest: { firstName: holdForm.firstName, lastName: holdForm.lastName, email: holdForm.email, phone: holdForm.phone, country: holdForm.country, message: holdForm.message }, ...(holdForm.portalPassword ? { portalPassword: holdForm.portalPassword } : {}), termsAccepted: holdForm.termsAccepted, ...(nonRefundable ? { nonRefundable: true } : {}), ...(withPet ? { withPet: true } : {}), ...(captchaToken ? { captchaToken } : {}), ...(method !== 'paypal' ? { paymentMethod: 'tilopay' as const } : {}) }),
        setCheckoutProperty,
      );
      if (!outcome.ok) { trackHoldFailed({ quote_id: searchResult.quoteId, property_id: checkoutHome.propertyId, payment_type: method, reason: outcome.reason, language }); setHoldResponse(null); setHoldError(outcome.message); return; }
      const { value: response, quote, property } = outcome;
      setHoldResponse(response); setPayPalOrderError(null);
      // Persist credentials to the durable cache now that we have the reservation ID.
      if (response.booking?.reservationPublicId) { rememberPortalAccess(response.booking.reservationPublicId, holdForm.portalPassword); }
      if (property.price) { trackCheckoutStarted({ quote_id: quote.quoteId, property_id: property.propertyId, property_slug: property.slug, property_name: property.name, value_cents: property.price.totalAmountCents, currency: property.price.currency, arrival_date: quote.arrivalDate, departure_date: quote.departureDate, guests: quote.guests, language }); }
    } catch (holdCreationError) {
      trackHoldFailed({ quote_id: searchResult.quoteId, property_id: checkoutHome.propertyId, payment_type: method, reason: errorReason(holdCreationError), language });
      setHoldResponse(null);
      if (isPropertyNotBookableError(holdCreationError)) markNotBookable(checkoutHome.slug);
      const serverFieldErrors = getHoldFieldErrors(holdCreationError, strings);
      if (serverFieldErrors) { setHoldFieldErrors(serverFieldErrors); setFieldErrorFocusRequest((n) => n + 1); }
      else setHoldError(getHoldErrorMessage(holdCreationError, strings));
    } finally { setIsCreatingHold(false); }
  };

  const [isEditingBilling, setIsEditingBilling] = React.useState(false);
  /** "Try the card payment again" on the return page, with the address checked if the guest opened it. */
  const handleRetryTilopay = (bookingSessionId: string) => {
    const errors = isEditingBilling ? validateBillingAddress(holdForm, language, strings) : {};
    setHoldFieldErrors(errors);
    if (Object.keys(errors).length > 0) { setFieldErrorFocusRequest((n) => n + 1); return; }
    void startTilopayPayment(bookingSessionId, undefined);
  };

  /**
   * Sends the guest to Tilopay's card page for a Tilopay hold. Also the retry
   * from the return page after a declined or cancelled card, where there is
   * no hold response in memory, only the booking id.
   */
  const startTilopayPayment = async (bookingSessionId: string, reservationPublicId: string | undefined, captchaTokenOverride?: string): Promise<void> => {
    let installments = false;
    setIsCreatingPayPalOrder(true); setPayPalOrderError(null); setPayPalCaptureError(null);
    try {
      // On the return page (a retry) the choice and the address come from the stored checkout.
      const stored = readTilopayCheckoutState();
      const storedHere = stored?.bookingSessionId === bookingSessionId ? stored : null;
      const billingAddress = billingAddressFrom(holdForm, language) ?? storedHere?.billingAddress;
      installments = checkoutMethod === 'tilopay_installments' || storedHere?.installments === true;
      const response = await createTilopayOrder({ bookingSessionId, language, ...(billingAddress ? { billingAddress } : {}), ...(captchaTokenOverride ? { captchaToken: captchaTokenOverride } : {}) });
      if (!response.paymentUrl) { setPayPalOrderError(strings.paymentNotReady); return; }
      // On a retry there is no home in memory, only what was stored on the first try.
      const propertyId = checkoutProperty?.propertyId ?? storedHere?.propertyId;
      persistTilopayCheckoutState({ bookingSessionId, orderId: response.orderId, propertyId, language, ...(installments ? { installments: true } : {}), ...(billingAddress ? { billingAddress } : {}) });
      if (paymentStartTrackedRef.current !== `tilopay:${bookingSessionId}`) {
        paymentStartTrackedRef.current = `tilopay:${bookingSessionId}`;
        trackPaymentStarted({ payment_type: installments ? 'tilopay_installments' : 'tilopay', reservation_id: reservationPublicId ?? response.orderId, booking_session_id: bookingSessionId, property_id: propertyId ?? '', value_cents: checkoutProperty?.price?.totalAmountCents ?? null, currency: checkoutProperty?.price?.currency ?? null, ...(isPayPalReturnRoute ? { retry: true } : {}), language });
      }
      redirectToUrl(response.paymentUrl);
    } catch (orderError) {
      if (orderError instanceof BookingApiError && orderError.status === 403 && orderError.code === 'captcha_required' && !captchaTokenOverride && executeRecaptcha) {
        executeRecaptcha('tilopay_order').then((token) => { void startTilopayPayment(bookingSessionId, reservationPublicId, token); }).catch(() => setPayPalOrderError(strings.captchaError));
      } else {
        if (isHoldExpiredError(orderError)) {
          if (isPayPalReturnRoute) openExpiredHold(bookingSessionId, language); else setServerExpiredSessionId(bookingSessionId);
          return;
        }
        trackPaymentFailed({ payment_type: installments ? 'tilopay_installments' : 'tilopay', property_id: checkoutProperty?.propertyId ?? readTilopayCheckoutState()?.propertyId ?? '', stage: 'start', reason: errorReason(orderError), language });
        const message = getTilopayConfirmErrorMessage(orderError, strings);
        setPayPalOrderError(message); setPayPalCaptureError(message);
      }
    } finally { setIsCreatingPayPalOrder(false); }
  };

  const handleCreatePayPalOrder = async (captchaTokenOverride?: string) => {
    if (!holdResponse) { setPayPalOrderError(strings.paymentNotReady); return; }
    if (holdResponse.booking.payment.method === 'tilopay') {
      await startTilopayPayment(holdResponse.booking.bookingSessionId, holdResponse.booking.reservationPublicId, captchaTokenOverride);
      return;
    }
    setIsCreatingPayPalOrder(true); setPayPalOrderError(null);
    try {
      const response = await createPayPalOrder({ bookingSessionId: holdResponse.booking.bookingSessionId, language, ...(captchaTokenOverride ? { captchaToken: captchaTokenOverride } : {}) });
      const paypalOrder = response.paypal;
      if (!paypalOrder?.approvalUrl || !isTrustedPaymentUrl(paypalOrder.approvalUrl)) { setPayPalOrderError(strings.paymentNotReady); return; }
      persistPayPalCheckoutState({ bookingSessionId: holdResponse.booking.bookingSessionId, paypalOrderId: paypalOrder.orderId, reservationPublicId: holdResponse.booking.reservationPublicId, propertyId: checkoutProperty?.propertyId, language });
      // Fire before the redirect, not after — window.location.assign() tears
      // down the page and anything queued behind it is lost. PostHog sends
      // captures with fetch keepalive, so this survives the navigation.
      if (paymentStartTrackedRef.current !== paypalOrder.orderId) {
        paymentStartTrackedRef.current = paypalOrder.orderId;
        trackPaymentStarted({ payment_type: 'paypal', reservation_id: holdResponse.booking.reservationPublicId, booking_session_id: holdResponse.booking.bookingSessionId, property_id: checkoutProperty?.propertyId ?? '', value_cents: checkoutProperty?.price?.totalAmountCents ?? null, currency: checkoutProperty?.price?.currency ?? null, language });
      }
      redirectToUrl(paypalOrder.approvalUrl);
    } catch (orderError) {
      // The backend's paymentCreate policy escalates to a CAPTCHA challenge; mint a
      // token and retry once before surfacing an error.
      if (orderError instanceof BookingApiError && orderError.status === 403 && orderError.code === 'captcha_required' && !captchaTokenOverride && executeRecaptcha) {
        executeRecaptcha('paypal_order').then((token) => { void handleCreatePayPalOrder(token); }).catch(() => setPayPalOrderError(strings.captchaError));
      } else if (isHoldExpiredError(orderError)) { setServerExpiredSessionId(holdResponse.booking.bookingSessionId); }
      else {
        trackPaymentFailed({ payment_type: 'paypal', property_id: checkoutProperty?.propertyId ?? '', stage: 'start', reason: errorReason(orderError), language });
        setPayPalOrderError(getPayPalOrderErrorMessage(orderError, strings));
      }
    }
    finally { setIsCreatingPayPalOrder(false); }
  };

  const handleManageBooking = async (reservationPublicId: string) => {
    // The password typed at checkout, kept for this tab only (see the portal
    // auto-login helpers). Any other visit goes to the login form, which the
    // browser's password manager fills.
    const storedPassword = readPortalAutoLogin();
    const base = pathForKey('portal', language);
    const detailPath = (id: string) => pathForKey('portalDetail', language).replace(':reservationPublicId', encodeURIComponent(id));
    if (!storedPassword) { navigate(`${base}?reservationId=${encodeURIComponent(reservationPublicId)}`); return; }
    try {
      const response = await portalLogin({ reservationPublicId, password: storedPassword, language });
      persistPortalSession(response.token, response.reservationPublicId);
      clearPortalAutoLogin();
      navigate(detailPath(response.reservationPublicId));
    } catch { clearPortalAutoLogin(); navigate(`${base}?reservationId=${encodeURIComponent(reservationPublicId)}`); }
  };

  // PayPal return — transient processing state
  if (isPayPalReturnRoute && !bookingConfirmation) {
    return (
      <div id="body" className="booking-page">
        <Helmet><title>{isTilopayReturn ? strings.cardReturnTitle : strings.paypalReturnTitle} | {strings.siteTitle}</title><meta name="description" content={strings.metaDescription} /><link rel="canonical" href={canonicalUrl('bookReturn', language)} /></Helmet>
        <FixedNavigation isBlog={false} locale={language} />
        <main className="booking-wizard"><Container><Row className="justify-content-center"><Col lg={8} xl={7}>
          <PayPalReturnPanel strings={strings} language={language} isProcessing={isCapturingPayPal} error={paypalCaptureError} result={paypalCaptureResult} isCard={isTilopayReturn} onRetry={tilopayRetrySessionId ? () => handleRetryTilopay(tilopayRetrySessionId) : undefined} beforeRetry={isEditingBilling
            ? <BillingAddressFields form={holdForm} fieldErrors={holdFieldErrors} strings={strings} language={language} onChange={updateHoldForm} />
            : <Button type="button" variant="link" className="booking-return-panel__edit-billing" onClick={() => setIsEditingBilling(true)}>{strings.changeBillingAddress}</Button>} isRetrying={isCreatingPayPalOrder} />
        </Col></Row></Container></main>
      </div>
    );
  }

  return (
    <div id="body" className="booking-page">
      <Helmet><title>{isConfirmationRoute ? strings.confirmationTitle : strings.documentTitle} | {strings.siteTitle}</title><meta name="description" content={strings.metaDescription} /><link rel="canonical" href={canonicalUrl('book', language)} /></Helmet>
      <FixedNavigation isBlog={false} locale={language} />
      <main className="booking-wizard">
        <Container>
          <Row className="justify-content-center"><Col lg={10} xl={9}><StepIndicator currentStep={wizardStep} strings={strings} /></Col></Row>
          <div className="booking-wizard-viewport">
            {/* Step 1: Search */}
            <div className={`booking-wizard-slide${wizardStep === 'search' ? ' booking-wizard-slide--active' : ' booking-wizard-slide--left'}`} aria-hidden={wizardStep !== 'search'}>
              <Row className="justify-content-center"><Col lg={10} xl={9}>
                {isAutoSearching || isResumingHold ? (
                  <div className="booking-search-loading" role="status" aria-live="polite">
                    <Spinner animation="border" />
                    <p>{strings.searching}</p>
                  </div>
                ) : (
                  <>
                    <section className="booking-search-header" aria-labelledby="booking-search-title">
                      <p className="booking-search-eyebrow">{strings.eyebrow}</p>
                      <h1 id="booking-search-title">{strings.title}</h1>
                      <p>{strings.subtitle}</p>
                      <p className="booking-search-trust">{strings.trustLine}</p>
                    </section>
                    {featuredNotBookable && featuredSlug && <FeaturedNotBookableNotice slug={featuredSlug} strings={strings} />}
                    <SearchForm arrivalDate={arrivalDate} departureDate={departureDate} guests={guests} today={today} minDepartureDate={minDepartureDate} fieldErrors={fieldErrors} isSubmitting={isSubmitting} searchCaptchaRequired={searchCaptchaRequired} strings={strings} compact={false} onArrivalChange={handleArrivalChange} onDepartureChange={(v) => { setDepartureDate(v); setSearchCaptchaRequired(false); updateBookingQuery({ departureDate: v }); }} onGuestInputChange={handleGuestInputChange} onGuestStepChange={handleGuestStepChange} onSubmit={handleSubmit} />
                    {/* Both this slide and the results slide below are always
                        mounted (the wizard is a CSS-toggled carousel, not a
                        conditional render) — gating on wizardStep keeps only
                        one live copy of this alert on screen at a time, so
                        its scroll/focus effect doesn't fight a hidden twin
                        for focus. */}
                    {wizardStep === 'search' && <WizardAlert message={error} strings={strings} language={language} className="booking-search-alert" />}
                  </>
                )}
              </Col></Row>
            </div>
            {/* Step 2: Results */}
            <div className={`booking-wizard-slide${wizardStep === 'results' ? ' booking-wizard-slide--active' : stepIndex(wizardStep) > stepIndex('results') ? ' booking-wizard-slide--left' : ' booking-wizard-slide--right'}`} aria-hidden={wizardStep !== 'results'}>
              <Row className="justify-content-center"><Col lg={10} xl={9}>
                <SearchForm arrivalDate={arrivalDate} departureDate={departureDate} guests={guests} today={today} minDepartureDate={minDepartureDate} fieldErrors={fieldErrors} isSubmitting={isSubmitting} searchCaptchaRequired={searchCaptchaRequired} strings={strings} compact={true} onArrivalChange={handleArrivalChange} onDepartureChange={(v) => { setDepartureDate(v); setSearchCaptchaRequired(false); updateBookingQuery({ departureDate: v }); }} onGuestInputChange={handleGuestInputChange} onGuestStepChange={handleGuestStepChange} onSubmit={handleSubmit} onBack={handleBackToSearch} />
                {wizardStep === 'results' && <WizardAlert message={error} strings={strings} language={language} className="booking-search-alert" />}
                {wizardStep === 'results' && <WizardAlert message={depositError} strings={strings} language={language} className="booking-search-alert" />}
                <div ref={resultsAnchorRef} className="booking-results-anchor" />
                {result && <BookingSearchResults result={result} strings={strings} language={language} nonRefundable={nonRefundable} onNonRefundableChange={handleNonRefundableChange} withPet={withPet} onWithPetChange={handleWithPetChange} poolOnly={poolOnly} fencedParkingOnly={fencedParkingOnly} locationFilter={locationFilter} sortOption={sortOption} onPoolChange={handlePoolChange} onFencedParkingChange={handleFencedParkingChange} onLocationChange={handleLocationChange} onSortChange={handleSortChange} onClearFilters={handleClearFilters} onBook={handleBook} offersCard={cardProviders.includes('tilopay')} selectedPropertyId={checkoutProperty?.propertyId ?? null} featuredSlug={featuredSlug} onSelectNearbyStay={handleSelectNearbyStay} />}
              </Col></Row>
            </div>
            {/* Step 3: Checkout / Deposit */}
            <div className={`booking-wizard-slide${wizardStep === 'checkout' || wizardStep === 'deposit' ? ' booking-wizard-slide--active' : stepIndex(wizardStep) > 2 ? ' booking-wizard-slide--left' : ' booking-wizard-slide--right'}`} aria-hidden={wizardStep !== 'checkout' && wizardStep !== 'deposit'}>
              <Row className="justify-content-center"><Col lg={8} xl={7}>
                {result && depositProperty && <DepositCheckoutPanel result={result} property={depositProperty} strings={strings} language={language} withPet={withPet} nonRefundable={nonRefundable} holdError={depositError} holdResponse={depositHoldResponse} receiptState={receiptState} onUploadReceipt={handleUploadReceipt} onBack={handleBackFromCheckout} onChangeMethod={() => { void handleReleaseHold('change_method'); }} onRebook={() => { void handleReleaseHold('rebook'); }} isReleasingHold={isReleasingHold} />}
                {result && checkoutProperty && <PayPalCheckoutPanel result={result} property={checkoutProperty} strings={strings} language={language} withPet={withPet} nonRefundable={nonRefundable} form={holdForm} fieldErrors={holdFieldErrors} holdError={holdError} holdResponse={holdResponse} paypalOrderError={paypalOrderError} isCreatingHold={isCreatingHold} isCreatingPayPalOrder={isCreatingPayPalOrder} onChange={updateHoldForm} onSubmit={handleCheckoutSubmit} onCreatePayPalOrder={handleCreatePayPalOrder} expiredPayment={isHoldExpired ? expiredHoldPayment : null} holdCaptchaRequired={holdCaptchaRequired} onBack={handleBackFromCheckout} methods={checkoutMethodsFor(checkoutProperty, cardProviders, installmentsOffered)} method={checkoutMethod} onMethodChange={handleCheckoutMethodChange} onChangeMethod={() => { void handleReleaseHold('change_method'); }} onRebook={() => { void handleReleaseHold('rebook'); }} isReleasingHold={isReleasingHold} />}
              </Col></Row>
            </div>
            {/* Step 4: Confirmation */}
            <div className={`booking-wizard-slide${wizardStep === 'confirmation' ? ' booking-wizard-slide--active' : ' booking-wizard-slide--right'}`} aria-hidden={wizardStep !== 'confirmation'}>
              <Row className="justify-content-center"><Col lg={8} xl={7}>
                <BookingConfirmationPanel
                  result={bookingConfirmation ?? (depositHoldResponse?.booking.status === 'booking_confirmed' ? depositHoldResponse : null)}
                  kicker={bookingConfirmation ? (bookingConfirmation.payment.method === 'tilopay' ? (bookingConfirmation.payment.plan === 'installments' ? strings.installmentsTitle : strings.cardTitle) : strings.paypalTitle) : strings.manualDepositTitle}
                  strings={strings} language={language} onManageBooking={handleManageBooking}
                />
              </Col></Row>
            </div>
          </div>
        </Container>
      </main>
    </div>
  );
};

// SearchForm — full or compact
interface SearchFormProps {
  arrivalDate: string; departureDate: string; guests: number; today: string; minDepartureDate: string;
  fieldErrors: Record<string, string>; isSubmitting: boolean; searchCaptchaRequired: boolean;
  strings: BookingStrings; compact: boolean;
  onArrivalChange: (value: string) => void; onDepartureChange: (value: string) => void;
  onGuestInputChange: (value: number) => void; onGuestStepChange: (value: number) => void;
  onSubmit: (event: React.FormEvent) => void; onBack?: () => void;
}

const SearchForm = ({ arrivalDate, departureDate, guests, today, minDepartureDate, fieldErrors, isSubmitting, searchCaptchaRequired, strings, compact, onArrivalChange, onDepartureChange, onGuestInputChange, onGuestStepChange, onSubmit, onBack }: SearchFormProps) => {
  const departureInputRef = React.useRef<HTMLInputElement | null>(null);

  // Mirrors the homepage widget's two-tap flow (pick check-in, land straight
  // on check-out) for these two independent native date inputs: once a
  // check-in is chosen, jump focus to check-out and, where the browser
  // supports it, open its picker immediately rather than making the guest
  // tap it separately (#book date picker parity, especially on mobile).
  //
  // A native date input also fires change when the guest pages months in its
  // picker while a date is already set: the browser keeps the day-of-month and
  // moves the month/year. That's navigation, not a selection, so it must not
  // steal focus. Same day-of-month as before (same-year/month or not) on an
  // already-filled input is treated as navigation; a first pick or a different
  // day is a real selection.
  const handleArrivalInputChange = (value: string) => {
    const previous = arrivalDate;
    onArrivalChange(value);
    if (!value) return;
    if (previous && previous.slice(8, 10) === value.slice(8, 10)) return;
    window.setTimeout(() => {
      const input = departureInputRef.current;
      if (!input) return;
      input.focus();
      if (typeof input.showPicker === 'function') {
        try { input.showPicker(); } catch { /* requires a user-gesture context the browser doesn't consider this to be in; focus() above is still the fallback */ }
      }
    }, 0);
  };

  if (compact) {
    return (
      <div className="booking-search-compact">
        <div className="booking-search-compact__top">
          {onBack && <button type="button" className="booking-search-compact__back" onClick={onBack} aria-label={strings.changeSearch}><FontAwesomeIcon icon={faArrowLeft} /></button>}
          <Form className="booking-search-compact__form" onSubmit={onSubmit} noValidate>
            <div className="booking-search-compact__fields">
              <Form.Group controlId="bookingArrivalDateCompact" className="booking-search-compact__field">
                <Form.Label className="visually-hidden">{strings.checkIn}</Form.Label>
                <Form.Control type="date" value={arrivalDate} min={today} isInvalid={Boolean(fieldErrors.arrivalDate)} onChange={(e) => handleArrivalInputChange(e.target.value)} />
              </Form.Group>
              <Form.Group controlId="bookingDepartureDateCompact" className="booking-search-compact__field">
                <Form.Label className="visually-hidden">{strings.checkOut}</Form.Label>
                <Form.Control ref={departureInputRef} type="date" value={departureDate} min={minDepartureDate} isInvalid={Boolean(fieldErrors.departureDate)} onChange={(e) => onDepartureChange(e.target.value)} />
              </Form.Group>
              <Form.Group controlId="bookingGuestCountCompact" className="booking-search-compact__field booking-search-compact__field--guests">
                <Form.Label className="visually-hidden">{strings.guests}</Form.Label>
                <div className="booking-search-compact__guest-control">
                  <Button type="button" variant="outline-secondary" size="sm" aria-label={strings.decreaseGuests} onClick={() => onGuestStepChange(guests - 1)} disabled={guests <= 1}>-</Button>
                  <span className="booking-search-compact__guest-count"><FontAwesomeIcon icon={faUser} /> {guests}</span>
                  <Button type="button" variant="outline-secondary" size="sm" aria-label={strings.increaseGuests} onClick={() => onGuestStepChange(guests + 1)}>+</Button>
                </div>
              </Form.Group>
              <Button className="booking-search-compact__submit" type="submit" disabled={isSubmitting}>
                {isSubmitting ? <Spinner animation="border" size="sm" /> : <FontAwesomeIcon icon={faCalendarDays} />}
                {/* Hidden above 575px to keep the compact bar icon-only; shown as
                    real text below it, where an unlabelled square reads as an
                    unclear button — see .booking-search-compact__submit__label. */}
                <span className="booking-search-compact__submit__label">{strings.search}</span>
              </Button>
            </div>
          </Form>
        </div>
        {searchCaptchaRequired && <div className="booking-captcha-widget" aria-live="polite"><Spinner animation="border" size="sm" /> {strings.searching}</div>}
      </div>
    );
  }

  return (
    <>
      <Form className="booking-search-form" onSubmit={onSubmit} noValidate>
        <Row className="g-3 align-items-end">
          <Col md={6} lg={3}><Form.Group controlId="bookingArrivalDate"><Form.Label>{strings.checkIn}</Form.Label><Form.Control type="date" value={arrivalDate} min={today} isInvalid={Boolean(fieldErrors.arrivalDate)} onChange={(e) => handleArrivalInputChange(e.target.value)} /><Form.Control.Feedback type="invalid">{fieldErrors.arrivalDate}</Form.Control.Feedback></Form.Group></Col>
          <Col md={6} lg={3}><Form.Group controlId="bookingDepartureDate"><Form.Label>{strings.checkOut}</Form.Label><Form.Control ref={departureInputRef} type="date" value={departureDate} min={minDepartureDate} isInvalid={Boolean(fieldErrors.departureDate)} onChange={(e) => onDepartureChange(e.target.value)} /><Form.Control.Feedback type="invalid">{fieldErrors.departureDate}</Form.Control.Feedback></Form.Group></Col>
          <Col md={6} lg={3}>
            <Form.Group controlId="bookingGuestCount">
              <Form.Label>{strings.guests}</Form.Label>
              <div className="booking-guest-control">
                <Button type="button" variant="outline-secondary" aria-label={strings.decreaseGuests} onClick={() => onGuestStepChange(guests - 1)} disabled={guests <= 1}>-</Button>
                <Form.Control type="number" value={guests} min={1} inputMode="numeric" isInvalid={Boolean(fieldErrors.guests)} onChange={(e) => onGuestInputChange(Number(e.target.value))} />
                <Button type="button" variant="outline-secondary" aria-label={strings.increaseGuests} onClick={() => onGuestStepChange(guests + 1)}>+</Button>
              </div>
              <Form.Text>{strings.guestsHelp}</Form.Text>
              {fieldErrors.guests && <div className="booking-field-error">{fieldErrors.guests}</div>}
            </Form.Group>
          </Col>
          <Col md={6} lg={3}>
            <Button className="booking-search-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? <><Spinner animation="border" size="sm" /> {strings.searching}</> : <><FontAwesomeIcon icon={faCalendarDays} /> {strings.search}</>}
            </Button>
          </Col>
        </Row>
      </Form>
      {searchCaptchaRequired && <div className="booking-captcha-widget" aria-live="polite"><Spinner animation="border" size="sm" /> {strings.searching}</div>}
    </>
  );
};

// ResultsFilterBar — every guest-facing refinement in one place: cancellation
// policy and the pet declaration used to live in the search bar above the
// results, separate from area/amenities/sort here. Unified so a guest reads
// one panel instead of two. Never re-runs the search; every control writes to
// the URL so the refined view is shareable. Collapses to a single toggle
// button below the tablet breakpoint — five control groups do not fit a
// mobile screen at once, so only an active-filter count shows until expanded.
//
// Beyond the collapse, each facet is itself only rendered when it could
// change today's result set: a homes-with-a-pool checkbox is dead weight when
// none of the homes free for these dates have one, same for a single-area
// result set or a one-home sort. A facet a guest already switched on stays
// visible regardless (via the *show* flags below, which are `active || any
// match`), so nothing disappears out from under an applied filter — only the
// never-useful-today ones don't get offered in the first place.
interface ResultsFilterBarProps {
  strings: BookingStrings;
  nonRefundable: boolean; onNonRefundableChange: (v: boolean) => void;
  withPet: boolean; onWithPetChange: (v: boolean) => void;
  poolOnly: boolean; fencedParkingOnly: boolean; locationFilter: LocationFilter; sortOption: SortOption | null;
  onPoolChange: (v: boolean) => void; onFencedParkingChange: (v: boolean) => void;
  onLocationChange: (v: LocationFilter) => void; onSortChange: (v: SortOption | null) => void;
  showLocationFilter: boolean; showPoolFilter: boolean; showFencedParkingFilter: boolean; showSortFilter: boolean;
}

const ResultsFilterBar = ({ strings, nonRefundable, onNonRefundableChange, withPet, onWithPetChange, poolOnly, fencedParkingOnly, locationFilter, sortOption, onPoolChange, onFencedParkingChange, onLocationChange, onSortChange, showLocationFilter, showPoolFilter, showFencedParkingFilter, showSortFilter }: ResultsFilterBarProps) => {
  const [expanded, setExpanded] = React.useState(false);
  const locations: { value: LocationFilter; label: string }[] = [
    { value: 'all', label: strings.filterLocationAll },
    { value: 'center', label: strings.locationPuertoViejo },
    { value: 'chiquita', label: strings.locationPlayaChiquita },
  ];
  const activeCount = [nonRefundable, withPet, poolOnly, fencedParkingOnly, locationFilter !== 'all', sortOption !== null].filter(Boolean).length;
  return (
    <div className="booking-filter-bar">
      <button type="button" className="booking-filter-bar__toggle" aria-expanded={expanded} aria-controls="booking-filter-panel" onClick={() => setExpanded((v) => !v)}>
        <FontAwesomeIcon icon={faFilter} /> {strings.filtersToggle}
        {activeCount > 0 && <span className="booking-filter-bar__count">{activeCount}</span>}
        <FontAwesomeIcon icon={expanded ? faChevronUp : faChevronDown} className="booking-filter-bar__chevron" />
      </button>
      <div id="booking-filter-panel" className={`booking-filter-bar__panel${expanded ? ' booking-filter-bar__panel--expanded' : ''}`}>
        <div className="booking-filter-bar__group booking-filter-bar__group--rate" role="group" aria-label={strings.rateToggleLabel}>
          <span className="booking-filter-bar__label">{strings.rateToggleLabel}</span>
          <div className="booking-filter-pills">
            <button type="button" className={`booking-filter-pill${!nonRefundable ? ' booking-filter-pill--active' : ''}`} aria-pressed={!nonRefundable} onClick={() => onNonRefundableChange(false)}>{strings.rateFlexible}</button>
            <button type="button" className={`booking-filter-pill booking-filter-pill--rate${nonRefundable ? ' booking-filter-pill--active' : ''}`} aria-pressed={nonRefundable} onClick={() => onNonRefundableChange(true)}>
              {strings.rateNonRefundable} <span className="booking-filter-pill__badge">{strings.nonRefundableSave}</span>
            </button>
          </div>
          <small className="booking-filter-bar__note">{nonRefundable ? strings.nonRefundableNote : strings.flexibleNote}</small>
        </div>
        {showLocationFilter && (
          <div className="booking-filter-bar__group booking-filter-bar__group--location" role="group" aria-label={strings.filterLocationLabel}>
            <span className="booking-filter-bar__label"><FontAwesomeIcon icon={faLocationDot} /> {strings.filterLocationLabel}</span>
            <div className="booking-filter-pills">
              {locations.map((loc) => (
                <button key={loc.value} type="button" className={`booking-filter-pill${locationFilter === loc.value ? ' booking-filter-pill--active' : ''}`} aria-pressed={locationFilter === loc.value} onClick={() => onLocationChange(loc.value)}>{loc.label}</button>
              ))}
            </div>
          </div>
        )}
        <div className="booking-filter-bar__group booking-filter-bar__group--amenities" role="group" aria-label={strings.filterAmenitiesLabel}>
          {showPoolFilter && <Form.Check type="checkbox" id="filterPool" className="booking-filter-check" label={<><FontAwesomeIcon icon={faSwimmingPool} /> {strings.filterPool}</>} checked={poolOnly} onChange={(e) => onPoolChange(e.target.checked)} />}
          {showFencedParkingFilter && <Form.Check type="checkbox" id="filterParking" className="booking-filter-check" label={<><FontAwesomeIcon icon={faCar} /> {strings.filterFencedParking}</>} checked={fencedParkingOnly} onChange={(e) => onFencedParkingChange(e.target.checked)} />}
          <Form.Check type="checkbox" id="filterPet" className="booking-filter-check" label={<><FontAwesomeIcon icon={faPaw} /> {strings.petToggle}</>} checked={withPet} onChange={(e) => onWithPetChange(e.target.checked)} />
          {withPet && <small className="booking-filter-bar__note">{strings.petToggleNote}</small>}
        </div>
        {showSortFilter && (
          <div className="booking-filter-bar__group booking-filter-bar__group--sort">
            <Form.Label htmlFor="filterSort" className="booking-filter-bar__label">{strings.sortLabel}</Form.Label>
            <Form.Select id="filterSort" size="sm" className="booking-filter-sort" value={sortOption ?? ''} onChange={(e) => onSortChange(e.target.value === '' ? null : (e.target.value as SortOption))}>
              <option value="">{strings.sortFeatured}</option>
              <option value="price_asc">{strings.sortPriceAsc}</option>
              <option value="price_desc">{strings.sortPriceDesc}</option>
              <option value="size_asc">{strings.sortSizeAsc}</option>
              <option value="size_desc">{strings.sortSizeDesc}</option>
            </Form.Select>
          </div>
        )}
      </div>
    </div>
  );
};

// BookingSearchResults
interface BookingSearchResultsProps {
  result: BookingSearchResponse; strings: BookingStrings; language: BookingLanguage; nonRefundable: boolean;
  onNonRefundableChange: (v: boolean) => void;
  withPet: boolean; onWithPetChange: (v: boolean) => void;
  poolOnly: boolean; fencedParkingOnly: boolean; locationFilter: LocationFilter; sortOption: SortOption | null;
  onPoolChange: (v: boolean) => void; onFencedParkingChange: (v: boolean) => void;
  onLocationChange: (v: LocationFilter) => void; onSortChange: (v: SortOption | null) => void; onClearFilters: () => void;
  onBook: (p: BookingAvailableProperty) => void; offersCard?: boolean;
  selectedPropertyId: string | null; featuredSlug: string | null;
  onSelectNearbyStay: (stay: NearbyStay) => void;
}

const BookingSearchResults = ({ result: searchResult, strings, language, nonRefundable, onNonRefundableChange, withPet, onWithPetChange, poolOnly, fencedParkingOnly, locationFilter, sortOption, onPoolChange, onFencedParkingChange, onLocationChange, onSortChange, onClearFilters, onBook, selectedPropertyId, featuredSlug, onSelectNearbyStay, offersCard = false }: BookingSearchResultsProps) => {
  // Filtering here rather than in the search request keeps every control instant
  // on this step: flipping one re-renders the same quote instead of spending
  // another search. The hold route re-checks the home server-side before
  // anything is reserved.
  //
  // The pet filter is a first-class step, not one of the refinement filters: it
  // also declares the pet on the eventual booking, so it narrows the featured
  // home too. The amenity/location filters and the sort only refine the
  // *alternatives* — the home a guest clicked in from a listing page stays
  // pinned on top regardless.
  //
  // Search already leaves out homes deleted in Smoobu. A home the engine
  // refused at hold time (409 property_not_bookable) is dropped here too, so
  // the guest is not offered the same dead end again.
  const propertyCatalog = usePropertyCatalog();
  const result = React.useMemo(() => {
    const properties = filterBookable(searchResult.properties, (p) => p.slug, propertyCatalog);
    return properties === searchResult.properties ? searchResult : { ...searchResult, properties };
  }, [searchResult, propertyCatalog]);
  const featuredNotBookable = featuredSlug !== null && !propertyCatalog.isBookable(featuredSlug);
  const petFiltered = withPet ? result.properties.filter(isPetFriendly) : result.properties;
  const hiddenByPetFilter = result.properties.length - petFiltered.length;
  const hasAvailability = result.properties.length > 0;
  const warnings = result.availabilityWarnings.map((w) => warningMessages[w.code]).filter((k): k is WarningStringKey => Boolean(k));

  // The searched stay, carried onto each listing link so the listing can offer it.
  const stay: CardStay = { arrivalDate: result.arrivalDate, departureDate: result.departureDate, guests: result.guests, nonRefundable, withPet };
  const featured = featuredSlug ? petFiltered.find((p) => p.slug.toLowerCase() === featuredSlug.toLowerCase()) ?? null : null;
  const featuredMissing = Boolean(featuredSlug) && !featured;
  const featuredName = featuredSlug ? displayNameForSlug(featuredSlug, result.properties) : '';
  // The home is free — it just does not take pets. Saying "not available" there
  // would send the guest hunting for other dates that would not help.
  const featuredHiddenByPetFilter =
    featuredMissing && withPet && result.properties.some((p) => p.slug.toLowerCase() === featuredSlug?.toLowerCase());

  let others = featured ? petFiltered.filter((p) => p.propertyId !== featured.propertyId) : petFiltered;
  others = others.filter((p) =>
    (!poolOnly || hasPool(p)) &&
    (!fencedParkingOnly || hasFencedParking(p)) &&
    (locationFilter === 'all' || locationBucket(p.slug) === locationFilter));
  // With no explicit sort, smallest homes lead so a couple searching for two
  // sees the right-sized homes first. Array.sort is stable, so homes with the
  // same capacity keep the server's order.
  others = sortProperties(others, sortOption ?? 'size_asc');

  const anyRefineActive = poolOnly || fencedParkingOnly || locationFilter !== 'all';
  const visibleCount = (featured ? 1 : 0) + others.length;

  // Facet visibility is judged against the full result set for these dates,
  // not the already-filtered `others` — a facet already switched on stays
  // offered even if it alone would now zero out the list (the empty state
  // below has its own "Clear filters" escape hatch for that). The pet toggle
  // is exempt: it declares a persistent guest need rather than refining
  // today's homes, and a search where nothing free happens to be pet-friendly
  // is exactly the case where a guest travelling with a pet most needs to
  // find that out (see petFilterEmptyBody below) — hiding the toggle there
  // would hide the one control that tells them.
  const showPoolFilter = poolOnly || result.properties.some(hasPool);
  const showFencedParkingFilter = fencedParkingOnly || result.properties.some(hasFencedParking);
  const showLocationFilter = locationFilter !== 'all' || new Set(result.properties.map((p) => locationBucket(p.slug))).size > 1;
  const showSortFilter = sortOption !== null || result.properties.length > 1;

  // No home is available for these dates at all — filtering is moot, so skip the
  // bar and send the guest back to their dates.
  if (!hasAvailability) {
    return (<>{featuredNotBookable && featuredSlug && <FeaturedNotBookableNotice slug={featuredSlug} strings={strings} />}<section className="booking-results-empty" aria-live="polite"><h2>{strings.noResultsTitle}</h2><p>{strings.noResultsBody}</p><NearbyStays arrivalDate={result.arrivalDate} departureDate={result.departureDate} guests={result.guests} language={language} strings={strings} onSelect={onSelectNearbyStay} /><WarningList warnings={warnings} strings={strings} /></section></>);
  }

  const filterBar = (
    <ResultsFilterBar
      strings={strings}
      nonRefundable={nonRefundable} onNonRefundableChange={onNonRefundableChange}
      withPet={withPet} onWithPetChange={onWithPetChange}
      poolOnly={poolOnly} fencedParkingOnly={fencedParkingOnly} locationFilter={locationFilter} sortOption={sortOption}
      onPoolChange={onPoolChange} onFencedParkingChange={onFencedParkingChange} onLocationChange={onLocationChange} onSortChange={onSortChange}
      showLocationFilter={showLocationFilter} showPoolFilter={showPoolFilter} showFencedParkingFilter={showFencedParkingFilter} showSortFilter={showSortFilter}
    />
  );

  return (
    <section className="booking-results" aria-live="polite" aria-labelledby="booking-results-title">
      <div className="booking-results-summary"><div><p className="booking-results-kicker">{strings.resultCount(visibleCount)}</p><h2 id="booking-results-title">{strings.resultsTitle}</h2>{withPet && hiddenByPetFilter > 0 && <p className="booking-results-pet-note"><FontAwesomeIcon icon={faPaw} /> {strings.petFilterHidden(hiddenByPetFilter)}</p>}</div><p className="booking-quote-expiry">{strings.quoteExpires}: {formatDateTime(result.quoteExpiresAt, language)}</p></div>

      {filterBar}

      {visibleCount === 0 ? (
        // Everything on screen was narrowed out. A pet-only dead end has its own
        // way out (different dates); the amenity/location filters are clearable
        // right here.
        (withPet && !anyRefineActive) ? (
          <section className="booking-results-empty" aria-live="polite">
            <h2>{strings.petFilterEmptyTitle}</h2>
            <p>{strings.petFilterEmptyBody}</p>
          </section>
        ) : (
          <section className="booking-results-empty" aria-live="polite">
            <h2>{strings.filtersEmptyTitle}</h2>
            <p>{strings.filtersEmptyBody}</p>
            <Button variant="outline-secondary" size="sm" className="booking-filters-clear" onClick={onClearFilters}>{strings.clearFilters}</Button>
          </section>
        )
      ) : (
        <>
          {featured && (
            <div className="booking-results-featured">
              <h3 className="booking-results-section-title">{strings.featuredTitle}</h3>
              <Row className="booking-results-grid g-4">
                <Col className="booking-results-col" md={8} xl={6}>
                  <BookingPropertyCard property={featured} strings={strings} language={language} nonRefundable={nonRefundable} onBook={onBook} isSelectedForCheckout={selectedPropertyId === featured.propertyId} isFeatured offersCard={offersCard} stay={stay} />
                </Col>
              </Row>
            </div>
          )}

          {featuredMissing && (featuredNotBookable && featuredSlug ? (
            <FeaturedNotBookableNotice slug={featuredSlug} strings={strings} />
          ) : (
            <div className="booking-results-featured-missing" role="status">
              <p className="booking-results-featured-missing__title">{featuredHiddenByPetFilter ? strings.featuredNotPetFriendly(featuredName) : strings.featuredUnavailable(featuredName)}</p>
              <p className="booking-results-featured-missing__body">{featuredHiddenByPetFilter ? strings.featuredNotPetFriendlyBody : strings.featuredUnavailableBody}</p>
            </div>
          ))}

          {others.length > 0 && (
            <>
              {(featured || featuredMissing) && (
                <div className="booking-results-section">
                  <h3 className="booking-results-section-title">{strings.otherHomesTitle}</h3>
                  <p className="booking-results-section-count">{strings.otherHomesCount(others.length)}</p>
                </div>
              )}
              <Row className="booking-results-grid g-4">
                {others.map((property) => (<Col className="booking-results-col" key={property.propertyId} md={6} xl={4}><BookingPropertyCard property={property} strings={strings} language={language} nonRefundable={nonRefundable} onBook={onBook} isSelectedForCheckout={selectedPropertyId === property.propertyId} offersCard={offersCard} stay={stay} /></Col>))}
              </Row>
            </>
          )}

          <PriceEstimateNote strings={strings} language={language} chargedInDollars={false} />

          {/* Homes filtered out by Smoobu are explained after the available ones,
              so a restriction on a home the guest cannot book never overshadows
              the homes they can. */}
          <WarningList warnings={warnings} strings={strings} title={strings.excludedHomesTitle} />
        </>
      )}
    </section>
  );
};

/**
 * The `src` param is attacker-controllable and lands in an analytics property,
 * so it is an allowlist rather than a format check — anything else would let a
 * crafted link mint unlimited distinct values and wreck the funnel breakdown.
 */
const WIDGET_SEARCH_SOURCES = ['widget_hero', 'widget_sidebar', 'widget_blog'] as const;

function sanitiseSearchSource(value: string | null): string | undefined {
  const trimmed = value?.trim() ?? '';
  return (WIDGET_SEARCH_SOURCES as readonly string[]).includes(trimmed) ? trimmed : undefined;
}

/** Slugs come from the URL, so they are constrained to the shape our routes use. */
function sanitiseSlug(value: string | null): string | null {
  const trimmed = value?.trim() ?? '';
  return /^[A-Za-z]{2,24}$/.test(trimmed) ? trimmed : null;
}

/**
 * The home the guest came from has been taken off the market (deleted in
 * Smoobu). Same look as the "not free for these dates" note, different words:
 * other dates would not help.
 */
const FeaturedNotBookableNotice = ({ slug, strings }: { slug: string; strings: BookingStrings }) => (
  <div className="booking-results-featured-missing booking-results-featured-missing--not-bookable" role="status">
    <p className="booking-results-featured-missing__title">{strings.featuredNotBookable(displayNameForSlug(slug, []))}</p>
    <p className="booking-results-featured-missing__body">{strings.featuredNotBookableBody}</p>
  </div>
);

/**
 * Prefers the name the server sent. A home that is taken never appears in the
 * results, so its name comes from the local catalog mirror instead of leaking
 * the bare route slug into a sentence shown to the guest.
 */
function displayNameForSlug(slug: string, properties: BookingAvailableProperty[]): string {
  const fromResults = properties.find((p) => p.slug.toLowerCase() === slug.toLowerCase())?.name;
  if (fromResults) return fromResults;

  const key = Object.keys(PROPERTY_DISPLAY_NAMES).find((k) => k.toLowerCase() === slug.toLowerCase());
  return key ? PROPERTY_DISPLAY_NAMES[key] : slug;
}

/** With a `title` the list reads as a footnote under the results; without one it
 *  carries the empty-state explanation on its own. */
const WarningList = ({ warnings, strings, title }: { warnings: WarningStringKey[]; strings: BookingStrings; title?: string }) => {
  if (warnings.length === 0) return null;
  const items = <ul className="booking-warning-list">{Array.from(new Set(warnings)).map((w) => <li key={w}>{strings[w]}</li>)}</ul>;
  if (!title) return items;
  return (
    <aside className="booking-excluded-note">
      <h3 className="booking-excluded-note__title">{title}</h3>
      {items}
    </aside>
  );
};

// BookingPropertyCard
interface CardStay { arrivalDate: string; departureDate: string; guests: number; nonRefundable: boolean; withPet: boolean }

const BookingPropertyCard = ({ property, strings, language, nonRefundable, onBook, isSelectedForCheckout, isFeatured = false, offersCard = false, stay }: { property: BookingAvailableProperty; strings: BookingStrings; language: BookingLanguage; nonRefundable: boolean; onBook: (p: BookingAvailableProperty) => void; isSelectedForCheckout: boolean; isFeatured?: boolean; offersCard?: boolean; stay?: CardStay }) => {
  // The listing gets the stay in its URL and offers it with a Book button that
  // leads straight back into checkout, so the guest never searches again.
  const listingUrl = stay ? datedListingUrl(buildListingUrl(property.slug, language), stay) : buildListingUrl(property.slug, language);
  const titleId = `booking-result-title-${property.propertyId}`;
  const canCreatePayPalHold = property.actions?.canCreatePayPalHold !== false;
  const canUseManualDeposit = property.actions?.canUseManualDepositHandoff !== false;
  const [amenitiesExpanded, setAmenitiesExpanded] = React.useState(false);
  const visibleAmenities = property.amenities.slice(0, 5);
  // The listing opens in a new tab, so the listing page itself never gets a
  // chance to report the view back to this session — fire view_item / ViewContent
  // from the click instead.
  const handleListingOpen = () => {
    if (stay && property.price) {
      saveStayQuote({ slug: property.slug, arrivalDate: stay.arrivalDate, departureDate: stay.departureDate, guests: stay.guests, nonRefundable: stay.nonRefundable, totalCents: resolveDisplayPrice(property.price, strings, { nonRefundablePreview: stay.nonRefundable }).finalCents, currency: property.price.currency });
    }
    trackPropertyViewed({
      property_id: property.propertyId,
      property_slug: property.slug,
      property_name: property.name,
      price_cents: property.price?.totalAmountCents ?? null,
      currency: property.price?.currency ?? null,
      language,
    });
  };
  const galleryImages = React.useMemo(() => getPropertyGalleryImages(property, language), [property, language]);
  const hasMultiplePhotos = galleryImages.length > 1;
  const galleryTrackRef = React.useRef<HTMLDivElement>(null);
  const [activePhoto, setActivePhoto] = React.useState(0);
  const scrollToPhoto = (index: number) => {
    const track = galleryTrackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(index, galleryImages.length - 1));
    track.scrollTo({ left: clamped * track.clientWidth, behavior: 'smooth' });
  };
  const handleGalleryScroll: React.UIEventHandler<HTMLDivElement> = (e) => {
    const track = e.currentTarget;
    if (track.clientWidth === 0) return;
    setActivePhoto(Math.round(track.scrollLeft / track.clientWidth));
  };
  return (
    <article className={`booking-result-card${isFeatured ? ' booking-result-card--featured' : ''}`} aria-labelledby={titleId}>
      <div className="booking-result-card__media-frame">
        <div className="booking-result-card__gallery" ref={galleryTrackRef} onScroll={handleGalleryScroll} role="group" aria-label={`${property.name}: ${strings.photoOf(activePhoto + 1, galleryImages.length)}`}>
          {galleryImages.map((image, index) => (
            <a
              key={`${property.propertyId}-photo-${index}`}
              className="booking-result-card__media"
              href={listingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleListingOpen}
              aria-label={`${strings.viewListing}: ${property.name}`}
              tabIndex={index === activePhoto ? 0 : -1}
            >
              <img src={image.imageLink} alt={image.roomType || property.name} loading={isFeatured && index === 0 ? 'eager' : 'lazy'} />
              <span className="booking-result-card__media-hover" aria-hidden="true">{strings.viewListing}</span>
            </a>
          ))}
        </div>
        {hasMultiplePhotos && (
          <>
            <button type="button" className="booking-result-card__gallery-nav booking-result-card__gallery-nav--prev" onClick={() => scrollToPhoto(activePhoto - 1)} disabled={activePhoto === 0} aria-label={strings.previousPhoto}>
              <FontAwesomeIcon icon={faChevronLeft} />
            </button>
            <button type="button" className="booking-result-card__gallery-nav booking-result-card__gallery-nav--next" onClick={() => scrollToPhoto(activePhoto + 1)} disabled={activePhoto === galleryImages.length - 1} aria-label={strings.nextPhoto}>
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
            <div className="booking-result-card__gallery-dots" aria-hidden="true">
              {galleryImages.map((_, index) => (
                <span key={`${property.propertyId}-dot-${index}`} className={`booking-result-card__gallery-dot${index === activePhoto ? ' booking-result-card__gallery-dot--active' : ''}`} />
              ))}
            </div>
          </>
        )}
        <span className="booking-result-card__status">{strings.available}</span>
      </div>
      <div className="booking-result-card__content">
        <h3 className="booking-result-card__content-title" id={titleId}>{property.name}</h3>
        <p className="booking-result-card__location"><FontAwesomeIcon icon={faLocationDot} /> {getPropertyLocation(property.slug, strings)}</p>
        <div className="booking-result-card__heading"><p className="booking-result-card__guest-badge"><FontAwesomeIcon icon={faUser} /> {strings.sleeps(property.guestCapacity)}</p></div>
        <ul className={`booking-result-card__amenities${amenitiesExpanded ? ' booking-result-card__amenities--expanded' : ''}`} aria-label={strings.amenitiesLabel(property.name)}>
          {visibleAmenities.map((a) => (
            <li key={`${property.propertyId}-${a.code}`} title={a.label}>
              <FontAwesomeIcon icon={amenityIcons[a.code] ?? faWifi} />
              <span>{a.label}</span>
            </li>
          ))}
          <li className="booking-result-card__amenities-toggle">
            <button type="button" aria-expanded={amenitiesExpanded} aria-label={amenitiesExpanded ? strings.amenitiesLabel(property.name) : strings.amenitiesLabel(property.name)} onClick={() => setAmenitiesExpanded((v) => !v)}>
              <FontAwesomeIcon icon={faPlus} />
            </button>
          </li>
        </ul>
        {property.price && <PropertyPrice price={property.price} strings={strings} language={language} nonRefundable={nonRefundable} />}
        {/* One "Book" button per home; the guest picks how to pay in checkout,
            after their details, where bank transfer / SINPE is listed first
            and marked recommended (#334's nudge, moved off the grid). "View
            listing" stays a plain link: it opens the gallery, it books nothing. */}
        <a className="booking-result-card__link" href={listingUrl} target="_blank" rel="noopener noreferrer" onClick={handleListingOpen}>{strings.viewListing}</a>
        {(canCreatePayPalHold || canUseManualDeposit) && <>
          <Button className="booking-result-card__book-button" type="button" variant="primary" aria-pressed={isSelectedForCheckout} onClick={() => onBook(property)}>{strings.bookButton}</Button>
          <p className="booking-result-card__pays-with">{!canCreatePayPalHold ? strings.methodSinpe : !canUseManualDeposit ? (offersCard ? strings.paymentMethodCard : strings.paymentMethodPayPal) : offersCard ? strings.paysWithLineCard : strings.paysWithLine}</p>
        </>}
      </div>
    </article>
  );
};

/**
 * Whether cancelling in time still gives this stay its money back. Mirrors the
 * server's cancellationPolicy.ts (flexible rate, 24 hours before the 15:00 Costa
 * Rica check-in) and the booking terms, where the first 28 nights of a longer
 * stay are non-refundable. Gates every "no cost" / "full refund" line.
 */
export function isRefundableStay(stay: { arrivalDate: string; departureDate: string }, nonRefundable: boolean, nowMs: number = Date.now()): boolean {
  const nights = (Date.parse(stay.departureDate) - Date.parse(stay.arrivalDate)) / 86400000;
  const deadline = Date.parse(`${stay.arrivalDate}T21:00:00Z`) - 86400000;
  return !nonRefundable && nights <= 28 && nowMs < deadline;
}

/**
 * Guest details form shared by the PayPal and deposit checkouts. Both collect
 * exactly the same information — the difference is only what happens after
 * submit — so the fields live in one place.
 *
 * `idPrefix` keeps control ids unique when more than one instance is mounted.
 */
const GuestDetailsFields = ({ idPrefix, form, fieldErrors, strings, language, refundable, onChange }: { idPrefix: string; /** See isRefundableStay. */ refundable: boolean; form: PayPalHoldFormState; fieldErrors: Record<string, string>; strings: BookingStrings; language: BookingLanguage; onChange: (u: Partial<PayPalHoldFormState>) => void }) => (
  <Row className="g-3">
    <Col md={6}><Form.Group controlId={`${idPrefix}FirstName`}><Form.Label>{strings.firstName}</Form.Label><Form.Control value={form.firstName} isInvalid={Boolean(fieldErrors.firstName)} onChange={(e) => onChange({ firstName: e.target.value })} /><Form.Control.Feedback type="invalid">{fieldErrors.firstName}</Form.Control.Feedback></Form.Group></Col>
    <Col md={6}><Form.Group controlId={`${idPrefix}LastName`}><Form.Label>{strings.lastName}</Form.Label><Form.Control value={form.lastName} isInvalid={Boolean(fieldErrors.lastName)} onChange={(e) => onChange({ lastName: e.target.value })} /><Form.Control.Feedback type="invalid">{fieldErrors.lastName}</Form.Control.Feedback></Form.Group></Col>
    <Col md={6}><Form.Group controlId={`${idPrefix}Email`}><Form.Label>{strings.email}</Form.Label><Form.Control type="email" value={form.email} isInvalid={Boolean(fieldErrors.email)} onChange={(e) => onChange({ email: e.target.value })} /><Form.Control.Feedback type="invalid">{fieldErrors.email}</Form.Control.Feedback></Form.Group></Col>
    <Col md={6}><Form.Group controlId={`${idPrefix}Phone`}><Form.Label>{strings.phone}</Form.Label><Form.Control type="tel" autoComplete="tel" inputMode="tel" placeholder={PHONE_PLACEHOLDER[language]} value={form.phone} isInvalid={Boolean(fieldErrors.phone)} onChange={(e) => onChange({ phone: e.target.value })} /><Form.Control.Feedback type="invalid">{fieldErrors.phone}</Form.Control.Feedback></Form.Group></Col>
    <Col md={6}><Form.Group controlId={`${idPrefix}Country`}><Form.Label>{strings.country}</Form.Label><Form.Control value={form.country} onChange={(e) => onChange({ country: e.target.value })} /></Form.Group></Col>
    <Col md={6}><Form.Group controlId={`${idPrefix}PortalPassword`}><Form.Label>{strings.portalPassword}</Form.Label><Form.Control type="password" autoComplete="new-password" value={form.portalPassword} isInvalid={Boolean(fieldErrors.portalPassword)} onChange={(e) => onChange({ portalPassword: e.target.value })} /><Form.Text>{strings.portalPasswordHelp}</Form.Text><Form.Control.Feedback type="invalid">{fieldErrors.portalPassword}</Form.Control.Feedback></Form.Group></Col>
    <Col xs={12}><Form.Group controlId={`${idPrefix}Message`}><Form.Label>{strings.specialRequests}</Form.Label><Form.Control as="textarea" rows={3} value={form.message} onChange={(e) => onChange({ message: e.target.value })} /></Form.Group></Col>
    <Col xs={12}>
      <Form.Check id={`${idPrefix}TermsAccepted`} label={strings.termsAccepted} checked={form.termsAccepted} isInvalid={Boolean(fieldErrors.termsAccepted)} feedback={fieldErrors.termsAccepted} feedbackType="invalid" onChange={(e) => onChange({ termsAccepted: e.target.checked })} />
      <a href={BOOKING_TERMS_URL} target="_blank" rel="noopener noreferrer" className="booking-terms-link">{strings.termsLinkLabel}</a>
      <p className="booking-terms-note">{strings.termsServiceFees}{refundable && <> {strings.termsCancelCost}</>}</p>
    </Col>
  </Row>
);

// PayPalCheckoutPanel: the checkout step for every method. Before the hold
// it is the guest-details form plus the choice of how to pay; once a card or
// PayPal hold exists it is the "continue to payment" step. A bank transfer /
// SINPE hold moves on to DepositCheckoutPanel instead.
const methodTitle = (method: CheckoutMethod, strings: BookingStrings): string => method === 'manual_deposit' ? strings.manualDepositTitle : method === 'tilopay' ? strings.cardTitle : method === 'tilopay_installments' ? strings.installmentsTitle : strings.paypalTitle;
const methodLabel = (method: CheckoutMethod, strings: BookingStrings): string => method === 'manual_deposit' ? strings.methodSinpe : method === 'tilopay' ? strings.paymentMethodCard : method === 'tilopay_installments' ? strings.methodInstallments : strings.paymentMethodPayPal;
const methodHelp = (method: CheckoutMethod, strings: BookingStrings): string => method === 'manual_deposit' ? strings.methodSinpeHelp : method === 'tilopay' ? strings.paymentMethodCardHelp : method === 'tilopay_installments' ? strings.methodInstallmentsHelp : strings.paypalDescription;

/** The copy with every "Tilopay" shown as its logo; the alt text keeps the sentence whole for screen readers. */
const withTilopayLogo = (text: string): React.ReactNode =>
  text.split('Tilopay').map((part, i) => <React.Fragment key={i}>{i > 0 && <img className="booking-tilopay-logo" src={tilopayLogo} alt="Tilopay" />}{part}</React.Fragment>);

const cardLogos = [{ src: visaLogo, alt: 'Visa' }, { src: mastercardLogo, alt: 'Mastercard' }, { src: amexLogo, alt: 'American Express' }];
/** Logos beside each way to pay. SINPE has no official logo file, so bank transfer gets plain icons.
 * Minicuotas gets its own tag, not the card logos, so it can't be taken for the normal card option. */
const MethodMarks = ({ method }: { method: CheckoutMethod }) => (
  <span className="booking-checkout-panel__method-marks">
    {method === 'manual_deposit'
      ? [faBuildingColumns, faMobileScreen].map((icon) => <span key={icon.iconName} className="booking-checkout-panel__method-mark-icon"><FontAwesomeIcon icon={icon} /></span>)
      : method === 'tilopay_installments'
      ? <span className="booking-checkout-panel__minicuotas" dir="ltr" aria-hidden="true"><span>Minicuotas</span><span>BAC</span></span>
      : (method === 'paypal' ? [{ src: paypalLogo, alt: '' }] : cardLogos).map(({ src, alt }) => <img key={src} src={src} alt={alt} width={33} height={21} />)}
  </span>
);

const BillingAddressFields = ({ form, fieldErrors, strings, language, onChange }: { form: PayPalHoldFormState; fieldErrors: Record<string, string>; strings: BookingStrings; language: BookingLanguage; onChange: (u: Partial<PayPalHoldFormState>) => void }) => {
  const text = (field: 'billingStreet' | 'billingCity' | 'billingRegion' | 'billingPostalCode', autoComplete: string, maxLength: number) => (
    <Form.Group controlId={field}><Form.Label>{strings[field]}</Form.Label><Form.Control autoComplete={`billing ${autoComplete}`} maxLength={maxLength} value={form[field]} isInvalid={Boolean(fieldErrors[field])} onChange={(e) => onChange({ [field]: e.target.value })} /><Form.Control.Feedback type="invalid">{fieldErrors[field]}</Form.Control.Feedback></Form.Group>
  );
  return (
    <div className="booking-billing-address" role="group" aria-labelledby="billingAddressTitle">
      <strong id="billingAddressTitle">{strings.billingAddressTitle}</strong><small>{strings.billingAddressHelp}</small>
      <Row className="g-2">
        <Col xs={12}><Form.Group controlId="billingCountry"><Form.Label>{strings.country}</Form.Label><Form.Select autoComplete="billing country" value={billingCountryOf(form, language)} isInvalid={Boolean(fieldErrors.billingCountry)} onChange={(e) => onChange({ billingCountry: e.target.value })}><option value="" />{countryOptions(language).map(({ code, name }) => <option key={code} value={code}>{name}</option>)}</Form.Select><Form.Control.Feedback type="invalid">{fieldErrors.billingCountry}</Form.Control.Feedback></Form.Group></Col>
        <Col xs={12}>{text('billingStreet', 'street-address', 200)}</Col>
        <Col xs={12} sm={6}>{text('billingCity', 'address-level2', 100)}</Col>
        <Col xs={12} sm={6}>{text('billingRegion', 'address-level1', 100)}</Col>
        <Col xs={12}>{text('billingPostalCode', 'postal-code', 20)}</Col>
      </Row>
    </div>
  );
};

/**
 * A card or PayPal hold whose time ran out. The one next step is booking the
 * same dates again, unless money may have reached us: then it is staff.
 */
const ExpiredHoldPanel = ({ payment, error, reservationPublicId, strings, language, isRebooking, onRebook }: { payment: ExpiredHoldPayment; error: string | null; reservationPublicId: string; strings: BookingStrings; language: BookingLanguage; isRebooking: boolean; onRebook: () => void }) => {
  const paidMessage = payment === 'paid_too_late' ? strings.cardPaidTooLate : payment === 'not_verified' ? strings.cardNotVerified : null;
  return (
    <div className="booking-checkout-panel__hold" aria-live="polite">
      <h3>{strings.holdExpiredTitle}</h3>
      {payment === 'checking' ? (
        <p role="status"><Spinner animation="border" size="sm" /> {strings.cardReturnProcessing}</p>
      ) : paidMessage ? (
        <WizardAlert message={paidMessage} strings={strings} language={language} className="booking-checkout-panel__notice" />
      ) : (
        <>
          <p>{payment === 'unpaid' && <><strong>{strings.holdExpiredNotCharged}</strong>{' '}</>}{strings.holdExpiredBody}</p>
          <WizardAlert message={error} strings={strings} language={language} className="booking-checkout-panel__notice" />
          <div className="booking-checkout-panel__actions"><RebookButton strings={strings} isRebooking={isRebooking} onClick={onRebook} /></div>
        </>
      )}
      <p className="booking-checkout-panel__reservation">{strings.reservationId}: <strong>{reservationPublicId}</strong></p>
    </div>
  );
};

const RebookButton = ({ strings, isRebooking, onClick }: { strings: BookingStrings; isRebooking: boolean; onClick: () => void }) => (
  <Button className="booking-search-submit" type="button" disabled={isRebooking} onClick={onClick}>{isRebooking ? <><Spinner animation="border" size="sm" /> {strings.searching}</> : strings.rebookSameDates}</Button>
);

const PayPalCheckoutPanel = ({ result, property, strings, language, withPet, nonRefundable, form, fieldErrors, holdError, holdResponse, paypalOrderError, isCreatingHold, isCreatingPayPalOrder, onChange, onSubmit, onCreatePayPalOrder, holdCaptchaRequired, onBack, methods, method, onMethodChange, onChangeMethod, onRebook, expiredPayment, isReleasingHold = false }: { result: BookingSearchResponse; property: BookingAvailableProperty; strings: BookingStrings; language: BookingLanguage; withPet: boolean; nonRefundable: boolean; form: PayPalHoldFormState; fieldErrors: Record<string, string>; holdError: string | null; holdResponse: PayPalHoldResponse | null; paypalOrderError: string | null; isCreatingHold: boolean; isCreatingPayPalOrder: boolean; onChange: (u: Partial<PayPalHoldFormState>) => void; onSubmit: (e: React.FormEvent) => void; onCreatePayPalOrder: () => void; holdCaptchaRequired: boolean; onBack: () => void; methods: CheckoutMethod[]; method: CheckoutMethod | null; onMethodChange: (m: CheckoutMethod) => void; onChangeMethod: () => void; onRebook: () => void; /** Set once the hold's time ran out. */ expiredPayment: ExpiredHoldPayment | null; isReleasingHold?: boolean }) => {
  const price = property.price ?? holdResponse?.booking.price;
  const selected = effectiveCheckoutMethod(method, methods);
  const refundable = isRefundableStay(result, nonRefundable);
  // Once the hold exists its method is fixed; before that, the guest's pick.
  const activeMethod: CheckoutMethod | null = holdResponse
    ? (holdResponse.booking.payment.method === 'tilopay' ? (method === 'tilopay_installments' ? 'tilopay_installments' : 'tilopay') : 'paypal')
    : selected;
  const isCard = activeMethod === 'tilopay' || activeMethod === 'tilopay_installments';
  const busy = isCreatingPayPalOrder || isReleasingHold;
  return (
    <section className="booking-checkout-panel" aria-labelledby="booking-checkout-title">
      <Button type="button" variant="link" className="booking-wizard-back" onClick={onBack} disabled={isReleasingHold}><FontAwesomeIcon icon={faArrowLeft} /> {strings.backToResults}</Button>
      <div className="booking-checkout-panel__header">{activeMethod && <p className="booking-results-kicker">{methodTitle(activeMethod, strings)}</p>}<h2 id="booking-checkout-title">{strings.checkoutTitle}</h2>{holdResponse && !expiredPayment && <p>{isCard ? withTilopayLogo(strings.cardDescription) : strings.paypalDescription}</p>}</div>
      <div className="booking-checkout-panel__summary" aria-label={strings.checkoutSummary}>
        <div><span>{strings.depositContextTitle}</span><strong>{property.name}</strong><small>{strings.depositDates(formatDate(result.arrivalDate, language), formatDate(result.departureDate, language))}</small></div>
        {price && <CheckoutPrice price={price} strings={strings} language={language} nonRefundablePreview={nonRefundable} finalOverrideCents={holdResponse?.booking.price?.totalAmountCents} />}
        {withPet && <div><span>{strings.petSummaryLabel}</span><strong><FontAwesomeIcon icon={faPaw} /> {strings.petSummaryValue}</strong></div>}
      </div>
      <PriceEstimateNote strings={strings} language={language} chargedInDollars={activeMethod !== 'manual_deposit'} />
      <WizardAlert message={holdError} strings={strings} language={language} className="booking-search-alert" />
      {holdResponse && expiredPayment ? (
        <ExpiredHoldPanel payment={expiredPayment} error={paypalOrderError} reservationPublicId={holdResponse.booking.reservationPublicId} strings={strings} language={language} isRebooking={isReleasingHold} onRebook={onRebook} />
      ) : holdResponse ? (
        <div className="booking-checkout-panel__hold" aria-live="polite">
          <h3>{strings.holdActiveTitle}</h3><p>{isCard ? strings.cardHoldActiveBody : strings.holdActiveBody}</p>
          <div className="booking-checkout-panel__timer"><span>{strings.holdExpiring}</span><HoldCountdown expiresAt={holdResponse.booking.hold.expiresAt} /><small>{strings.holdExpiresAt(formatDateTime(holdResponse.booking.hold.expiresAt, language))}</small></div>
          <p className="booking-checkout-panel__reservation">{strings.reservationId}: <strong>{holdResponse.booking.reservationPublicId}</strong></p>
          <WizardAlert message={paypalOrderError} strings={strings} language={language} className="booking-checkout-panel__notice" />
          <div className="booking-checkout-panel__actions"><Button className="booking-search-submit" type="button" disabled={busy} onClick={() => onCreatePayPalOrder()}>{isCreatingPayPalOrder ? <><Spinner animation="border" size="sm" /> {isCard ? strings.creatingCardPayment : strings.creatingPayPalOrder}</> : strings.continueToPayment}</Button></div>
          <ChangeMethodButton strings={strings} isReleasing={isReleasingHold} disabled={busy} onClick={onChangeMethod} />
        </div>
      ) : (
        <Form className="booking-checkout-panel__form" onSubmit={onSubmit} noValidate>
          <h3>{strings.guestDetails}</h3>
          <GuestDetailsFields idPrefix="paypalHold" form={form} fieldErrors={fieldErrors} strings={strings} language={language} refundable={refundable} onChange={onChange} />
          {methods.length > 0 && (
            <fieldset className="booking-checkout-panel__method">
              <legend>{strings.paymentMethodLabel}</legend>
              {methods.map((option) => (
                <div key={option} className={`booking-checkout-panel__method-option${selected === option ? ' booking-checkout-panel__method-option--selected' : ''}`}>
                  <div className="booking-checkout-panel__method-head">
                  <Form.Check type="radio" id={`checkoutMethod-${option}`} name="checkoutMethod" checked={selected === option} isInvalid={Boolean(fieldErrors.paymentMethod)} onChange={() => onMethodChange(option)}
                    label={<>{methodLabel(option, strings)}{option === 'manual_deposit' && methods.length > 1 && <span className="booking-checkout-panel__method-badge">{strings.recommendedBadge}</span>}</>} />
                  <MethodMarks method={option} />
                  </div>
                  <Form.Text>{option !== 'manual_deposit' && <FontAwesomeIcon icon={faLock} className="booking-checkout-panel__lock" />}{withTilopayLogo(methodHelp(option, strings))}</Form.Text>
                  {option === 'manual_deposit' && refundable && <p className="booking-checkout-panel__method-guarantee">{strings.methodSinpeGuarantee}</p>}
                  {selected === option && isTilopayMethod(option) && <BillingAddressFields form={form} fieldErrors={fieldErrors} strings={strings} language={language} onChange={onChange} />}
                </div>
              ))}
              {fieldErrors.paymentMethod && <div className="invalid-feedback d-block" role="alert">{fieldErrors.paymentMethod}</div>}
            </fieldset>
          )}
          {holdCaptchaRequired && <div className="booking-captcha-widget" aria-live="polite"><Spinner animation="border" size="sm" /> {strings.searching}</div>}
          <div className="booking-checkout-panel__actions"><Button type="submit" className="booking-search-submit" disabled={isCreatingHold || holdCaptchaRequired}>{isCreatingHold ? <><Spinner animation="border" size="sm" /> {strings.creatingHold}</> : selected === 'manual_deposit' ? strings.depositReserveDates : strings.continueToPayment}</Button></div>
          <p className="booking-checkout-panel__secure"><FontAwesomeIcon icon={faLock} /> {strings.securePaymentNote}</p>
        </Form>
      )}
      <div className="booking-checkout-panel__contacts">
        <h3>{strings.needHelp}</h3>
        <div className="booking-checkout-panel__contacts-grid">
          <a className="booking-checkout-panel__contact" href="https://wa.me/50684632276" target="_blank" rel="noopener noreferrer" onClick={() => trackContactWhatsappClicked({ location: 'booking_checkout_paypal', property_id: property.propertyId, property_slug: property.slug, language })}><span>{strings.contactByWhatsapp}</span><strong>+506 8463 2276</strong></a>
          <a className="booking-checkout-panel__contact" href="mailto:reservas.kalawala@gmail.com"><span>{strings.contactByEmail}</span><strong>reservas.kalawala@gmail.com</strong></a>
        </div>
      </div>
    </section>
  );
};

/** Lets go of the unpaid hold and goes back to choosing how to pay. */
const ChangeMethodButton = ({ strings, isReleasing, disabled, onClick }: { strings: BookingStrings; isReleasing: boolean; disabled: boolean; onClick: () => void }) => (
  <div className="booking-checkout-panel__change-method">
    <Button type="button" variant="link" disabled={disabled} onClick={onClick}>{isReleasing ? <><Spinner animation="border" size="sm" /> {strings.changeMethod}</> : strings.changeMethod}</Button>
  </div>
);

/**
 * The bank transfer / SINPE deadline. Before the receipt is in, the guest is
 * asked to send it within an hour of holding the dates (shown only: the hold
 * itself lasts its full window). After that hour, or once the receipt is
 * uploaded, the real hold time shows.
 */
const RECEIPT_WINDOW_MS = 60 * 60 * 1000;
const DepositDeadline = ({ hold, receiptUploaded, strings, language }: { hold: { createdAt?: string; expiresAt: string }; receiptUploaded: boolean; strings: BookingStrings; language: BookingLanguage }) => {
  const [nowMs, setNowMs] = React.useState(() => Date.now());
  React.useEffect(() => { const id = window.setInterval(() => setNowMs(Date.now()), 1000); return () => window.clearInterval(id); }, []);
  const expiresMs = Date.parse(hold.expiresAt);
  const createdMs = hold.createdAt ? Date.parse(hold.createdAt) : NaN;
  const receiptDueMs = Number.isFinite(createdMs) && Number.isFinite(expiresMs) ? Math.min(createdMs + RECEIPT_WINDOW_MS, expiresMs) : NaN;
  if (!receiptUploaded && Number.isFinite(receiptDueMs) && receiptDueMs > nowMs) {
    return <div className="booking-checkout-panel__timer"><span>{strings.receiptDeadline}</span><strong>{formatDuration(receiptDueMs - nowMs)}</strong></div>;
  }
  return (
    <div className="booking-checkout-panel__timer">
      <span>{receiptUploaded ? strings.confirmWithin : strings.holdExpiring}</span>
      <strong>{formatDuration(Number.isFinite(expiresMs) ? expiresMs - nowMs : 0)}</strong>
      {!receiptUploaded && <small>{strings.holdExpiresAt(formatDateTime(hold.expiresAt, language))}</small>}
    </div>
  );
};

const HoldCountdown = ({ expiresAt }: { expiresAt: string }) => {
  const [nowMs, setNowMs] = React.useState(() => Date.now());
  const expiresAtMs = Date.parse(expiresAt);
  React.useEffect(() => { const id = window.setInterval(() => setNowMs(Date.now()), 1000); return () => window.clearInterval(id); }, []);
  return <strong>{formatDuration(Number.isFinite(expiresAtMs) ? expiresAtMs - nowMs : 0)}</strong>;
};

const PayPalReturnPanel = ({ strings, language, isProcessing, error, result, isCard = false, onRetry, beforeRetry, isRetrying = false }: { strings: BookingStrings; language: BookingLanguage; isProcessing: boolean; error: string | null; result: PayPalCaptureResponse | null; isCard?: boolean; onRetry?: () => void; beforeRetry?: React.ReactNode; isRetrying?: boolean }) => {
  const propertyName = result?.booking.property?.name;
  return (
    <section className="booking-return-panel" aria-labelledby="booking-return-title" aria-live="polite">
      <p className="booking-results-kicker">{isCard ? strings.cardTitle : strings.paypalTitle}</p><h1 id="booking-return-title">{isCard ? strings.cardReturnTitle : strings.paypalReturnTitle}</h1>
      {isProcessing && <div className="booking-return-panel__status"><Spinner animation="border" role="status" /><div><h2>{isCard ? strings.cardReturnProcessing : strings.paypalReturnProcessing}</h2><p>{isCard ? strings.cardReturnProcessingBody : strings.paypalReturnProcessingBody}</p></div></div>}
      {!isProcessing && <WizardAlert message={error} strings={strings} language={language} className="booking-return-panel__notice" />}
      {!isProcessing && error && onRetry && beforeRetry}
      {!isProcessing && error && onRetry && <div className="booking-checkout-panel__actions"><Button className="booking-search-submit" type="button" disabled={isRetrying} onClick={onRetry}>{isRetrying ? <><Spinner animation="border" size="sm" /> {strings.creatingCardPayment}</> : strings.tryCardAgain}</Button></div>}
      {!isProcessing && result && <div className="booking-return-panel__confirmed"><h2>{strings.confirmationTitle}</h2><p>{strings.paypalReturnSuccessBody}</p><dl><div><dt>{strings.reservationId}</dt><dd>{result.booking.reservationPublicId}</dd></div>{propertyName && <div><dt>{strings.depositContextTitle}</dt><dd>{propertyName}</dd></div>}<div><dt>{strings.status}</dt><dd>{formatPaymentStatus(result.payment.status, strings)}</dd></div><div><dt>{strings.depositDates(formatDate(result.booking.arrivalDate, language), formatDate(result.booking.departureDate, language))}</dt><dd>{strings.depositGuests(result.booking.guests)}</dd></div></dl></div>}
    </section>
  );
};

// BookingConfirmationPanel — with auto-login. Fed by either a PayPal capture
// or a staff-confirmed manual-deposit hold (#331) — both share this booking
// shape, so `kicker` is the only bit that differs by payment method.
type ConfirmedBookingSummary = { booking: { reservationPublicId: string; arrivalDate: string; departureDate: string; guests: number; property?: { name: string } } };
const BookingConfirmationPanel = ({ result, kicker, strings, language, onManageBooking }: { result: ConfirmedBookingSummary | null; kicker: string; strings: BookingStrings; language: BookingLanguage; onManageBooking: (id: string) => void }) => {
  const [isNavigating, setIsNavigating] = React.useState(false);
  if (!result) return (<section className="booking-confirmation-panel" aria-labelledby="booking-confirmation-title"><p className="booking-results-kicker">{kicker}</p><h1 id="booking-confirmation-title">{strings.confirmationTitle}</h1><Alert className="booking-return-panel__notice" variant="warning" role="alert">{strings.confirmationMissing}</Alert></section>);
  const propertyName = result.booking.property?.name ?? strings.notAvailable;
  const handleManageClick = () => { setIsNavigating(true); onManageBooking(result.booking.reservationPublicId); };
  return (
    <section className="booking-confirmation-panel" aria-labelledby="booking-confirmation-title">
      <div className="booking-confirmation-panel__icon"><FontAwesomeIcon icon={faCheck} /></div>
      <p className="booking-results-kicker">{kicker}</p><h1 id="booking-confirmation-title">{strings.confirmationTitle}</h1><p>{strings.confirmationSubtitle}</p>
      <dl className="booking-confirmation-panel__details">
        <div><dt>{strings.reservationId}</dt><dd>{result.booking.reservationPublicId}</dd></div>
        <div><dt>{strings.depositContextTitle}</dt><dd>{propertyName}</dd></div>
        <div><dt>{strings.stayDates}</dt><dd>{strings.depositDates(formatDate(result.booking.arrivalDate, language), formatDate(result.booking.departureDate, language))}</dd></div>
        <div><dt>{strings.guests}</dt><dd>{strings.depositGuests(result.booking.guests)}</dd></div>
        <div><dt>{strings.status}</dt><dd>{strings.paymentConfirmed}</dd></div>
      </dl>
      {hasNoPortalAccess(result.booking.reservationPublicId) ? (
        <p className="booking-confirmation-panel__no-portal">{strings.noPortalAccessNote}</p>
      ) : (
        <Button className="booking-confirmation-panel__manage" type="button" disabled={isNavigating} onClick={handleManageClick}>
          {isNavigating ? <><Spinner animation="border" size="sm" /> {strings.manageBooking}</> : strings.manageBooking}
        </Button>
      )}
    </section>
  );
};

/**
 * Deposit checkout: collects the same guest details as the PayPal path, creates
 * a real hold that takes the dates off sale, then shows where to send the money
 * and lets the guest attach their receipt.
 *
 * This replaces the old contact-only handoff, which told guests to get in touch
 * and reserved nothing.
 */
const DepositCheckoutPanel = ({ result, property, strings, language, withPet, nonRefundable, holdError, holdResponse, receiptState, onUploadReceipt, onBack, onChangeMethod, onRebook, isReleasingHold = false }: { result: BookingSearchResponse; property: BookingAvailableProperty; strings: BookingStrings; language: BookingLanguage; withPet: boolean; nonRefundable: boolean; holdError: string | null; holdResponse: DepositHoldResponse | null; receiptState: DepositReceiptState; onUploadReceipt: (file: File) => void; onBack: () => void; onChangeMethod: () => void; onRebook: () => void; isReleasingHold?: boolean }) => {
  const price = property.price ?? holdResponse?.booking.price;
  const bankInfo = holdResponse?.bankInfo;

  return (
    <section className="booking-checkout-panel booking-deposit-checkout" aria-labelledby="booking-deposit-checkout-title">
      <Button type="button" variant="link" className="booking-wizard-back" onClick={onBack}><FontAwesomeIcon icon={faArrowLeft} /> {strings.backToResults}</Button>
      <div className="booking-checkout-panel__header">
        <p className="booking-results-kicker">{strings.manualDepositTitle}</p>
        <h2 id="booking-deposit-checkout-title">{holdResponse ? strings.depositTitle : strings.checkoutTitle}</h2>
        <p>{holdResponse ? strings.depositInstructions : strings.manualDepositDescription}</p>
      </div>

      <div className="booking-checkout-panel__summary" aria-label={strings.checkoutSummary}>
        <div><span>{strings.depositContextTitle}</span><strong>{property.name}</strong><small>{strings.depositDates(formatDate(result.arrivalDate, language), formatDate(result.departureDate, language))}</small></div>
        {price && <CheckoutPrice price={price} strings={strings} language={language} nonRefundablePreview={nonRefundable} finalOverrideCents={holdResponse?.booking.price?.totalAmountCents} />}
        {withPet && <div><span>{strings.petSummaryLabel}</span><strong><FontAwesomeIcon icon={faPaw} /> {strings.petSummaryValue}</strong></div>}
      </div>

      <PriceEstimateNote strings={strings} language={language} chargedInDollars={false} />

      <WizardAlert message={holdError} strings={strings} language={language} className="booking-search-alert" />

      {holdResponse && holdResponse.booking.status !== 'hold_active' ? (
        <div className="booking-deposit-checkout__resolved" aria-live="polite">
          <Alert variant={holdResponse.booking.status === 'cancelled' ? 'danger' : 'warning'} role="alert">
            <strong>{holdResponse.booking.status === 'cancelled' ? strings.bookingCancelled : strings.bookingExpired}</strong>
            <span>{holdResponse.booking.status === 'cancelled' ? strings.depositRejectedBody : strings.depositExpiredBody}</span>
          </Alert>
          {holdResponse.booking.status !== 'cancelled' && <div className="booking-checkout-panel__actions"><RebookButton strings={strings} isRebooking={isReleasingHold} onClick={onRebook} /></div>}
          <p className="booking-checkout-panel__reservation">{strings.reservationId}: <strong>{holdResponse.booking.reservationPublicId}</strong></p>
        </div>
      ) : holdResponse ? (
        <div className="booking-deposit-checkout__held" aria-live="polite">
          <Alert variant="warning" className="booking-deposit-handoff__notice">
            <strong>{strings.depositNotConfirmedTitle}</strong>
            <span>{strings.depositNotConfirmed}</span>
          </Alert>

          <DepositDeadline hold={holdResponse.booking.hold} receiptUploaded={receiptState.status === 'uploaded'} strings={strings} language={language} />

          <p className="booking-checkout-panel__reservation">{strings.reservationId}: <strong>{holdResponse.booking.reservationPublicId}</strong></p>

          {bankInfo && (
            <div className="booking-deposit-handoff__bank-info">
              <div className="booking-deposit-handoff__bank-card">
                <h3>{strings.depositSinpeTitle}</h3>
                <dl>
                  <dt>{strings.depositSinpePhone}</dt><dd>{bankInfo.sinpePhone}</dd>
                  <dt>{strings.depositSinpeName}</dt><dd>{bankInfo.sinpeName}</dd>
                </dl>
              </div>
              <div className="booking-deposit-handoff__bank-card">
                <h3>{strings.depositBankTitle}</h3>
                <dl>
                  <dt>{strings.depositBankAccountHolder}</dt><dd>{bankInfo.bankAccount.accountHolder}</dd>
                  <dt>{strings.depositBankColones}</dt><dd className="booking-deposit-handoff__iban">{bankInfo.bankAccount.colonesIban}</dd>
                  <dt>{strings.depositBankDolares}</dt><dd className="booking-deposit-handoff__iban">{bankInfo.bankAccount.dolaresIban}</dd>
                </dl>
                {/* The guest is one tap from their banking app here, so the
                    colón figure belongs next to the colón account rather than
                    only in the summary at the top of the page. */}
                <ColonesTransferAmount amountCents={holdResponse.booking.price.totalAmountCents} currency={holdResponse.booking.price.currency} strings={strings} language={language} />
              </div>
            </div>
          )}

          <div className="booking-deposit-checkout__upload">
            <h3>{strings.depositUploadTitle}</h3>
            <p>{strings.depositUploadReceiptNote}</p>
            {receiptState.status === 'uploaded' ? (
              <Alert variant="success" role="status">{strings.depositUploadSuccess}</Alert>
            ) : (
              <>
                <Alert variant="warning" className="booking-deposit-checkout__upload-warning" role="note">{strings.depositUploadWarning}</Alert>
                <Form.Control
                  type="file"
                  accept="image/jpeg,image/png,application/pdf"
                  disabled={receiptState.status === 'uploading'}
                  onChange={(event) => {
                    const file = (event.target as HTMLInputElement).files?.[0];
                    if (file) onUploadReceipt(file);
                  }}
                />
                {receiptState.status === 'uploading' && <p className="booking-deposit-checkout__uploading"><Spinner animation="border" size="sm" /> {strings.depositUploading}</p>}
                {receiptState.status === 'error' && <WizardAlert message={receiptState.message} strings={strings} language={language} />}
              </>
            )}
            <p className="booking-deposit-checkout__staff-note">{strings.depositStaffWillConfirm}</p>
          </div>
          {receiptState.status !== 'uploaded' && receiptState.status !== 'uploading' && <ChangeMethodButton strings={strings} isReleasing={isReleasingHold} disabled={isReleasingHold} onClick={onChangeMethod} />}
        </div>
      ) : null}

      <div className="booking-checkout-panel__contacts">
        <h3>{strings.needHelp}</h3>
        <div className="booking-checkout-panel__contacts-grid">
          <a className="booking-checkout-panel__contact" href="https://wa.me/50684632276" target="_blank" rel="noopener noreferrer" onClick={() => trackContactWhatsappClicked({ location: 'booking_checkout_deposit', property_id: property.propertyId, property_slug: property.slug, language })}><span>{strings.contactByWhatsapp}</span><strong>+506 8463 2276</strong></a>
          <a className="booking-checkout-panel__contact" href="mailto:reservas.kalawala@gmail.com"><span>{strings.contactByEmail}</span><strong>reservas.kalawala@gmail.com</strong></a>
        </div>
      </div>
    </section>
  );
};



/**
 * Resolves what a price should look like on screen: the rack rate to strike
 * through, the amount actually payable, and the badges explaining the gap.
 *
 * Two discounts reach the guest by different routes and can stack. A long-stay
 * discount is already inside the total Smoobu quoted — the backend only tells us
 * what it would have cost without it. The non-refundable 10% is not applied
 * until the hold is created, so up to that point it is a preview computed here;
 * once the server has priced the booking, `finalOverrideCents` replaces the
 * guess with what was actually reserved.
 */
interface DisplayPrice {
  baseCents: number;
  finalCents: number;
  baseNightlyCents: number;
  finalNightlyCents: number;
  labels: string[];
  hasSaving: boolean;
}

function resolveDisplayPrice(
  price: BookingPrice,
  strings: BookingStrings,
  options: { nonRefundablePreview: boolean; finalOverrideCents?: number }
): DisplayPrice {
  const nights = price.nights > 0 ? price.nights : 1;
  const baseCents = price.discount?.baseTotalCents ?? price.totalAmountCents;
  const finalCents =
    options.finalOverrideCents ??
    (options.nonRefundablePreview ? Math.round(price.totalAmountCents * 0.9) : price.totalAmountCents);

  const labels: string[] = [];
  if (price.discount) {
    labels.push(
      price.discount.source === 'long_stay'
        ? strings.longStaySave(price.discount.percentage)
        : strings.codeSave(price.discount.percentage)
    );
  }
  if (options.nonRefundablePreview) {
    labels.push(strings.nonRefundableSave);
  }

  return {
    baseCents,
    finalCents,
    baseNightlyCents: price.discount?.baseNightlyAverageCents ?? price.nightlyAverageCents,
    finalNightlyCents: Math.round(finalCents / nights),
    labels,
    hasSaving: finalCents < baseCents,
  };
}

/**
 * One figure of a price — "≈ ₡378.900" or "$740.00".
 *
 * Only the converted figures carry the "≈"; the dollar figure is what is
 * actually charged. Screen readers get the spelled-out version in place of the
 * glyph, which most announce as nothing at all.
 */
const PriceFigureText = ({ figure, strings }: { figure: PriceFigure; strings: BookingStrings }) =>
  figure.estimate ? (
    <span aria-label={strings.colonesEstimateAria(figure.text)}>≈ {figure.text}</span>
  ) : (
    <>{figure.text}</>
  );

/**
 * Each language's price as a lead figure plus a smaller companion — dollars
 * under colones for Spanish, dollars under euros for German/French/Italian,
 * colones under dollars everywhere else. See `localizePrice` for the policy and
 * for why a missing rate quietly falls back to dollars alone.
 */
function useLocalizedPrice(currency: string, language: BookingLanguage) {
  const rates = useDisplayRates();
  return React.useCallback(
    (amountCents: number) => localizePrice(amountCents, currency, language, rates),
    [currency, language, rates]
  );
}

/** The figure beneath the headline price. Nothing when there is no companion to show. */
const SecondaryPrice = ({ figure, strings }: { figure: PriceFigure | null; strings: BookingStrings }) =>
  figure ? (
    <small className="booking-price-secondary">
      <PriceFigureText figure={figure} strings={strings} />
    </small>
  ) : null;

/** The colón figure spelled out beside the colón IBAN on the deposit page. */
const ColonesTransferAmount = ({ amountCents, currency, strings, language }: { amountCents: number; currency: string; strings: BookingStrings; language: BookingLanguage }) => {
  const { status, data } = useExchangeRate(!isPrerender());
  // The colón IBAN is a Costa Rican bank account; a guest reading in euros has
  // no colones anywhere else on the page to reconcile this against.
  if (primaryCurrencyFor(language) === 'EUR') return null;
  if (status !== 'ready' || !data || currency !== data.base) return null;

  return (
    <p className="booking-deposit-handoff__colones-amount">
      {strings.colonesTransferAmount(formatColones(amountCents, data.rate, language))}
    </p>
  );
};

/** The one line that makes every "≈" above it an estimate rather than a quote. */
// `chargedInDollars` is only true for the PayPal panel, where the card charge
// really is USD with no alternative. Everywhere else — browsing results
// before a payment method is chosen, and the bank transfer/SINPE panel,
// which has its own colones bank account — a guest can pay real colones, so
// the note must not claim otherwise.
const PriceEstimateNote = ({ strings, language, chargedInDollars }: { strings: BookingStrings; language: BookingLanguage; chargedInDollars: boolean }) => {
  const { status, data } = useExchangeRate(!isPrerender());
  const rates = useDisplayRates();
  if (status !== 'ready' || !data) return null;

  const date = formatDate(data.fetchedAt.slice(0, 10), language);

  // Which estimate is on screen decides which footnote explains it. A euro
  // language whose euro rate is missing shows dollars alone, so no note.
  if (primaryCurrencyFor(language) === 'EUR') {
    if (rates.eurPerUsd === null) return null;
    const rate = formatEuroRate(rates.eurPerUsd, language);
    return (
      <p className="booking-colones-note">
        {chargedInDollars ? strings.eurosEstimateNote(rate, date) : strings.eurosEstimateNoteFlexible(rate, date)}
      </p>
    );
  }

  if (rates.crcPerUsd === null) return null;
  const rate = formatExchangeRate(rates.crcPerUsd, language);
  return (
    <p className="booking-colones-note">
      {chargedInDollars ? strings.colonesEstimateNote(rate, date) : strings.colonesEstimateNoteFlexible(rate, date)}
    </p>
  );
};

/** The price block on a result card: badges, struck rack rate, payable total. */
const PropertyPrice = ({ price, strings, language, nonRefundable }: { price: BookingPrice; strings: BookingStrings; language: BookingLanguage; nonRefundable: boolean }) => {
  const display = resolveDisplayPrice(price, strings, { nonRefundablePreview: nonRefundable });
  const localize = useLocalizedPrice(price.currency, language);
  const total = localize(display.finalCents);
  return (
    <div className="booking-result-card__price">
      {display.hasSaving && (
        <>
          <span className="booking-result-card__price-label" title={price.discount?.source === 'long_stay' ? strings.longStayNote : undefined}>{display.labels.join(' · ')}</span>
          <span className="booking-result-card__price-original"><del><PriceFigureText figure={localize(display.baseCents).primary} strings={strings} /></del></span>
        </>
      )}
      <span>{strings.priceForStay}</span>
      <strong><PriceFigureText figure={total.primary} strings={strings} /></strong>
      <SecondaryPrice figure={total.secondary} strings={strings} />
      <small>
        {display.hasSaving && <del><PriceFigureText figure={localize(display.baseNightlyCents).primary} strings={strings} /> </del>}
        <PriceFigureText figure={localize(display.finalNightlyCents).primary} strings={strings} /> {strings.averageNight}
      </small>
    </div>
  );
};

/** The price row in a checkout summary — same numbers, one line. */
const CheckoutPrice = ({ price, strings, language, nonRefundablePreview, finalOverrideCents }: { price: BookingPrice; strings: BookingStrings; language: BookingLanguage; nonRefundablePreview: boolean; finalOverrideCents?: number }) => {
  const display = resolveDisplayPrice(price, strings, { nonRefundablePreview, finalOverrideCents });
  const localize = useLocalizedPrice(price.currency, language);
  const total = localize(display.finalCents);
  return (
    <div>
      <span>{strings.priceForStay}</span>
      <strong><PriceFigureText figure={total.primary} strings={strings} /></strong>
      <SecondaryPrice figure={total.secondary} strings={strings} />
      {display.hasSaving && (
        <small className="booking-checkout-panel__price-saving">
          <del><PriceFigureText figure={localize(display.baseCents).primary} strings={strings} /></del> {display.labels.join(' · ')}
        </small>
      )}
    </div>
  );
};

// Helper functions
function validateSearch(arrivalDate: string, departureDate: string, guests: number, today: string, strings: BookingStrings): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!arrivalDate || arrivalDate < today) errors.arrivalDate = strings.validationArrival;
  if (!departureDate || departureDate <= arrivalDate) errors.departureDate = strings.validationDateOrder;
  if (!Number.isInteger(guests) || guests < 1) errors.guests = strings.validationGuests;
  return errors;
}

/**
 * Mirrors the booking API's rule (booking-server validation.ts): a leading "+",
 * then 8-15 digits with optional spaces, dashes, dots or brackets. Smoobu
 * rejects a reservation without a phone, and staff need the country code.
 */
function isInternationalPhone(value: string): boolean {
  if (!/^\+[0-9 ().-]+$/.test(value)) return false;
  const digits = value.replace(/[^0-9]/g, '').length;
  return digits >= 8 && digits <= 15;
}

function isTilopayMethod(method: CheckoutMethod | null): boolean { return method === 'tilopay' || method === 'tilopay_installments'; }
/** The billing country picked, or the guest's own country when they typed one we recognise. */
function billingCountryOf(form: PayPalHoldFormState, language: BookingLanguage): string { return form.billingCountry || countryCodeFromText(form.country, language); }
function validateBillingAddress(form: PayPalHoldFormState, language: BookingLanguage, strings: BookingStrings): Record<string, string> {
  const errors: Record<string, string> = {};
  (['billingStreet', 'billingCity', 'billingRegion'] as const).forEach((field) => { if (!form[field].trim()) errors[field] = strings.validationRequired; });
  if (!billingCountryOf(form, language)) errors.billingCountry = strings.validationRequired;
  return errors;
}
/** The address for Tilopay, or null while it is incomplete (after a reload the form is empty; Tilopay then asks itself). */
function billingAddressFrom(form: PayPalHoldFormState, language: BookingLanguage): TilopayBillingAddress | null {
  const country = billingCountryOf(form, language);
  const [address, city, state, postalCode] = [form.billingStreet, form.billingCity, form.billingRegion, form.billingPostalCode].map((value) => value.trim());
  return address && city && state && country ? { address, city, state, country, ...(postalCode ? { postalCode } : {}) } : null;
}

function validatePayPalHoldForm(form: PayPalHoldFormState, strings: BookingStrings): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!form.firstName.trim()) errors.firstName = strings.validationRequired;
  if (!form.lastName.trim()) errors.lastName = strings.validationRequired;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = strings.validationEmail;
  if (!isInternationalPhone(form.phone.trim())) errors.phone = strings.validationPhone;
  // Optional: left empty, the guest books without portal access.
  if (form.portalPassword.length > 0 && form.portalPassword.length < 8) errors.portalPassword = strings.validationPortalPassword;
  if (!form.termsAccepted) errors.termsAccepted = strings.validationTerms;
  return errors;
}

function getInitialArrivalDate(value: string | null, today: string): string { return value && isYmd(value) && value >= today ? value : today; }
function getInitialDepartureDate(value: string | null, arrivalValue: string | null, today: string): string { const a = getInitialArrivalDate(arrivalValue, today); return value && isYmd(value) && value > a ? value : addDays(a, 2); }
function getInitialGuestCount(value: string | null): number { const p = Number(value); return Number.isInteger(p) && p >= 1 ? p : 2; }
function isYmd(value: string): boolean { if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false; const d = new Date(`${value}T00:00:00Z`); return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value; }

function getSearchErrorMessage(error: unknown, strings: BookingStrings): string { if (error instanceof BookingApiError && (error.status === 503 || error.retryable)) return strings.providerUnavailable; return strings.genericError; }
const HOLD_FORM_FIELDS = ['firstName', 'lastName', 'email', 'phone', 'country', 'message', 'portalPassword', 'termsAccepted'] as const;

/**
 * The API's validation errors arrive keyed by request path ("guest.phone",
 * "portalPassword") with a code ("required", "phone_invalid"). Map the ones that
 * belong to a checkout field onto that field, in the guest's language, so the
 * guest sees what to fix next to the field instead of a generic "could not
 * create the hold" alert. Returns null when nothing maps to a field.
 */
function getHoldFieldErrors(error: unknown, strings: BookingStrings): Record<string, string> | null {
  if (!(error instanceof BookingApiError) || error.code !== 'validation_failed') return null;
  const mapped: Record<string, string> = {};
  for (const [path, codes] of Object.entries(error.fieldErrors)) {
    const field = path.replace(/^guest\./, '');
    if (!(HOLD_FORM_FIELDS as readonly string[]).includes(field)) continue;
    const code = codes[0];
    if (field === 'phone') mapped.phone = strings.validationPhone;
    else if (field === 'email') mapped.email = code === 'required' ? strings.validationRequired : strings.validationEmail;
    else if (field === 'portalPassword') mapped.portalPassword = strings.validationPortalPassword;
    else if (field === 'termsAccepted') mapped.termsAccepted = strings.validationTerms;
    else mapped[field] = strings.validationRequired;
  }
  return Object.keys(mapped).length > 0 ? mapped : null;
}

function getHoldErrorMessage(error: unknown, strings: BookingStrings): string { if (error instanceof BookingApiError) { if (error.code === 'property_not_pet_friendly') return strings.petNotAllowedError; if (error.code === 'captcha_required') return strings.captchaError; if (error.code === 'property_no_longer_available' || error.code === 'no_longer_available') return strings.propertyNoLongerAvailable; if (error.code === 'property_not_bookable') return strings.propertyNotBookable; if (error.code === 'card_bookings_paused') return strings.cardBookingsPaused; if (error.code === 'deposit_bookings_paused') return strings.depositBookingsPaused; if (error.code === 'too_many_pending_card_bookings') return strings.tooManyPendingCardBookings; if (error.code === 'too_many_pending_deposit_bookings') return strings.tooManyPendingDepositBookings; if (error.status === 503 || error.retryable) return strings.holdProviderHiccup; } return strings.checkoutUnavailable; }
function getPayPalOrderErrorMessage(error: unknown, strings: BookingStrings): string { if (error instanceof BookingApiError) { if (error.code === 'hold_expired') return strings.bookingExpired; if (error.status === 503 || error.retryable) return strings.providerUnavailable; } return strings.paymentNotReady; }
function getReceiptErrorMessage(error: unknown, strings: BookingStrings): string {
  if (error instanceof BookingApiError) {
    if (error.code === 'invalid_content_type') return strings.depositUploadWrongType;
    if (error.code === 'upload_too_large') return strings.depositUploadTooLarge;
  }
  return strings.depositUploadError;
}

function getPayPalCaptureErrorMessage(error: unknown, strings: BookingStrings): string { if (error instanceof BookingApiError) { if (error.code === 'hold_expired') return strings.bookingExpired; if (error.code === 'paypal_order_not_approved') return strings.paymentNotReady; if (error.status === 503 || error.retryable) return strings.providerUnavailable; } return strings.paypalCaptureError; }

function formatDateTime(value: string, language: BookingLanguage): string { const d = new Date(value); if (Number.isNaN(d.getTime())) return value; return new Intl.DateTimeFormat(language === 'es' ? 'es-CR' : 'en-US', { dateStyle: 'medium', timeStyle: 'short' }).format(d); }
function formatDate(value: string, language: BookingLanguage): string { const d = new Date(`${value}T00:00:00Z`); if (Number.isNaN(d.getTime())) return value; return new Intl.DateTimeFormat(language === 'es' ? 'es-CR' : 'en-US', { dateStyle: 'medium', timeZone: 'UTC' }).format(d); }
/**
 * A PayPal hold lasts about an hour, so mm:ss reads naturally. A deposit hold
 * lasts up to 36 hours, where the same format produces "2159:42" — technically
 * correct and completely unreadable. Switch to hours and minutes past an hour.
 */
function formatDuration(durationMs: number): string {
  const totalSeconds = Math.floor(Math.max(0, durationMs) / 1000);

  if (totalSeconds >= 3600) {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    return `${hours}h ${minutes.toString().padStart(2, '0')}m`;
  }

  return `${Math.floor(totalSeconds / 60)}:${(totalSeconds % 60).toString().padStart(2, '0')}`;
}
function formatPaymentStatus(status: string, strings: BookingStrings): string { return status === 'captured' ? strings.paymentConfirmed : status; }
function redirectToUrl(url: string): void { window.location.assign(url); }
/** From the return page to checkout with the ended hold, which offers the same dates again. Replaces, so Back doesn't bounce. */
function openExpiredHold(bookingSessionId: string, language: BookingLanguage): void { window.location.replace(`${pathForKey('book', language)}?bookingSessionId=${encodeURIComponent(bookingSessionId)}`); }
const isLocalDevHost = (hostname: string): boolean => hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]';
/**
 * The guest is sent wherever the create-order response says, to pay. Only go
 * if that is PayPal over HTTPS: a response that was tampered with, or that came
 * from the wrong server, must not be able to send a guest who is about to pay
 * to a look-alike page, or run a javascript: URL on this one. Same-origin and
 * localhost-to-localhost targets are what the test mocks return.
 */
function isTrustedPaymentUrl(url: string): boolean {
  try {
    const target = new URL(url, window.location.href);
    if (target.protocol !== 'https:' && target.protocol !== 'http:') return false;
    if (target.origin === window.location.origin) return true;
    if (isLocalDevHost(window.location.hostname) && isLocalDevHost(target.hostname)) return true;
    return target.protocol === 'https:' && /(^|\.)paypal\.com$/i.test(target.hostname);
  } catch { return false; }
}
function isBookingReturnPath(pathname: string): boolean { const n = pathname.replace(/\/+$/, '').toLowerCase(); return n === pathForKey('bookReturn', 'en') || n === pathForKey('bookReturn', 'es'); }
function isBookingConfirmedPath(pathname: string): boolean { const n = pathname.replace(/\/+$/, '').toLowerCase(); return n === pathForKey('bookConfirmed', 'en') || n === pathForKey('bookConfirmed', 'es'); }
function confirmedBookingPath(language: BookingLanguage): string { return pathForKey('bookConfirmed', language); }
function persistPayPalCheckoutState(state: StoredPayPalCheckout): void { try { window.sessionStorage.setItem(paypalCheckoutStorageKey, JSON.stringify(state)); } catch { /* non-critical */ } }
function readPayPalCheckoutState(): StoredPayPalCheckout | null { try { const raw = window.sessionStorage.getItem(paypalCheckoutStorageKey); if (!raw) return null; const p = JSON.parse(raw) as Partial<StoredPayPalCheckout>; if (typeof p.bookingSessionId !== 'string' || typeof p.paypalOrderId !== 'string' || (p.language !== 'en' && p.language !== 'es')) return null; return { bookingSessionId: p.bookingSessionId, paypalOrderId: p.paypalOrderId, reservationPublicId: typeof p.reservationPublicId === 'string' ? p.reservationPublicId : undefined, language: p.language }; } catch { return null; } }
function clearPayPalCheckoutState(bookingSessionId: string): void { try { const s = readPayPalCheckoutState(); if (!s || s.bookingSessionId === bookingSessionId) window.sessionStorage.removeItem(paypalCheckoutStorageKey); } catch { /* non-critical */ } }
function persistTilopayCheckoutState(state: StoredTilopayCheckout): void { try { window.sessionStorage.setItem(tilopayCheckoutStorageKey, JSON.stringify(state)); } catch { /* non-critical */ } }
function readTilopayCheckoutState(): StoredTilopayCheckout | null { try { const raw = window.sessionStorage.getItem(tilopayCheckoutStorageKey); if (!raw) return null; const p = JSON.parse(raw) as Partial<StoredTilopayCheckout>; if (typeof p.bookingSessionId !== 'string' || typeof p.orderId !== 'string' || typeof p.language !== 'string') return null; return { bookingSessionId: p.bookingSessionId, orderId: p.orderId, propertyId: typeof p.propertyId === 'string' ? p.propertyId : undefined, language: p.language as BookingLanguage, ...(p.installments === true ? { installments: true } : {}), ...(p.billingAddress && typeof p.billingAddress === 'object' ? { billingAddress: p.billingAddress } : {}) }; } catch { return null; } }
function clearTilopayCheckoutState(bookingSessionId: string): void { try { const s = readTilopayCheckoutState(); if (!s || s.bookingSessionId === bookingSessionId) window.sessionStorage.removeItem(tilopayCheckoutStorageKey); } catch { /* non-critical */ } }
/**
 * A confirmed Tilopay booking in the shape the confirmation page and its
 * storage already use. The `paypal…` fields carry Tilopay's order number and
 * transaction id; `payment.method` says which provider it was.
 */
function confirmationFromTilopay(response: TilopayConfirmResponse, installments = false): PayPalCaptureResponse {
  return { booking: response.booking, payment: { method: 'tilopay', ...(installments ? { plan: 'installments' as const } : {}), status: response.payment.status, paypalOrderId: response.payment.orderId, ...(response.payment.transactionId ? { paypalCaptureId: response.payment.transactionId } : {}), ...(response.payment.capturedAt ? { capturedAt: response.payment.capturedAt } : {}) } };
}
/** Card outcomes where the dates are still held and paying again is the right next step. */
function isRetryableTilopayError(error: unknown): boolean { return error instanceof BookingApiError && (error.code === 'payment_declined' || error.code === 'payment_cancelled' || error.code === 'payment_not_completed'); }
function getTilopayConfirmErrorMessage(error: unknown, strings: BookingStrings): string {
  if (error instanceof BookingApiError) {
    switch (error.code) {
      case 'payment_declined': return strings.cardDeclined;
      case 'payment_cancelled': return strings.cardCancelled;
      case 'payment_not_completed': return strings.cardNotCompleted;
      case 'payment_not_verified': return strings.cardNotVerified;
      case 'payment_received_after_hold_expired': return strings.cardPaidTooLate;
      case 'hold_expired': case 'payment_already_failed': return strings.bookingExpired;
      case 'booking_already_confirmed': return strings.paymentConfirmed;
      default: break;
    }
    if (error.status === 503 || error.retryable) return strings.providerUnavailable;
  }
  return strings.cardConfirmError;
}
// Deposit/SINPE resume (#308). Unlike PayPal there is no redirect back, so the
// guest returns by reopening the site — which tears down the tab. localStorage
// (not sessionStorage) is what survives that, and the depositAccessToken it
// carries is good for 24h, so the whole DepositHoldResponse is stashed and the
// deposit step is rebuilt from it on the next mount.
function persistDepositCheckoutState(state: DepositHoldResponse): void { try { window.localStorage.setItem(depositCheckoutStorageKey, JSON.stringify(state)); } catch { /* non-critical */ } }
function clearDepositCheckoutState(): void { try { window.localStorage.removeItem(depositCheckoutStorageKey); } catch { /* non-critical */ } }
function readDepositCheckoutState(): DepositHoldResponse | null {
  try {
    const raw = window.localStorage.getItem(depositCheckoutStorageKey);
    if (!raw) return null;
    const p = JSON.parse(raw) as DepositHoldResponse;
    const expiresAt = p?.booking?.hold?.expiresAt;
    const expiresAtMs = typeof expiresAt === 'string' ? Date.parse(expiresAt) : NaN;
    // A malformed entry, or a hold whose timer has run out (released server-side),
    // is not resumable — drop it so it doesn't linger and resume a dead hold.
    if (!p?.booking?.bookingSessionId || !p.booking.reservationPublicId || !p.booking.property?.propertyId || !p.bankInfo || typeof p.depositAccessToken !== 'string' || !Number.isFinite(expiresAtMs) || expiresAtMs <= Date.now()) {
      clearDepositCheckoutState();
      return null;
    }
    return p;
  } catch { return null; }
}
/**
 * The result card the checkout/deposit panel needs, rebuilt from a persisted
 * or resumed hold. Takes the shared PayPalHoldResponse base shape so it works
 * for both a deposit resume (localStorage or the API) and a PayPal resume
 * from the API (#325) — only DepositHoldResponse's extra bankInfo/token
 * fields are deposit-specific, and this never reads those.
 */
function depositPropertyFromHold(hold: PayPalHoldResponse): BookingAvailableProperty {
  const p = hold.booking.property;
  return { propertyId: p.propertyId, slug: p.slug, listingUrl: p.listingUrl, name: p.name, guestCapacity: p.guestCapacity, thumbnailUrl: p.thumbnailUrl, amenities: p.amenities, price: hold.booking.price };
}
/**
 * Just enough BookingSearchResponse to drive the checkout/deposit panel (it
 * only reads the dates). There is no live search behind a resumed hold, and
 * the held view never re-submits, so quoteId is deliberately empty.
 */
function searchResultFromHold(hold: PayPalHoldResponse): BookingSearchResponse {
  const b = hold.booking;
  return { bookingSessionId: b.bookingSessionId, quoteId: '', quoteExpiresAt: b.hold.expiresAt, arrivalDate: b.arrivalDate, departureDate: b.departureDate, guests: b.guests, language: b.language, resultsCount: 1, properties: [depositPropertyFromHold(hold)], availabilityWarnings: [] };
}
function persistBookingConfirmationState(state: PayPalCaptureResponse): void { try { window.sessionStorage.setItem(bookingConfirmationStorageKey, JSON.stringify(state)); } catch { /* non-critical */ } }
function readBookingConfirmationState(): PayPalCaptureResponse | null { try { const raw = window.sessionStorage.getItem(bookingConfirmationStorageKey); if (!raw) return null; const p = JSON.parse(raw) as PayPalCaptureResponse; if (!p?.booking?.reservationPublicId || !p.booking.bookingSessionId || p.booking.status !== 'booking_confirmed' || !p.payment?.paypalOrderId) return null; return p; } catch { return null; } }
function maybeTrackBookingConfirmation(result: PayPalCaptureResponse): void { const property = result.booking.property; const price = result.booking.price; if (!property?.propertyId || !property.slug || !property.name || !price?.currency || typeof price.totalAmountCents !== 'number') return; trackBookingConfirmed({ reservation_id: result.booking.reservationPublicId, property_id: property.propertyId, property_slug: property.slug, property_name: property.name, value_cents: price.totalAmountCents, currency: price.currency, arrival_date: result.booking.arrivalDate, departure_date: result.booking.departureDate, payment_method: confirmationPaymentType(result), language: result.booking.language }); }
/** The analytics payment type of a confirmed card booking. */
function confirmationPaymentType(result: PayPalCaptureResponse): PaymentType {
  if (result.payment.method !== 'tilopay') return 'paypal';
  return result.payment.plan === 'installments' ? 'tilopay_installments' : 'tilopay';
}
function wasBookingConfirmationTracked(reservationPublicId: string): boolean { try { return window.sessionStorage.getItem(`${bookingConfirmationTrackedPrefix}${reservationPublicId}`) === '1'; } catch { return false; } }
function markBookingConfirmationTracked(reservationPublicId: string): void { try { window.sessionStorage.setItem(`${bookingConfirmationTrackedPrefix}${reservationPublicId}`, '1'); } catch { /* non-critical */ } }
function buildListingUrl(slug: string, language: BookingLanguage): string {
  const key = routeKeyForSlug(slug.replace(/^\/+/, ''));
  if (!key) return '/'; // unknown property slug — fall back to home rather than a broken link
  return pathForKey(key, language);
}

// Portal auto-login helpers
// The password is stashed in sessionStorage temporarily during the checkout→confirmation flow.
// It lives only as long as the tab and is never copied anywhere durable: the
// localStorage password cache was removed (see PortalSession.service.ts for why).
function persistPortalAutoLogin(password: string): void { try { window.sessionStorage.setItem(portalAutoLoginKey, password); } catch { /* non-critical */ } }
function readPortalAutoLogin(): string | null { try { return window.sessionStorage.getItem(portalAutoLoginKey); } catch { return null; } }
function clearPortalAutoLogin(): void { try { window.sessionStorage.removeItem(portalAutoLoginKey); } catch { /* non-critical */ } }
/** Stash this checkout's password, or clear one left by an earlier checkout when the guest set none. */
function stashPortalAutoLogin(password: string): void { if (password) persistPortalAutoLogin(password); else clearPortalAutoLogin(); }
/**
 * Once the reservation ID is known: when the guest set no password, record
 * that this booking has no portal access so the confirmation page does not
 * offer a sign-in that the API will refuse.
 */
function rememberPortalAccess(reservationPublicId: string, password: string): void {
  if (!password) markNoPortalAccess(reservationPublicId);
}

/**
 * A guest clicking through the wizard and hitting a JS exception (as opposed
 * to a handled API error, which WizardAlert above covers) previously saw
 * nothing at all — no boundary existed anywhere in the app, so React just
 * unmounted the tree, leaving a blank, unclickable page with no on-screen
 * indication anything went wrong (#333). This is the last line of defence
 * for every step of /book: whatever broke, the guest still sees a message
 * and a way forward instead of silence.
 */
class BookingErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(error: unknown, info: React.ErrorInfo): void {
    // eslint-disable-next-line no-console
    console.error('Booking page crashed', error, info.componentStack);
  }

  render(): React.ReactNode {
    if (this.state.hasError) return <BookingCrashPanel />;
    return this.props.children;
  }
}

const BookingCrashPanel = () => {
  const locale = useLocale();
  const language = bookingLanguage(locale);
  const strings = bookingStrings[language];
  return (
    <div id="body" className="booking-page">
      <FixedNavigation isBlog={false} locale={language} />
      <main className="booking-wizard"><Container><Row className="justify-content-center"><Col lg={8} xl={7}>
        <section className="booking-checkout-panel" aria-labelledby="booking-crash-title">
          <h1 id="booking-crash-title">{strings.crashTitle}</h1>
          <p>{strings.crashBody}</p>
          <div className="booking-checkout-panel__actions">
            <Button className="booking-search-submit" type="button" onClick={() => window.location.reload()}>{strings.reloadPage}</Button>
          </div>
          <p className="booking-wizard-alert__help">
            {strings.errorRecoveryHelp}{' '}
            <a href="https://wa.me/50684632276" target="_blank" rel="noopener noreferrer">{strings.contactByWhatsapp}</a>
            {' · '}
            <a href="mailto:reservas.kalawala@gmail.com">{strings.contactByEmail}</a>
          </p>
        </section>
      </Col></Row></Container></main>
    </div>
  );
};

// Wrapper with reCAPTCHA provider
const BookingPageWithCaptcha = () => {
  const siteKey = process.env.REACT_APP_CAPTCHA_SITE_KEY || '';
  return (
    <BookingErrorBoundary>
      {siteKey ? <GoogleReCaptchaProvider reCaptchaKey={siteKey}><BookingPage /></GoogleReCaptchaProvider> : <BookingPage />}
    </BookingErrorBoundary>
  );
};

export default BookingPageWithCaptcha;
