import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import type { Locale } from '../../i18n';
import { DatedStayOffer, DatedStayStickyBar, useDatedStay } from './DatedStayOffer.component';
import { saveStayQuote } from './datedStay';

jest.mock('../../hooks/useDisplayRates', () => ({ useDisplayRates: () => ({ crcPerUsd: null, eurPerUsd: null }) }));

function LocationProbe() {
  const location = useLocation();
  return <div data-testid="location">{`${location.pathname}${location.search}`}</div>;
}

/** The part of a listing page this feature touches. */
function Listing({ locale }: { locale: Locale }) {
  const offer = useDatedStay('Geco');
  return (
    <>
      {offer && <DatedStayStickyBar offer={offer} locale={locale} apartmentSlug="Geco" />}
      {offer ? <DatedStayOffer offer={offer} locale={locale} apartmentSlug="Geco" /> : <div data-testid="date-picker" />}
    </>
  );
}

function renderListing(path: string, locale: Locale = 'en') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="*" element={<><Listing locale={locale} /><LocationProbe /></>} />
      </Routes>
    </MemoryRouter>
  );
}

const stay = { arrivalDate: '2099-06-10', departureDate: '2099-06-14', guests: 2 };
const datedPath = `/en/geco/?arrivalDate=${stay.arrivalDate}&departureDate=${stay.departureDate}&guests=${stay.guests}`;

beforeEach(() => window.localStorage.clear());

test('without a stay in the URL the page keeps its date picker', () => {
  renderListing('/en/geco/');
  expect(screen.getByTestId('date-picker')).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Book' })).toBeNull();
});

test('offers the searched stay with the price the results showed', () => {
  saveStayQuote({ slug: 'Geco', ...stay, nonRefundable: false, totalCents: 51000, currency: 'USD' });
  renderListing(datedPath);

  expect(screen.queryByTestId('date-picker')).toBeNull();
  expect(screen.getByRole('heading', { name: 'Your stay' })).toBeInTheDocument();
  expect(screen.getAllByText(/4 nights/).length).toBeGreaterThan(0);
  // Sidebar card and sticky bar.
  expect(screen.getAllByText('$510.00')).toHaveLength(2);
  expect(screen.getAllByRole('button', { name: 'Book' })).toHaveLength(2);
});

test('without a handed-over price it says the total comes before paying', () => {
  renderListing(datedPath);
  expect(screen.getByText('You see the exact total before you pay.')).toBeInTheDocument();
});

test('Book goes to the booking page for this home and stay', () => {
  renderListing(datedPath);
  fireEvent.click(screen.getAllByRole('button', { name: 'Book' })[0]);
  expect(screen.getByTestId('location').textContent).toBe('/en/book?arrivalDate=2099-06-10&departureDate=2099-06-14&guests=2&property=Geco&autoSearch=true&src=listing_offer&book=1');
});

test('Change dates brings the date picker back', () => {
  renderListing(datedPath);
  fireEvent.click(screen.getByRole('button', { name: 'Change dates' }));
  expect(screen.getByTestId('date-picker')).toBeInTheDocument();
  expect(screen.getByTestId('location').textContent).toBe('/en/geco/');
});

test('speaks the page language', () => {
  renderListing(datedPath.replace('/en/', '/es/'), 'es');
  expect(screen.getByRole('heading', { name: 'Tu estadía' })).toBeInTheDocument();
  expect(screen.getAllByRole('button', { name: 'Reservar' })).toHaveLength(2);
});
