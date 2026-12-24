/**
 * Booking Analytics Service
 *
 * Unified analytics schema for the custom booking engine.
 * Fires events to PostHog, GA4, and Meta Pixel.
 *
 * CONSENT — GA4 needs analytics consent, Meta needs analytics and marketing.
 * PostHog gets every event from every visitor: cookieless and without booking
 * identifiers until analytics is accepted (see capture() below). The privacy
 * policy describes this, so keep the two in step.
 *
 * Event map (from plan.md / tasks.md):
 *   booking_search            → GA4: search / Meta: Search
 *   availability_results      → GA4: custom
 *   property_viewed           → GA4: view_item / Meta: ViewContent
 *   booking_form_viewed       → PostHog only
 *   booking_form_started      → PostHog only
 *   checkout_started          → GA4: begin_checkout / Meta: InitiateCheckout
 *   payment_method_selected   → GA4: add_payment_info / Meta: AddPaymentInfo
 *   payment_started           → PostHog only
 *   payment_option_clicked    → PostHog only
 *   booking_form_rejected     → PostHog only
 *   hold_failed               → PostHog only
 *   payment_failed            → PostHog only
 *   paypal_approved           → GA4: custom
 *   payment_completed         → PostHog only
 *   booking_confirmed         → GA4: purchase / Meta: Purchase  (server-side preferred)
 *   manual_deposit_handoff_clicked → GA4: custom / Meta: Lead (optional)
 *   booking_cancelled         → GA4: custom
 *   contact_whatsapp_clicked  → GA4: custom / Meta: ContactWhatsApp (custom, optional)
 *
 * FUNNEL — the six steps behind the PostHog "Booking funnel" insight are
 * $pageview → booking_search → availability_results → booking_form_viewed →
 * checkout_started → payment_completed. Note that checkout_started fires AFTER
 * the server confirms the hold, so it is the "dates are actually reserved"
 * step despite the name; it keeps that name because Meta dedupes
 * InitiateCheckout against the server on the quote ID and existing PostHog
 * history is keyed to it.
 *
 * The PostHog-only events above deliberately skip gtag() and fbq(): they exist
 * to close gaps between the GA4/Meta commerce steps, and sending them onward
 * would add unmapped custom events to two products that already have their own
 * funnel semantics.
 *
 * GA4 OWNERSHIP — read before adding a gtag() call here.
 *
 * search, begin_checkout, add_payment_info and purchase are reported to GA4 by
 * the API (booking-api/src/serverConversions.ts), NOT from this file. The
 * Measurement Protocol has no deduplication mechanism beyond transaction_id on
 * purchase, so firing them from both sides double-counts every one. The Meta
 * pixel still fires them here because Meta dedupes on eventID — which is why the
 * eventID values below must stay identical to the server's event_id.
 *
 * view_item is the exception: listing pages are static and open in a new tab, so
 * the server never observes them and the browser is the only possible source.
 */

import * as PostHog from './PostHog.service';
import { CookieConsentService } from './CookieConsent.service';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type BookingAnalyticsLanguage = 'en' | 'es' | 'de' | 'fr' | 'it' | 'pt' | 'he' | 'hi' | 'nl';
export type PaymentType =
  | 'paypal'
  /** Card payment through Tilopay. */
  | 'tilopay'
  /** Card payment through Tilopay, in instalments (BAC Minicuotas). */
  | 'tilopay_installments'
  /** Deposit booking that creates a real hold and awaits staff confirmation. */
  | 'manual_deposit'
  /** Legacy contact-only handoff, kept for continuity of historical events. */
  | 'manual_deposit_handoff';

export interface BookingSearchProps {
  arrival_date: string;
  departure_date: string;
  guests: number;
  language: BookingAnalyticsLanguage;
  source?: string;
  /**
   * True when the page ran the search by itself on load (a shared link with
   * dates, or a `when=` shortcut) rather than the guest asking for it.
   */
  automatic?: boolean;
}

export interface AvailabilityResultsProps {
  available_count: number;
  /** Minimum total price in cents across available properties, or null if no prices returned */
  min_price_cents: number | null;
  currency: string | null;
  arrival_date: string;
  departure_date: string;
  guests: number;
  language: BookingAnalyticsLanguage;
}

export interface PropertyViewedProps {
  property_id: string;
  property_slug: string;
  property_name: string;
  /** Total price in cents, or null if unavailable */
  price_cents: number | null;
  currency: string | null;
  language: BookingAnalyticsLanguage;
}

export interface CheckoutStartedProps {
  quote_id: string;
  property_id: string;
  property_slug: string;
  property_name: string;
  /** Total price in cents */
  value_cents: number;
  currency: string;
  arrival_date: string;
  departure_date: string;
  guests: number;
  language: BookingAnalyticsLanguage;
}

export interface PaymentMethodSelectedProps {
  quote_id: string;
  property_id: string;
  payment_type: PaymentType;
  /** Total price in cents */
  value_cents: number;
  currency: string;
  /** Every method the form offered, to compare each one with its chances. */
  methods_offered?: PaymentType[];
  language: BookingAnalyticsLanguage;
}

export interface PaymentOptionClickedProps {
  quote_id: string;
  property_id: string;
  payment_type: PaymentType;
  methods_offered: PaymentType[];
  language: BookingAnalyticsLanguage;
}

export interface BookingFormRejectedProps {
  quote_id: string;
  property_id: string;
  payment_type: FormPaymentType;
  /** Names of the fields to fix, never what was typed in them. */
  fields: string[];
  language: BookingAnalyticsLanguage;
}

export interface HoldFailedProps {
  quote_id: string;
  property_id: string;
  payment_type: PaymentType;
  /** The API's error code. */
  reason: string;
  language: BookingAnalyticsLanguage;
}

export interface PaymentFailedProps {
  payment_type: PaymentType;
  property_id: string;
  /**
   * 'start' — the payment page could not be opened.
   * 'return' — the guest came back and the payment had not gone through.
   * 'hold_expired' — the time to pay ran out.
   */
  stage: 'start' | 'return' | 'hold_expired';
  /** The API's error code: payment_declined, payment_cancelled, … */
  reason: string;
  language: BookingAnalyticsLanguage;
}

/**
 * The checkout form opens before the guest picks how to pay, so the form
 * events carry the method only once one is chosen.
 */
export type FormPaymentType = PaymentType | 'unselected';

export interface BookClickedProps {
  quote_id: string;
  property_id: string;
  property_slug: string;
  property_name: string;
  /** Total price in cents, or null when the quote carried no price */
  value_cents: number | null;
  currency: string | null;
  language: BookingAnalyticsLanguage;
}

export interface HoldReleasedProps {
  reservation_id: string;
  booking_session_id: string;
  property_id: string;
  /** The method the released hold was made with. */
  payment_type: PaymentType;
  language: BookingAnalyticsLanguage;
}

export interface BookingFormViewedProps {
  quote_id: string;
  property_id: string;
  property_slug: string;
  property_name: string;
  payment_type: FormPaymentType;
  /** Total price in cents, or null when the quote carried no price */
  value_cents: number | null;
  currency: string | null;
  language: BookingAnalyticsLanguage;
}

export interface BookingFormStartedProps {
  quote_id: string;
  property_id: string;
  property_slug: string;
  payment_type: FormPaymentType;
  /** Which field the guest touched first — shows where the form invites entry. */
  first_field: string;
  language: BookingAnalyticsLanguage;
}

export interface PaypalApprovedProps {
  paypal_order_id: string;
  property_id: string;
  language: BookingAnalyticsLanguage;
}

export interface PaymentStartedProps {
  /** True when the guest is paying again after a payment that failed. */
  retry?: boolean;
  payment_type: PaymentType;
  reservation_id: string;
  booking_session_id: string;
  property_id: string;
  /** Total price in cents, or null when the quote carried no price */
  value_cents: number | null;
  currency: string | null;
  language: BookingAnalyticsLanguage;
}

export interface PaymentCompletedProps {
  payment_type: PaymentType;
  reservation_id: string;
  property_id: string;
  /** Total price in cents, or null when the quote carried no price */
  value_cents: number | null;
  currency: string | null;
  /**
   * 'confirmed' — money captured, booking is live (PayPal).
   * 'awaiting_verification' — guest uploaded a transfer receipt and staff have
   * yet to verify it (manual deposit). Both end the guest-facing funnel, but
   * only the first is revenue.
   */
  outcome: 'confirmed' | 'awaiting_verification';
  language: BookingAnalyticsLanguage;
}

export interface BookingConfirmedProps {
  reservation_id: string;
  property_id: string;
  property_slug: string;
  property_name: string;
  /** Total price in cents */
  value_cents: number;
  currency: string;
  arrival_date: string;
  departure_date: string;
  payment_method: PaymentType;
  language: BookingAnalyticsLanguage;
}

export interface ManualDepositHandoffClickedProps {
  contact_method: string;
  quote_id: string;
  property_id: string;
  property_slug: string;
  language: BookingAnalyticsLanguage;
  analytics_consent?: boolean;
}

export interface BookingCancelledProps {
  reason: 'hold_expired' | 'user_cancelled' | 'payment_failed' | 'system';
  property_id?: string;
  language: BookingAnalyticsLanguage;
}

/** Where on the site the guest clicked a WhatsApp contact link. */
export type WhatsappClickLocation =
  | 'footer'
  | 'nav'
  | 'contact_us'
  | 'call_to_action'
  | 'booking_checkout_paypal'
  | 'booking_checkout_deposit'
  | 'booking_hold_limit'
  | 'portal_detail_cancellation_blocked'
  | 'portal_detail_contacts'
  | 'blog_transfer'
  | 'blog_transfer_float'
  | 'blog_rental'
  | 'blog_tour'
  | 'blog_tour_float'
  | 'blog_summary';

/**
 * The Exploradores Outdoors day trips and transfers the tour guides offer,
 * plus the private transfer they compare the shuttle with. Sent on the
 * blog_tour locations (and blog_transfer for the private one) so the funnel
 * can tell the options apart.
 */
export type TourOption =
  | 'pacuare'
  | 'reventazon'
  | 'caribbean_half_day'
  | 'caribbean_3in1'
  | 'caribbean_full_day'
  | 'shuttle'
  | 'private_transfer';

/**
 * The private transfer the WhatsApp bot can quote and book, named by its end
 * away from Puerto Viejo. Absent for a San José ↔ Limón Airport trip.
 */
export type TransferRoute = 'limon_airport' | 'san_jose';

/** The places the transfer quote form offers as origin and destination. */
export type TransferPlace = 'puerto_viejo' | 'san_jose' | 'limon_airport';

export interface ContactWhatsappClickedProps {
  location: WhatsappClickLocation;
  /** Absent outside a property-scoped context, e.g. the footer or nav. */
  property_id?: string;
  property_slug?: string;
  language: BookingAnalyticsLanguage;
  /** On the blog transfer locations: which transfer the reader asked about. */
  transfer_route?: TransferRoute;
  /** On a transfer offer tied to a route: the trip the reader asked a price for. */
  transfer_from?: TransferPlace;
  transfer_to?: TransferPlace;
  transfer_round_trip?: boolean;
  /** Days between the click and the outbound date. */
  transfer_days_ahead?: number;
  /** Passengers picked in the quote form; 9 means nine or more. */
  transfer_passengers?: number;
  /** On the blog transfer locations: the guide the click came from. */
  blog_slug?: string;
  /** On a tour guide's offer or float: the day trip or transfer option asked about. */
  tour_option?: TourOption | 'help_me_choose';
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Returns true when the user has consented to analytics tracking. */
function canTrack(): boolean {
  try {
    return CookieConsentService.hasConsent('analytics');
  } catch {
    return false;
  }
}

/**
 * Returns true when the user has consented to marketing tracking.
 *
 * The Meta Pixel is only loaded when BOTH analytics and marketing are granted
 * (see App.tsx), so gating fbq on 'analytics' alone produced calls that silently
 * no-opped for anyone who accepted analytics only.
 */
function canTrackMarketing(): boolean {
  try {
    return CookieConsentService.hasConsent('marketing');
  } catch {
    return false;
  }
}

/**
 * Properties that lead back to a named booking on our server. They only go out
 * with analytics consent; without them an anonymous event stays anonymous.
 */
const BOOKING_IDENTIFIERS = ['quote_id', 'booking_session_id', 'reservation_id', 'paypal_order_id'];

/**
 * Send an event to PostHog for every visitor. PostHog.service sends it
 * cookielessly until the visitor accepts analytics; the booking identifiers
 * are left out for as long as that is the case.
 */
function capture(event: string, props: object): void {
  if (canTrack()) {
    PostHog.capture(event, props);
    return;
  }
  PostHog.capture(
    event,
    Object.fromEntries(Object.entries(props).filter(([key]) => !BOOKING_IDENTIFIERS.includes(key))),
  );
}

/** Safe gtag call — no-ops without analytics consent or if gtag is unavailable. */
function gtag(event: string, params: Record<string, unknown>): void {
  if (!canTrack()) return;
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', event, params);
  }
}

/**
 * Generates a Meta event ID for browser/server deduplication.
 *
 * When the same conversion is later sent via the Conversions API with the same
 * eventID, Meta collapses the pair instead of counting it twice. Pass a stable
 * key (e.g. the reservation ID) wherever one exists so the server can reproduce it.
 */
function metaEventId(stableKey?: string): string {
  if (stableKey) return stableKey;
  try {
    return crypto.randomUUID();
  } catch {
    return `evt-${Math.random().toString(36).slice(2)}-${performance.now().toFixed(0)}`;
  }
}

/** Safe fbq call — no-ops if fbq is unavailable or marketing consent is absent. */
function fbq(event: string, params?: Record<string, unknown>, eventId?: string): void {
  if (!canTrack() || !canTrackMarketing()) return;
  if (typeof window === 'undefined' || typeof (window as any).fbq !== 'function') return;

  const options = eventId ? { eventID: eventId } : undefined;

  if (params) {
    (window as any).fbq('track', event, params, options);
  } else {
    (window as any).fbq('track', event, {}, options);
  }
}

/**
 * Safe fbq call for a custom (non-standard) event name — no-ops if fbq is
 * unavailable or marketing consent is absent.
 *
 * Meta requires `trackCustom` rather than `track` for event names outside its
 * fixed standard-event list; sending a custom name through `track` gets it
 * silently bucketed as an unrecognized standard event instead of showing up
 * as its own custom conversion in Events Manager.
 */
function fbqCustom(event: string, params?: Record<string, unknown>, eventId?: string): void {
  if (!canTrack() || !canTrackMarketing()) return;
  if (typeof window === 'undefined' || typeof (window as any).fbq !== 'function') return;

  const options = eventId ? { eventID: eventId } : undefined;

  (window as any).fbq('trackCustom', event, params ?? {}, options);
}

/** Convert cents to a decimal amount for GA4 / Meta (they expect e.g. 52000 → 520.00). */
function centsToDecimal(cents: number): number {
  return cents / 100;
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Guest submits the availability search form.
 * PostHog: booking_search | GA4: search | Meta: Search
 */
export function trackBookingSearch(props: BookingSearchProps): void {
  capture('booking_search', props);

  // Ads optimise for Meta's Search event, so it must mean a guest chose to
  // look for dates. A search the page ran on landing fires for every click on
  // an ad that links to dates, which would turn Search into a landing-page view.
  if (props.automatic) return;

  fbq('Search', {
    content_category: 'booking',
    content_type: 'property',
    search_string: `${props.arrival_date} → ${props.departure_date} · ${props.guests}`,
    checkin_date: props.arrival_date,
    checkout_date: props.departure_date,
    num_adults: props.guests,
  });
}

/**
 * Availability results are rendered (including empty results).
 * PostHog: availability_results | GA4: custom
 */
export function trackAvailabilityResults(props: AvailabilityResultsProps): void {
  capture('availability_results', props);

  gtag('availability_results', {
    event_category: 'booking',
    available_count: props.available_count,
    min_price: props.min_price_cents != null ? centsToDecimal(props.min_price_cents) : null,
    currency: props.currency,
    arrival_date: props.arrival_date,
    departure_date: props.departure_date,
    guests: props.guests,
    language: props.language,
  });
}

/**
 * Guest opens a property listing page from the results.
 * PostHog: property_viewed | GA4: view_item | Meta: ViewContent
 */
export function trackPropertyViewed(props: PropertyViewedProps): void {
  capture('property_viewed', props);

  gtag('view_item', {
    event_category: 'booking',
    items: [
      {
        item_id: props.property_id,
        item_name: props.property_name,
        price: props.price_cents != null ? centsToDecimal(props.price_cents) : undefined,
        currency: props.currency ?? undefined,
      },
    ],
    language: props.language,
  });

  fbq('ViewContent', {
    content_ids: [props.property_id],
    content_name: props.property_name,
    content_type: 'property',
    ...(props.price_cents != null && props.currency
      ? { value: centsToDecimal(props.price_cents), currency: props.currency }
      : {}),
  });
}

/**
 * Guest clicks a home's single "Book" button, before choosing how to pay.
 * Keeps results → checkout measurable now that the payment method is picked
 * in checkout rather than on the results card.
 * PostHog only.
 */
export function trackBookClicked(props: BookClickedProps): void {
  capture('book_clicked', props);
}

/**
 * Guest let go of their own unpaid hold to pick another payment method.
 * PostHog only.
 */
export function trackHoldReleased(props: HoldReleasedProps): void {
  capture('hold_released', props);
}

/**
 * Guest opens the guest-details form for a property (payment method not yet chosen).
 * Funnel step 4 — the gap between "saw results" and "reserved dates".
 * PostHog only.
 */
export function trackBookingFormViewed(props: BookingFormViewedProps): void {
  capture('booking_form_viewed', props);
}

/**
 * Guest edits the first field of the guest-details form.
 * Separates "opened the form and left" from "started typing and gave up",
 * which are very different problems.
 * PostHog only.
 */
export function trackBookingFormStarted(props: BookingFormStartedProps): void {
  capture('booking_form_started', props);
}

/**
 * Guest clicks "Book now" / a hold is successfully created.
 * PostHog: checkout_started | GA4: begin_checkout | Meta: InitiateCheckout
 */
export function trackCheckoutStarted(props: CheckoutStartedProps): void {
  capture('checkout_started', props);

  fbq('InitiateCheckout', {
    value: centsToDecimal(props.value_cents),
    currency: props.currency,
    content_ids: [props.property_id],
    content_name: props.property_name,
    content_type: 'property',
    num_items: 1,
    checkin_date: props.arrival_date,
    checkout_date: props.departure_date,
    num_adults: props.guests,
  }, metaEventId(props.quote_id));
}

/**
 * Guest commits to a payment method: fires when they submit the checkout form
 * with it (the hold is created with that method), not when a radio is clicked,
 * so it counts one choice per booking attempt.
 * PostHog: payment_method_selected | GA4: add_payment_info | Meta: AddPaymentInfo
 */
export function trackPaymentMethodSelected(props: PaymentMethodSelectedProps): void {
  capture('payment_method_selected', props);

  fbq('AddPaymentInfo', {
    value: centsToDecimal(props.value_cents),
    currency: props.currency,
    content_ids: [props.property_id],
    content_type: 'property',
  }, metaEventId(`${props.quote_id}-${props.payment_type}`));
}

/**
 * Guest clicks a payment option in the checkout form. Shows interest in a
 * method (Minicuotas, say) from guests who never submit the form with it.
 * PostHog only.
 */
export function trackPaymentOptionClicked(props: PaymentOptionClickedProps): void {
  capture('payment_option_clicked', props);
}

/** The checkout form was submitted with fields missing or wrong. PostHog only. */
export function trackBookingFormRejected(props: BookingFormRejectedProps): void {
  capture('booking_form_rejected', props);
}

/** The form was fine but the dates could not be held. PostHog only. */
export function trackHoldFailed(props: HoldFailedProps): void {
  capture('hold_failed', props);
}

/**
 * A payment did not go through. A payment_started with neither this nor
 * payment_completed after it is a guest who never came back from the payment
 * page and closed ours.
 * PostHog only.
 */
export function trackPaymentFailed(props: PaymentFailedProps): void {
  capture('payment_failed', props);
}

/**
 * Guest is handed off to actually pay: redirected to PayPal approval, or shown
 * the bank-transfer instructions for a manual deposit.
 *
 * This is the last thing the site controls before the guest leaves for a bank
 * or for PayPal, so a drop between here and payment_completed is an off-site
 * abandonment rather than a UX problem on our pages.
 * PostHog only.
 */
export function trackPaymentStarted(props: PaymentStartedProps): void {
  capture('payment_started', props);
}

/**
 * Guest returns from PayPal approval.
 * PostHog: paypal_approved | GA4: custom
 */
export function trackPaypalApproved(props: PaypalApprovedProps): void {
  capture('paypal_approved', props);

  gtag('paypal_approved', {
    event_category: 'booking',
    paypal_order_id: props.paypal_order_id,
    property_id: props.property_id,
    language: props.language,
  });
}

/**
 * Terminal funnel step for BOTH payment paths.
 *
 * booking_confirmed only ever fires for PayPal, because a manual deposit is not
 * confirmed until staff verify the transfer days later — off-session, so the
 * browser never sees it. Without this event the deposit path simply vanishes
 * from the funnel and PayPal looks like the only way anyone books.
 * PostHog only.
 */
export function trackPaymentCompleted(props: PaymentCompletedProps): void {
  capture('payment_completed', props);
}

/**
 * Booking is confirmed (PayPal capture completed).
 * Prefer firing this server-side via GA4 Measurement Protocol + PostHog server SDK.
 * This client-side version is a fallback for cases where the confirmation page is reached.
 *
 * PostHog: booking_confirmed | GA4: purchase | Meta: Purchase
 */
export function trackBookingConfirmed(props: BookingConfirmedProps): void {
  capture('booking_confirmed', {
    reservation_id: props.reservation_id,
    property_id: props.property_id,
    property_slug: props.property_slug,
    arrival_date: props.arrival_date,
    departure_date: props.departure_date,
    value: centsToDecimal(props.value_cents),
    currency: props.currency,
    payment_method: props.payment_method,
    language: props.language,
  });

  // eventID is the reservation ID so a server-side Conversions API Purchase for
  // the same booking deduplicates instead of double-counting revenue.
  fbq('Purchase', {
    value: centsToDecimal(props.value_cents),
    currency: props.currency,
    content_ids: [props.property_id],
    content_name: props.property_name,
    content_type: 'property',
    num_items: 1,
    checkin_date: props.arrival_date,
    checkout_date: props.departure_date,
    order_id: props.reservation_id,
  }, metaEventId(props.reservation_id));
}

/**
 * Guest commits to paying by bank transfer / SINPE: fired when the deposit
 * hold is created (contact_method 'deposit_checkout'), so Meta's Lead counts
 * real held bookings, not clicks.
 * PostHog: manual_deposit_handoff_clicked | GA4: custom | Meta: Lead (optional)
 *
 * NOTE: This replaces the inline captureManualDepositHandoffClick in Booking.page.tsx.
 */
export function trackManualDepositHandoffClicked(props: ManualDepositHandoffClickedProps): void {
  const eventProps =
    typeof props.analytics_consent === 'boolean'
      ? {
          ...props,
          analytics_consent: props.analytics_consent,
        }
      : props;

  capture('manual_deposit_handoff_clicked', eventProps);

  const gtagProps: Record<string, unknown> = {
    event_category: 'booking',
    contact_method: props.contact_method,
    property_id: props.property_id,
    property_slug: props.property_slug,
    language: props.language,
  };

  if (typeof props.analytics_consent === 'boolean') {
    gtagProps.analytics_consent = props.analytics_consent;
  }

  gtag('manual_deposit_handoff_clicked', gtagProps);

  // Meta: Lead is optional per the event map; fire it to capture funnel intent
  fbq('Lead', {
    content_category: 'manual_deposit',
    content_ids: [props.property_id],
  });
}

/**
 * A booking hold is cancelled or expired.
 * PostHog: booking_cancelled | GA4: custom
 */
export function trackBookingCancelled(props: BookingCancelledProps): void {
  capture('booking_cancelled', props);

  gtag('booking_cancelled', {
    event_category: 'booking',
    reason: props.reason,
    property_id: props.property_id ?? null,
    language: props.language,
  });
}

/**
 * Guest clicks a WhatsApp contact link — footer, nav, a marketing page, the
 * booking checkout's "need help" panel, or the guest portal.
 *
 * Meta gets a custom event rather than the standard Lead — this click spans
 * everything from a cold footer visit to a mid-checkout guest, and folding it
 * into Lead would dilute the stronger signal manual_deposit_handoff_clicked
 * already reports under that name.
 *
 * PostHog: contact_whatsapp_clicked | GA4: custom | Meta: ContactWhatsApp (custom, optional)
 */
export function trackContactWhatsappClicked(props: ContactWhatsappClickedProps): void {
  capture('contact_whatsapp_clicked', props);

  gtag('contact_whatsapp_clicked', {
    event_category: 'contact',
    location: props.location,
    property_id: props.property_id ?? null,
    property_slug: props.property_slug ?? null,
    language: props.language,
    transfer_route: props.transfer_route ?? null,
    transfer_from: props.transfer_from ?? null,
    transfer_to: props.transfer_to ?? null,
    transfer_round_trip: props.transfer_round_trip ?? null,
    transfer_days_ahead: props.transfer_days_ahead ?? null,
    transfer_passengers: props.transfer_passengers ?? null,
    blog_slug: props.blog_slug ?? null,
  });

  fbqCustom('ContactWhatsApp', {
    content_category: 'whatsapp',
    location: props.location,
    ...(props.property_id ? { content_ids: [props.property_id] } : {}),
  });
}

// ---------------------------------------------------------------------------
// Nearby dates (empty search recovery)
// ---------------------------------------------------------------------------

export interface NearbyDatesOfferedProps {
  arrival_date: string;
  departure_date: string;
  guests: number;
  /** How many alternative stays were shown; 0 means none were found either. */
  options_count: number;
  language: string;
}

/** An empty search showed (or failed to find) stays on nearby dates. PostHog only. */
export function trackNearbyDatesOffered(props: NearbyDatesOfferedProps): void {
  capture('nearby_dates_offered', props);
}

export interface NearbyDateSelectedProps {
  arrival_date: string;
  departure_date: string;
  /** Days from the original arrival; negative is earlier. */
  offset_days: number;
  free_homes: number;
  language: string;
}

/** The guest took one of the nearby stays, which re-runs the search. PostHog only. */
export function trackNearbyDateSelected(props: NearbyDateSelectedProps): void {
  capture('nearby_date_selected', props);
}

// ---------------------------------------------------------------------------
// Article calls to action
// ---------------------------------------------------------------------------

export type ArticleCtaKind = 'stay_recommendation' | 'why_stay_with_us';

export interface ArticleCtaClickedProps {
  /** Route key of the article the reader was on ("blogBushours"), or the raw path if unknown. */
  article: string;
  cta: ArticleCtaKind;
  /** Where the click goes: the home's route key ("villacoral") or the link path. */
  target: string;
  /** 0-based slot among the recommendations, for stay_recommendation. */
  position?: number;
}

/**
 * A reader clicks a call to action inside a guide. Search Console sends most
 * organic traffic to these articles, and property pages convert best, so this
 * measures how many readers the articles actually hand on to a home.
 *
 * PostHog: article_cta_clicked | GA4: custom
 */
export function trackArticleCtaClicked(props: ArticleCtaClickedProps): void {
  capture('article_cta_clicked', props);

  gtag('article_cta_clicked', {
    event_category: 'content',
    article: props.article,
    cta: props.cta,
    target: props.target,
    ...(props.position !== undefined ? { position: props.position } : {}),
  });
}
