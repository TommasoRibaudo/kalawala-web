/**
 * Portal session, and the removal of the old password cache.
 */

import {
  clearPortalSession,
  persistPortalSession,
  purgeLegacyPortalCredentials,
  readPortalToken,
} from '../PortalSession.service';

beforeEach(() => {
  window.sessionStorage.clear();
  window.localStorage.clear();
});

// ── session token ────────────────────────────────────────────────────────────

test('persists and reads back a portal session token', () => {
  expect(readPortalToken()).toBeNull();

  persistPortalSession('token-abc', 'KWL-ABCD1234');

  expect(readPortalToken()).toBe('token-abc');
});

test('clearing the session removes the token', () => {
  persistPortalSession('token-abc', 'KWL-ABCD1234');
  clearPortalSession();

  expect(readPortalToken()).toBeNull();
});

test('the session token lives in sessionStorage, not localStorage', () => {
  // It must not survive a browser restart.
  persistPortalSession('token-abc', 'KWL-ABCD1234');

  expect(window.sessionStorage.getItem('kalawala_portal_token')).toBe('token-abc');
  expect(window.localStorage.getItem('kalawala_portal_token')).toBeNull();
});

// ── retired password cache ───────────────────────────────────────────────────

test('purging deletes passwords an earlier version saved in localStorage', () => {
  window.localStorage.setItem(
    'kalawala_portal_credentials',
    JSON.stringify([{ reservationPublicId: 'KWL-AAAA1111', password: 'first-password', savedAt: '2026-12-01T00:00:00.000Z' }])
  );

  purgeLegacyPortalCredentials();

  expect(window.localStorage.getItem('kalawala_portal_credentials')).toBeNull();
});

test('purging leaves everything else in storage alone', () => {
  window.localStorage.setItem('kalawala_portal_no_password', JSON.stringify(['KWL-BBBB2222']));
  persistPortalSession('token-abc', 'KWL-ABCD1234');

  purgeLegacyPortalCredentials();

  expect(window.localStorage.getItem('kalawala_portal_no_password')).toBe(JSON.stringify(['KWL-BBBB2222']));
  expect(readPortalToken()).toBe('token-abc');
});
