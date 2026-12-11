import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import BlogBookingPrompt, { localizedMonthName } from '../BlogBookingPrompt.component';

jest.mock('posthog-js', () => ({ __esModule: true, default: { capture: jest.fn() }, capture: jest.fn() }));

function Location() {
  const location = useLocation();
  return <div data-testid="location">{location.pathname + location.search}</div>;
}

function renderPrompt(ui: React.ReactElement) {
  return render(
    <MemoryRouter initialEntries={['/en/weather-puerto-viejo/']}>
      <Routes>
        <Route path="*" element={<>{ui}<Location /></>} />
      </Routes>
    </MemoryRouter>
  );
}

describe('BlogBookingPrompt', () => {
  beforeEach(() => {
    jest.useFakeTimers().setSystemTime(new Date('2026-06-01T12:00:00Z'));
  });
  afterEach(() => {
    jest.useRealTimers();
  });

  test('names the month on a monthly weather page', () => {
    renderPrompt(<BlogBookingPrompt locale="en" topic="weather" month="december" />);
    expect(screen.getByRole('heading', { name: 'Coming in December?' })).toBeInTheDocument();
  });

  test('uses the bus copy on transport guides', () => {
    renderPrompt(<BlogBookingPrompt locale="es" topic="bus" />);
    expect(screen.getByRole('heading', { name: '¿Llegas en bus a Puerto Viejo?' })).toBeInTheDocument();
  });

  test('localizes month names', () => {
    expect(localizedMonthName('december', 'es')).toBe('diciembre');
    expect(localizedMonthName('march', 'de')).toBe('März');
  });

  test('a search started here is attributed to the blog', () => {
    renderPrompt(<BlogBookingPrompt locale="en" topic="weather" />);
    fireEvent.click(screen.getByRole('button', { name: /select your dates/i }));
    fireEvent.click(screen.getByRole('button', { name: 'June 20' }));
    fireEvent.click(screen.getByRole('button', { name: 'June 25' }));
    fireEvent.click(screen.getByRole('button', { name: /search availability/i }));
    expect(screen.getByTestId('location')).toHaveTextContent('src=widget_blog');
    expect(screen.getByTestId('location')).toHaveTextContent('arrivalDate=2026-06-20');
  });
});
