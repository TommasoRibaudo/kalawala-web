import { test, expect } from './fixtures/base.fixture';
import propertiesResponse from './mocks/properties-response.json';

/**
 * A home deleted in Smoobu comes back from GET /api/properties with
 * `bookable: false`. The site hides it from its grids and keeps its listing
 * page up, without a way to book (booking-server
 * docs/multi-client/listing-lifecycle-plan.md, 2.6).
 */
const gecoDeleted = {
  properties: propertiesResponse.properties.map((p) => (p.slug === 'Geco' ? { ...p, bookable: false } : p)),
};

test.describe('Catalog: a home that is not bookable', () => {
  test.beforeEach(async ({ appPage }) => {
    // Registered after the fixture's default, so this one answers.
    await appPage.route('**/api/properties', (route) =>
      route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(gecoDeleted) }),
    );
    await appPage.route('**/api/calendar/**', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ month: '2099-07', days: [], stats: { availableNightCount: 0, averagePriceCents: 0 } }),
      }),
    );
  });

  test('the home page grid leaves it out', async ({ appPage }) => {
    await appPage.goto('/');

    const grid = appPage.locator('#house-list');
    await expect(grid.getByRole('heading', { name: 'Casa Rana' })).toBeVisible();
    await expect(grid.getByRole('heading', { name: 'Casa Geco' })).toHaveCount(0);
  });

  test('its listing page stays up and says it cannot be booked', async ({ appPage }) => {
    await appPage.goto('/en/geco/');

    await expect(appPage.getByRole('heading', { name: 'Casa Geco', level: 1 })).toBeVisible();
    const notice = appPage.getByRole('status', { name: 'Not available for booking right now' });
    await expect(notice).toBeVisible();
    await expect(notice.getByRole('link', { name: 'Casa Rana' })).toHaveAttribute('href', '/en/rana/');
    await expect(appPage.locator('.booking-search-widget')).toHaveCount(0);
    await expect(appPage.locator('.other-listings-container').getByRole('heading', { name: 'Geco' })).toHaveCount(0);
  });

  test('the Spanish listing page says it too', async ({ appPage }) => {
    await appPage.goto('/es/geco/');

    await expect(appPage.getByRole('status', { name: 'No disponible para reservar en este momento' })).toBeVisible();
    await expect(appPage.locator('.booking-search-widget')).toHaveCount(0);
  });

  test('other listing pages still offer booking', async ({ appPage }) => {
    await appPage.goto('/en/rana/');

    await expect(appPage.locator('.booking-search-widget')).toBeVisible();
    await expect(appPage.getByRole('status', { name: 'Not available for booking right now' })).toHaveCount(0);
  });
});
