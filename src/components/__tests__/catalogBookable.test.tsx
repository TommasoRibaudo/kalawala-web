/**
 * Homes deleted in Smoobu (bookable: false in GET /api/properties) drop out of
 * the grids, and their listing page swaps the booking sidebar for a notice.
 */
import React from 'react';
import { act, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import OurHomes from '../OurHomes/OurHomes.component';
import OurOtherHomes from '../OurOtherHomes/OurOtherHomes.component';
import OtherListings from '../../pages/Listing/components/OtherListings/OtherListings.component';
import Footer from '../Footer/Footer.component';
import ListingGeco from '../../pages/Listing/staticPages/ListingGeco.page';
import { houseDataEngList, homesSnippet } from '../../utils/constants';
import { markNotBookable, primePropertyCatalog, resetPropertyCatalog } from '../../services/PropertyCatalog.service';
import { resetCalendarMonthCache } from '../../services/calendarMonthCache';
import type { CatalogProperty } from '../../services/BookingApi.service';

jest.mock('../../pages/Listing/components/ImagesContainer/ImagesContainer.component', () => () => <div data-testid="images-container" />);
jest.mock('../../components/FixedNavigation/FixedNavigation.component', () => () => <nav data-testid="fixed-navigation" />);

const ENGINE_SLUGS = ['Geco', 'Rana', 'Tucano', 'Pappagallo', 'VillaMar', 'VillaCoral', 'Areka', 'Plumeria', 'Giulia', 'Delfin', 'Lirio'];

function catalogWithout(...notBookable: string[]): CatalogProperty[] {
  return ENGINE_SLUGS.map((slug) => ({
    propertyId: `id-${slug}`, slug, name: slug, guestCapacity: 2, thumbnailUrl: '', amenities: [],
    petFriendly: false, bookable: !notBookable.includes(slug), parentSlug: null, unitSlugs: [],
  }));
}

const originalFetch = global.fetch;

beforeEach(() => {
  resetPropertyCatalog();
  resetCalendarMonthCache();
  window.scrollTo = jest.fn();
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: jest.fn().mockImplementation((query: string) => ({
      matches: false, media: query, onchange: null,
      addListener: jest.fn(), removeListener: jest.fn(), addEventListener: jest.fn(), removeEventListener: jest.fn(), dispatchEvent: jest.fn(),
    })),
  });
  // Calendar and rates are not under test here; every request fails, which the
  // page already treats as "no live price".
  global.fetch = jest.fn(() => Promise.reject(new Error('offline'))) as unknown as typeof fetch;
});

afterEach(() => {
  global.fetch = originalFetch;
  resetPropertyCatalog();
  resetCalendarMonthCache();
});

function renderAt(path: string, ui: React.ReactElement) {
  return render(<MemoryRouter initialEntries={[path]}>{ui}</MemoryRouter>);
}

describe('grids', () => {
  test('the home page grid leaves out a deleted home and keeps the others in order', () => {
    primePropertyCatalog(catalogWithout('Geco'));
    renderAt('/', <OurHomes houseDataList={houseDataEngList} />);

    expect(screen.queryByText('Casa Geco')).not.toBeInTheDocument();
    const names = houseDataEngList.filter((h) => h.houseLangCode !== 'Geco').map((h) => h.name);
    const rendered = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
    expect(rendered).toEqual(names);
  });

  test('with every home bookable the grid is exactly the hard-coded list', () => {
    primePropertyCatalog(catalogWithout());
    renderAt('/', <OurHomes houseDataList={houseDataEngList} />);
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(houseDataEngList.map((h) => h.name));
  });

  test('the grid updates when the engine refuses a home on this page', () => {
    renderAt('/', <OurHomes houseDataList={houseDataEngList} />);
    expect(screen.getByText('Casa Rana')).toBeInTheDocument();

    act(() => markNotBookable('Rana'));

    expect(screen.queryByText('Casa Rana')).not.toBeInTheDocument();
  });

  test('related homes on a listing page leave out a deleted home', () => {
    primePropertyCatalog(catalogWithout('Geco'));
    renderAt('/es/rana/', <OtherListings listings={homesSnippet} currentListing="RanaES" />);

    expect(screen.queryByText('Geco')).not.toBeInTheDocument();
    expect(screen.getByText('Tucano')).toBeInTheDocument();
  });

  test('the villa section disappears when both villas are deleted', () => {
    primePropertyCatalog(catalogWithout('VillaMar', 'VillaCoral'));
    renderAt('/', <OurOtherHomes />);

    expect(screen.queryByText('Villa Mar')).not.toBeInTheDocument();
    expect(screen.queryByText('Villa Coral')).not.toBeInTheDocument();
    expect(screen.getByText('Casa Plumeria')).toBeInTheDocument();
  });

  test('the footer list leaves out a deleted home', () => {
    primePropertyCatalog(catalogWithout('Delfin'));
    renderAt('/', <Footer locale="en" />);

    expect(screen.queryByRole('link', { name: 'Casa Delfines' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Casa Geco' })).toBeInTheDocument();
  });
});

describe('listing page', () => {
  test('a bookable home shows its booking sidebar and no notice', () => {
    primePropertyCatalog(catalogWithout());
    renderAt('/en/geco/', <ListingGeco />);

    expect(screen.getByRole('button', { name: /search availability/i })).toBeInTheDocument();
    expect(screen.queryByText('Not available for booking right now')).not.toBeInTheDocument();
  });

  test.each([
    ['en', '/en/geco/', 'Not available for booking right now', 'Casa Geco is not taking bookings at the moment. These homes are:', '/en/rana/', '/en/book'],
    ['es', '/es/geco/', 'No disponible para reservar en este momento', 'Casa Geco no acepta reservas por ahora. Estas casas sí:', '/es/rana/', '/es/book'],
  ])('a deleted home keeps its page but offers no booking (%s)', (_locale, path, title, body, ranaHref, bookHref) => {
    primePropertyCatalog(catalogWithout('Geco', 'Tucano'));
    renderAt(path, <ListingGeco />);

    // Same page: heading and copy are still there.
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(screen.getByTestId('images-container')).toBeInTheDocument();

    // No date picker, price calendar or Book/Search button.
    expect(screen.queryByRole('button', { name: /search availability|buscar disponibilidad/i })).not.toBeInTheDocument();
    expect(document.querySelector('.booking-search-widget')).toBeNull();
    expect(document.querySelector('.price-confirmation-section')).toBeNull();

    const notice = screen.getByRole('status', { name: title });
    expect(within(notice).getByText(body)).toBeInTheDocument();
    // Suggests the homes that can be booked, not itself or other deleted ones.
    expect(within(notice).getByRole('link', { name: 'Casa Rana' })).toHaveAttribute('href', ranaHref);
    expect(within(notice).queryByRole('link', { name: 'Casa Geco' })).not.toBeInTheDocument();
    expect(within(notice).queryByRole('link', { name: 'Casa Tucano' })).not.toBeInTheDocument();
    expect(within(notice).getAllByRole('link').pop()).toHaveAttribute('href', bookHref);
  });

  test('a 404 property_not_bookable from the calendar swaps the sidebar for the notice', async () => {
    global.fetch = jest.fn(async (url: unknown) => {
      if (String(url).includes('/api/calendar/Geco')) {
        return new Response(JSON.stringify({ error: { code: 'property_not_bookable', message: 'This home is not available for booking right now.' } }), {
          status: 404, headers: { 'Content-Type': 'application/json' },
        });
      }
      throw new Error('offline');
    }) as unknown as typeof fetch;

    renderAt('/en/geco/', <ListingGeco />);
    expect(screen.getByRole('button', { name: /search availability/i })).toBeInTheDocument();

    expect(await screen.findByRole('status', { name: 'Not available for booking right now' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /search availability/i })).not.toBeInTheDocument();
  });
});
