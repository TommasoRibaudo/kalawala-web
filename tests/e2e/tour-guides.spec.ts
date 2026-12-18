import { test, expect } from './fixtures/base.fixture';

/**
 * The tour guides sell Exploradores Outdoors day trips and transfers on
 * WhatsApp and must never offer a home stay: the bot routes their messages
 * to tours or transport, and a home guest pulled into a tour flow (or the
 * reverse) is the failure this guards against.
 *
 * Each guide must show its WhatsApp rows with the exact one-fact-per-line
 * requests the bot's routing evals replay, and no booking-search widget, booking
 * prompt or nav "Book now" button. Keep the strings here in step with
 * src/i18n/content/tourOffers.ts.
 */

const tour = (name: string) => ["Hi! I'd like to book a day tour.", `Tour: ${name}`, 'Date:', 'People:', 'Pick-up:'].join('\n');
const transfer = (option: string) =>
  ["Hi! I'd like to book a transfer.", `Option: ${option}`, 'To:', 'Date:', 'People:', 'Pick-up:'].join('\n');
const tourEs = (name: string) =>
  ['¡Hola! Quiero reservar un tour de un día.', `Tour: ${name}`, 'Fecha:', 'Personas:', 'Recogida:'].join('\n');
const transferEs = (option: string) =>
  ['¡Hola! Quiero reservar un traslado.', `Opción: ${option}`, 'Destino:', 'Fecha:', 'Personas:', 'Recogida:'].join('\n');

const GUIDES: { slug: string; en: string[]; es: string[] }[] = [
  {
    slug: 'pacuare-river-rafting-from-puerto-viejo',
    en: [tour('Pacuare rafting, 1 day')],
    es: [tourEs('Rafting en el Pacuare, 1 día')],
  },
  {
    slug: 'reventazon-vs-pacuare-rafting',
    en: [tour('Pacuare rafting, 1 day'), tour('Reventazón rafting, 1 day')],
    es: [tourEs('Rafting en el Pacuare, 1 día'), tourEs('Rafting en el Reventazón, 1 día')],
  },
  {
    slug: 'puerto-viejo-tours-kayak-snorkel-cahuita',
    en: [tour('Caribbean half day'), tour('Caribbean 3-in-1'), tour('Caribbean full day')],
    es: [tourEs('Medio día en el Caribe'), tourEs('Caribe 3 en 1'), tourEs('Día completo en el Caribe')],
  },
  {
    slug: 'transfers-from-puerto-viejo-arenal-tortuguero',
    en: [transfer('Shared shuttle'), transfer('Private transfer')],
    es: [transferEs('Shuttle compartido'), transferEs('Transfer privado')],
  },
];

test.describe('Tour guides', () => {
  for (const guide of GUIDES) {
    for (const locale of ['en', 'es'] as const) {
      test(`${locale}/${guide.slug} offers its tours on WhatsApp and no home booking`, async ({ appPage }) => {
        await appPage.goto(`/${locale}/${guide.slug}`);
        await expect(appPage.locator('h1')).toBeVisible();

        const rows = appPage.locator('.partner-offers__row');
        await expect(rows).toHaveCount(guide[locale].length);
        const prefills = await rows.evaluateAll((links) =>
          links.map((a) => {
            const url = new URL((a as HTMLAnchorElement).href);
            return { number: url.pathname, text: url.searchParams.get('text') };
          }),
        );
        expect(prefills).toEqual(guide[locale].map((text) => ({ number: '/50684632276', text })));

        await expect(appPage.locator('.booking-search-widget')).toHaveCount(0);
        await expect(appPage.locator('.blog-booking-prompt')).toHaveCount(0);
        await expect(appPage.locator('.blog-smoobu-container')).toHaveCount(0);
        await expect(appPage.locator('.nav-cta-btn')).toHaveCount(0);

        await expect(appPage.locator('link[rel="canonical"]')).toHaveAttribute(
          'href',
          `https://www.reservaskalawala.com/${locale}/${guide.slug}/`,
        );
        const jsonLd = await appPage.locator('script[type="application/ld+json"]').allTextContents();
        const types = jsonLd.flatMap((text) => [JSON.parse(text)].flat().map((block: { '@type': string }) => block['@type']));
        expect(types).toContain('TouristTrip');
        expect(types).toContain('FAQPage');
      });
    }
  }
});
