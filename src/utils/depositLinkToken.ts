/**
 * The deposit access token from a deposit-reminder link, after it has been
 * taken out of the address bar.
 *
 * Reminder emails link to /book?bookingSessionId=…&depositAccessToken=…. The
 * token is a bearer credential for that hold (it reads the guest's booking
 * and uploads the payment receipt), and every analytics tag on the page
 * reports the full page URL: GA4 as page_location, PostHog as $current_url,
 * Meta Pixel as dl. So an inline script at the top of public/index.html moves
 * the token out of the URL and into sessionStorage before any of them runs,
 * and the booking page reads it back from here.
 *
 * The storage key and shape are shared with that inline script: change them
 * in both places.
 */
const STORAGE_KEY = 'kalawala_deposit_link_token';

/**
 * The token stashed for this booking session, if the visitor arrived on its
 * deposit link in this tab. Tied to the session id so a token left over from
 * an earlier link is never sent with a different booking.
 */
export function readStashedDepositToken(bookingSessionId: string): string | undefined {
  try {
    const parsed: unknown = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) ?? 'null');
    if (typeof parsed !== 'object' || parsed === null) return undefined;
    const { bookingSessionId: stashedId, depositAccessToken } = parsed as Record<string, unknown>;
    if (stashedId !== bookingSessionId || typeof depositAccessToken !== 'string' || !depositAccessToken) return undefined;
    return depositAccessToken;
  } catch {
    return undefined;
  }
}
