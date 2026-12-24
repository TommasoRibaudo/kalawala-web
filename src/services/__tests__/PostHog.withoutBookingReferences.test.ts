import { withoutBookingReferences } from '../PostHog.service';

describe('withoutBookingReferences', () => {
  it('drops the query of addresses that name a booking or payment', () => {
    expect(withoutBookingReferences({
      $current_url: 'https://www.reservaskalawala.com/en/book/return?code=1&order=KWL-7H3K9QPA-2&auth=123',
      $referrer: 'https://www.reservaskalawala.com/en/book?bookingSessionId=abc#top',
    })).toEqual({
      $current_url: 'https://www.reservaskalawala.com/en/book/return',
      $referrer: 'https://www.reservaskalawala.com/en/book#top',
    });
  });

  it('hides booking numbers in paths and in clicked links, and keeps the rest of the link', () => {
    expect(withoutBookingReferences({
      $pathname: '/en/portal/KWL-7H3K9QPA',
      $elements_chain: 'a:href="/en/portal?reservationId=KWL-7H3K9QPA"text="Manage";div',
    })).toEqual({
      $pathname: '/en/portal/KWL-hidden',
      $elements_chain: 'a:href="/en/portal"text="Manage";div',
    });
  });

  it('leaves campaign and search parameters alone', () => {
    const props = { $current_url: 'https://www.reservaskalawala.com/en/book?arrivalDate=2027-01-02&utm_source=ig', guests: 2, automatic: true };
    expect(withoutBookingReferences(props)).toEqual(props);
  });
});
