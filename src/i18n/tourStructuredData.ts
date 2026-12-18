import type { Locale } from './locales';
import type { RouteKey } from '../routes.config';
import { canonicalUrl } from './seo';

/**
 * JSON-LD for the tour guides (Exploradores Outdoors day trips and transfers,
 * booked through us on WhatsApp): one TouristTrip per option the page sells,
 * and the page's FAQ as an FAQPage. Lives next to structuredData.ts, which
 * holds the listings' VacationRental blocks.
 *
 * Prices are the operator's rack rates before Costa Rica's 13% IVA, so each
 * Offer says the tax is not included rather than quoting a gross figure.
 * The operator is named but not linked: we send readers to WhatsApp, not to
 * its website.
 */

export interface TourTrip {
  name: string;
  description: string;
  /** USD per person, before IVA. */
  price: number;
}

export interface FaqItem {
  q: string;
  a: string;
}

const OPERATOR = { '@type': 'Organization', name: 'Exploradores Outdoors' } as const;
const SELLER = { '@type': 'Organization', name: 'Reservas Kalawala', url: 'https://www.reservaskalawala.com/' } as const;

export function touristTripJsonLd(routeKey: RouteKey, locale: Locale, trips: TourTrip[]) {
  const url = canonicalUrl(routeKey, locale);
  return trips.map((trip) => ({
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: trip.name,
    description: trip.description,
    url,
    inLanguage: locale,
    provider: OPERATOR,
    offers: {
      '@type': 'Offer',
      price: trip.price,
      priceCurrency: 'USD',
      url,
      seller: SELLER,
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: trip.price,
        priceCurrency: 'USD',
        referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitText: 'person' },
        valueAddedTaxIncluded: false,
      },
    },
  }));
}

export function faqPageJsonLd(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}
