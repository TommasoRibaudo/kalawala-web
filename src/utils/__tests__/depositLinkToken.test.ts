import { readStashedDepositToken } from '../depositLinkToken';

const KEY = 'kalawala_deposit_link_token';

describe('readStashedDepositToken', () => {
  beforeEach(() => window.sessionStorage.clear());

  it('returns the token stashed for the same booking session', () => {
    window.sessionStorage.setItem(KEY, JSON.stringify({ bookingSessionId: 'bs_1', depositAccessToken: 'tok' }));
    expect(readStashedDepositToken('bs_1')).toBe('tok');
  });

  it('never returns a token stashed for a different booking session', () => {
    window.sessionStorage.setItem(KEY, JSON.stringify({ bookingSessionId: 'bs_1', depositAccessToken: 'tok' }));
    expect(readStashedDepositToken('bs_2')).toBeUndefined();
  });

  it('ignores a missing, empty or malformed stash', () => {
    expect(readStashedDepositToken('bs_1')).toBeUndefined();
    window.sessionStorage.setItem(KEY, 'not json');
    expect(readStashedDepositToken('bs_1')).toBeUndefined();
    window.sessionStorage.setItem(KEY, JSON.stringify({ bookingSessionId: 'bs_1', depositAccessToken: '' }));
    expect(readStashedDepositToken('bs_1')).toBeUndefined();
  });
});
