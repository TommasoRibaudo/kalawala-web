/**
 * Lazy PostHog loader, cookieless until the visitor accepts analytics.
 *
 * posthog-js is fetched off the critical path (on idle) for every visitor and
 * initialised with `cookieless_mode: 'on_reject'` plus
 * `opt_out_capturing_by_default`. That combination means:
 *
 *  - Undecided or declined visitors are captured in cookieless mode: no
 *    cookie, no localStorage/sessionStorage identity, and no person profile.
 *    PostHog counts them with a server-side hash that rotates daily, so we see
 *    anonymous traffic instead of nothing.
 *  - Visitors who accept analytics are opted in once, at the moment they
 *    click Accept (Router's consentChanged listener -> optIn()), and from then
 *    on PostHog uses its normal cookie + localStorage identity.
 *
 * Cookieless events are DROPPED by PostHog unless cookieless mode is also
 * enabled in the PostHog project settings — that toggle lives in the PostHog
 * account, not here.
 *
 * posthog-js persists its own opt-in/out decision in localStorage, so a
 * returning visitor who accepted is still opted in on the next load. On load
 * we only reconcile that stored decision with CookieConsentService (without
 * emitting an `$opt_in` event); we never re-opt-in on every page load.
 *
 * `import type` is erased at compile time, so it does not pull the runtime
 * module into the main bundle.
 */
import { CookieConsentService } from './CookieConsent.service';
import { isPrerender } from '../utils/isPrerender';

type PostHogClient = typeof import('posthog-js')['default'];

/**
 * Mirrors posthog-js's own `Properties` type. Not Record<string, unknown>:
 * the call sites pass typed interfaces (BookingSearchProps and friends), and
 * an interface without an index signature is not assignable to that, so the
 * stricter type would reject every existing caller.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type EventProperties = Record<string, any>;

interface QueuedEvent {
  event: string;
  props?: EventProperties;
}

let client: PostHogClient | null = null;
let loadPromise: Promise<PostHogClient | null> | null = null;

/**
 * Events raised before the chunk resolves. Bounded: if the network never
 * delivers posthog-js this must not grow without limit, and analytics is
 * never worth leaking memory over.
 */
const queue: QueuedEvent[] = [];
const MAX_QUEUE = 50;

function isConfigured(): boolean {
  return Boolean(process.env.REACT_APP_PUBLIC_POSTHOG_KEY);
}

function hasAnalyticsConsent(): boolean {
  try {
    return CookieConsentService.hasConsent('analytics');
  } catch {
    return false;
  }
}

/** A query string with a parameter that belongs to one booking or payment. */
const BOOKING_QUERY = /\?(?:[^"'\s#]*&)?(?:bookingSessionId|reservationId|order|token|payerId)=[^"'\s#]*/gi;

/**
 * Addresses can name a booking: the payment return page and the links in our
 * emails carry its ids in the query, the guest portal its number in the path.
 * Cookieless visitors are promised anonymity, so those parts never go out.
 */
export function withoutBookingReferences(props: EventProperties): EventProperties {
  return Object.fromEntries(Object.entries(props).map(([key, value]) => {
    if (typeof value !== 'string') return [key, value];
    return [key, value.replace(BOOKING_QUERY, '').replace(/KWL-[A-Z0-9-]+/gi, 'KWL-hidden')];
  }));
}

/** Run after the browser is idle, so loading never competes with hydration. */
function whenIdle(fn: () => void): void {
  if (typeof window === 'undefined') return;
  const ric = (window as unknown as {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  }).requestIdleCallback;
  if (typeof ric === 'function') {
    ric(fn, { timeout: 2000 });
  } else {
    window.setTimeout(fn, 200);
  }
}

/**
 * Bring PostHog's stored opt-in/out decision in line with the cookie banner,
 * without capturing an `$opt_in` event — this runs on every load, and the
 * visitor did not just make a choice.
 */
function syncConsent(instance: PostHogClient): void {
  const status = instance.get_explicit_consent_status();
  const accepted = hasAnalyticsConsent();
  if (accepted && status !== 'granted') {
    instance.opt_in_capturing({ captureEventName: false });
  } else if (!accepted && status === 'granted') {
    instance.opt_out_capturing();
  }
}

function flushQueue(instance: PostHogClient): void {
  while (queue.length) {
    const next = queue.shift();
    if (next) instance.capture(next.event, next.props);
  }
}

/**
 * Fetch and initialise posthog-js. Resolves to null when PostHog is not
 * configured, when the chunk fails to load, or when called during
 * pre-rendering. Safe to call repeatedly — the work happens once.
 */
export function loadPostHog(): Promise<PostHogClient | null> {
  if (client) return Promise.resolve(client);
  if (loadPromise) return loadPromise;
  if (typeof window === 'undefined' || isPrerender() || !isConfigured()) {
    return Promise.resolve(null);
  }

  loadPromise = import(/* webpackChunkName: "posthog" */ 'posthog-js')
    .then(({ default: posthog }) => {
      posthog.init(process.env.REACT_APP_PUBLIC_POSTHOG_KEY as string, {
        api_host: process.env.REACT_APP_PUBLIC_POSTHOG_HOST,
        person_profiles: 'identified_only',
        // Undecided and declined visitors are "opted out", and on_reject
        // captures opted-out visitors cookielessly instead of not at all.
        opt_out_capturing_by_default: true,
        cookieless_mode: 'on_reject',
        // Router's PostHogPageView captures $pageview on every route,
        // including the first; the automatic one would double the first view.
        capture_pageview: false,
        capture_pageleave: true,
        before_send: (event) => {
          if (event && !hasAnalyticsConsent()) {
            event.properties = withoutBookingReferences(event.properties);
          }
          return event;
        },
      });
      syncConsent(posthog);
      client = posthog;
      flushQueue(posthog);
      return posthog;
    })
    .catch(() => {
      // A blocked or failed analytics chunk must never break the page.
      loadPromise = null;
      return null;
    });

  return loadPromise;
}

/**
 * Load PostHog for every visitor once the browser is idle. What it may store
 * and send depends on consent — see the header comment. Called from
 * src/index.tsx on startup (never during pre-rendering).
 */
export function initPostHog(): void {
  whenIdle(() => { void loadPostHog(); });
}

/**
 * Record an event. PostHog itself decides whether it goes out with a cookie
 * identity (consented) or cookieless (everyone else), so callers don't gate on
 * consent. They must leave out anything that identifies a guest or a booking
 * when there is none, as BookingAnalytics.service does.
 */
export function capture(event: string, props?: EventProperties): void {
  if (client) {
    client.capture(event, props);
    return;
  }
  if (queue.length < MAX_QUEUE) queue.push({ event, props });
  void loadPostHog();
}

/**
 * The visitor just accepted analytics: load if needed, then switch from
 * cookieless to normal tracking. This is the only place `$opt_in` is sent.
 */
export function optIn(): void {
  void loadPostHog().then((instance) => instance?.opt_in_capturing());
}

/**
 * The visitor declined or withdrew analytics consent: back to cookieless.
 * If the library has not loaded yet, syncConsent() handles it on load.
 */
export function optOut(): void {
  client?.opt_out_capturing();
}
