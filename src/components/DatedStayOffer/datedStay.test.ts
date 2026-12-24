import { bookStayPath, datedListingUrl, otherHomesPath, parseDatedStay, QUOTE_TTL_MS, readStayQuote, saveStayQuote } from './datedStay';

const today = '2027-01-10';
const stayQuery = '?arrivalDate=2027-02-01&departureDate=2027-02-05&guests=4';

describe('parseDatedStay', () => {
  it('reads a valid future stay', () => {
    expect(parseDatedStay(stayQuery, 'Geco', today)).toEqual({ arrivalDate: '2027-02-01', departureDate: '2027-02-05', guests: 4, nights: 4, nonRefundable: false, withPet: false });
  });

  it('carries the rate and pets', () => {
    const stay = parseDatedStay(`${stayQuery}&rate=nonrefundable&pets=1`, 'Geco', today);
    expect(stay?.nonRefundable).toBe(true);
    expect(stay?.withPet).toBe(true);
  });

  it.each([
    ['no stay', ''],
    ['a past arrival', '?arrivalDate=2027-01-01&departureDate=2027-01-05&guests=2'],
    ['an inverted range', '?arrivalDate=2027-02-05&departureDate=2027-02-01&guests=2'],
    ['a malformed date', '?arrivalDate=2027-2-1&departureDate=2027-02-05&guests=2'],
    ['no guests', '?arrivalDate=2027-02-01&departureDate=2027-02-05'],
    ['more guests than the home sleeps', '?arrivalDate=2027-02-01&departureDate=2027-02-05&guests=6'],
  ])('ignores %s', (_label, query) => {
    expect(parseDatedStay(query, 'Geco', today)).toBeNull();
  });
});

describe('links', () => {
  const stay = parseDatedStay(`${stayQuery}&rate=nonrefundable`, 'Geco', today)!;

  it('puts the stay on the listing URL', () => {
    expect(datedListingUrl('/es/geco', stay)).toBe('/es/geco?arrivalDate=2027-02-01&departureDate=2027-02-05&guests=4&rate=nonrefundable');
  });

  it('sends Book to the booking page with this home and book=1', () => {
    const url = new URL(bookStayPath('/es/book', stay, 'Geco'), 'https://x');
    expect(url.pathname).toBe('/es/book');
    expect(Object.fromEntries(url.searchParams)).toEqual({ arrivalDate: '2027-02-01', departureDate: '2027-02-05', guests: '4', rate: 'nonrefundable', property: 'Geco', autoSearch: 'true', src: 'listing_offer', book: '1' });
  });

  it('lists the other homes without featuring this one', () => {
    const url = new URL(otherHomesPath('/en/book', stay), 'https://x');
    expect(url.searchParams.get('property')).toBeNull();
    expect(url.searchParams.get('book')).toBeNull();
    expect(url.searchParams.get('autoSearch')).toBe('true');
  });
});

describe('quote hand-over', () => {
  beforeEach(() => window.localStorage.clear());
  // Villa Mar sleeps two.
  const stay = parseDatedStay('?arrivalDate=2027-02-01&departureDate=2027-02-05&guests=2', 'VillaMar', today)!;

  it('returns the price the results card showed for the same home and stay', () => {
    saveStayQuote({ slug: 'VillaMar', arrivalDate: stay.arrivalDate, departureDate: stay.departureDate, guests: stay.guests, nonRefundable: false, totalCents: 74000, currency: 'USD' }, 1000);
    expect(readStayQuote('VillaMar', stay, 2000)?.totalCents).toBe(74000);
  });

  it('does not match another home, other guests or the other rate', () => {
    saveStayQuote({ slug: 'Geco', arrivalDate: stay.arrivalDate, departureDate: stay.departureDate, guests: stay.guests, nonRefundable: false, totalCents: 1, currency: 'USD' }, 1000);
    saveStayQuote({ slug: 'VillaMar', arrivalDate: stay.arrivalDate, departureDate: stay.departureDate, guests: stay.guests + 1, nonRefundable: false, totalCents: 2, currency: 'USD' }, 1000);
    saveStayQuote({ slug: 'VillaMar', arrivalDate: stay.arrivalDate, departureDate: stay.departureDate, guests: stay.guests, nonRefundable: true, totalCents: 3, currency: 'USD' }, 1000);
    expect(readStayQuote('VillaMar', stay, 2000)).toBeNull();
  });

  it('drops a price older than the TTL', () => {
    saveStayQuote({ slug: 'VillaMar', arrivalDate: stay.arrivalDate, departureDate: stay.departureDate, guests: stay.guests, nonRefundable: false, totalCents: 74000, currency: 'USD' }, 0);
    expect(readStayQuote('VillaMar', stay, QUOTE_TTL_MS)).toBeNull();
  });

  it('survives unreadable storage', () => {
    window.localStorage.setItem('kalawala_listing_quotes', '{not json');
    expect(readStayQuote('VillaMar', stay)).toBeNull();
  });
});
