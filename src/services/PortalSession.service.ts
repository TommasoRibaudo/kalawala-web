const tokenKey = 'kalawala_portal_token';
const reservationKey = 'kalawala_portal_reservation_id';
/** localStorage key of the retired password cache. Only ever removed now. */
const legacyCredentialCacheKey = 'kalawala_portal_credentials';

// ---------------------------------------------------------------------------
// Session token helpers (sessionStorage — cleared on tab close)
// ---------------------------------------------------------------------------

export function readPortalToken(): string | null {
  try {
    return window.sessionStorage.getItem(tokenKey);
  } catch {
    return null;
  }
}

export function persistPortalSession(token: string, reservationPublicId: string): void {
  try {
    window.sessionStorage.setItem(tokenKey, token);
    window.sessionStorage.setItem(reservationKey, reservationPublicId);
  } catch {
    // Non-critical — the detail page handles missing token gracefully.
  }
}

export function clearPortalSession(): void {
  try {
    window.sessionStorage.removeItem(tokenKey);
    window.sessionStorage.removeItem(reservationKey);
  } catch {
    // Non-critical.
  }
}

// ---------------------------------------------------------------------------
// Retired password cache
//
// The site used to keep reservation ID + password pairs in localStorage so a
// returning guest's login form came pre-filled. localStorage is readable by
// every script that runs on the site, including the third-party ones (chat
// widget, analytics tags), so one compromised tag could have collected guests'
// passwords and with them the power to view or cancel their bookings. Hashing
// would not have helped: whatever is stored has to be enough to log in, so it
// is as good as the password.
//
// Nothing writes it any more. The browser's own password manager does the
// remembering (the login form is marked up for it, see Portal.page.tsx), and
// page scripts cannot read that store. DO NOT bring a password, or anything
// derived from one, back into localStorage or sessionStorage beyond the
// tab-scoped checkout hand-off in Booking.page.tsx.
// ---------------------------------------------------------------------------

/**
 * Delete passwords an earlier version of the site saved in this browser.
 * Called on every page load from src/index.tsx.
 */
export function purgeLegacyPortalCredentials(): void {
  try {
    window.localStorage.removeItem(legacyCredentialCacheKey);
  } catch {
    // Storage unavailable: nothing was saved there either.
  }
}

// ---------------------------------------------------------------------------
// Bookings made without a portal password
//
// The portal password is optional at checkout and the API refuses to sign in a
// booking that has none. Remember those reservation IDs in this browser so the
// confirmation page shows how to reach us instead of a sign-in that will fail.
// ---------------------------------------------------------------------------

const noPortalAccessKey = 'kalawala_portal_no_password';
const MAX_NO_PORTAL_ACCESS = 20;

function readNoPortalAccessList(): string[] {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(noPortalAccessKey) ?? '[]');
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

/** Record that this reservation was booked without a portal password. */
export function markNoPortalAccess(reservationPublicId: string): void {
  try {
    const list = [reservationPublicId, ...readNoPortalAccessList().filter((id) => id !== reservationPublicId)];
    window.localStorage.setItem(noPortalAccessKey, JSON.stringify(list.slice(0, MAX_NO_PORTAL_ACCESS)));
  } catch {
    // Non-critical: the portal login refuses the booking anyway.
  }
}

/** True when this browser booked the reservation without a portal password. */
export function hasNoPortalAccess(reservationPublicId: string): boolean {
  return readNoPortalAccessList().includes(reservationPublicId);
}
