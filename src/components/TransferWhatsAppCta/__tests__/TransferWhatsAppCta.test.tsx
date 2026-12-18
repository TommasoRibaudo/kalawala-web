import { act, fireEvent, render, screen } from '@testing-library/react';
import TransferWhatsAppCta from '../TransferWhatsAppCta.component';
import { trackContactWhatsappClicked } from '../../../services/BookingAnalytics.service';
import { isPrerender } from '../../../utils/isPrerender';

jest.mock('../../../services/BookingAnalytics.service', () => ({
  trackContactWhatsappClicked: jest.fn(),
}));

jest.mock('../../../utils/isPrerender', () => ({ isPrerender: jest.fn(() => false) }));

function decodedText(link: HTMLElement): string {
  const url = new URL(link.getAttribute('href') as string);
  return url.searchParams.get('text') as string;
}

describe('TransferWhatsAppCta', () => {
  afterEach(() => jest.clearAllMocks());

  const quoteButton = (name = 'Get a quote on WhatsApp') => screen.getByRole('link', { name });

  function pickDate(label: string, value: string) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } });
  }

  test('starts on the route the article is about', () => {
    render(<TransferWhatsAppCta locale="en" blogSlug="puertoviejobyplane" from="limon_airport" />);
    expect(screen.getByLabelText('From')).toHaveValue('limon_airport');
    expect(screen.getByLabelText('To')).toHaveValue('puerto_viejo');
  });

  test('a trip that starts in Puerto Viejo goes to San José by default', () => {
    render(<TransferWhatsAppCta locale="en" blogSlug="puerto-viejo-to-san-jose-bus" from="puerto_viejo" />);
    expect(screen.getByLabelText('To')).toHaveValue('san_jose');
  });

  test('never offers the origin as the destination, and swaps when they collide', () => {
    render(<TransferWhatsAppCta locale="en" blogSlug="san-jose-to-puerto-viejo" />);
    const to = screen.getByLabelText('To') as HTMLSelectElement;
    expect(Array.from(to.options).map((o) => o.value)).toEqual(['puerto_viejo', 'limon_airport']);
    fireEvent.change(screen.getByLabelText('From'), { target: { value: 'puerto_viejo' } });
    expect(screen.getByLabelText('To')).toHaveValue('san_jose');
    fireEvent.click(screen.getByRole('button', { name: 'Swap origin and destination' }));
    expect(screen.getByLabelText('From')).toHaveValue('san_jose');
    expect(screen.getByLabelText('To')).toHaveValue('puerto_viejo');
  });

  test('asks for a date before opening WhatsApp', () => {
    render(<TransferWhatsAppCta locale="en" blogSlug="san-jose-to-puerto-viejo" />);
    fireEvent.click(quoteButton());
    expect(screen.getByRole('status')).toHaveTextContent('Pick a date to get your quote.');
    expect(screen.getByLabelText('Date')).toHaveFocus();
    expect(trackContactWhatsappClicked).not.toHaveBeenCalled();
  });

  test('asks how many people are travelling, with no number picked for them', () => {
    render(<TransferWhatsAppCta locale="en" blogSlug="san-jose-to-puerto-viejo" />);
    expect(screen.getByLabelText('Passengers')).toHaveValue('');
    pickDate('Date', '2027-01-08');
    fireEvent.click(quoteButton());
    expect(screen.getByRole('status')).toHaveTextContent('Tell us how many people are travelling.');
    expect(screen.getByLabelText('Passengers')).toHaveFocus();
    expect(trackContactWhatsappClicked).not.toHaveBeenCalled();
  });

  test('writes a one-way quote request for the bot', () => {
    render(<TransferWhatsAppCta locale="en" blogSlug="san-jose-to-puerto-viejo" />);
    pickDate('Date', '2027-01-08');
    pickDate('Passengers', '3');
    const link = quoteButton();
    expect(link.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/50684632276\?text=/);
    expect(link).toHaveAttribute('target', '_blank');
    expect(decodedText(link)).toBe([
      "Hi! I'd like a quote for a private transfer.",
      'From: San José',
      'To: Puerto Viejo',
      'Date: Friday, January 8, 2027',
      'One way',
      'Passengers: 3',
    ].join('\n'));
  });

  test('adds the return date for a round trip, and needs it before sending', () => {
    render(<TransferWhatsAppCta locale="en" blogSlug="puertoviejobyplane" from="limon_airport" />);
    pickDate('Date', '2027-01-08');
    fireEvent.click(screen.getByLabelText('Return trip'));
    fireEvent.click(quoteButton());
    expect(screen.getByRole('status')).toHaveTextContent('Pick the date of your return trip too.');
    pickDate('Return date', '2027-01-15');
    pickDate('Passengers', '9');
    expect(decodedText(quoteButton())).toBe([
      "Hi! I'd like a quote for a private transfer.",
      'From: Limón Airport',
      'To: Puerto Viejo',
      'Date: Friday, January 8, 2027',
      'Return: Friday, January 15, 2027',
      'Passengers: 9+',
    ].join('\n'));
  });

  test('clears a return date that falls before the new outbound date', () => {
    render(<TransferWhatsAppCta locale="en" blogSlug="san-jose-to-puerto-viejo" />);
    pickDate('Date', '2027-01-08');
    fireEvent.click(screen.getByLabelText('Return trip'));
    pickDate('Return date', '2027-01-10');
    pickDate('Date', '2027-01-12');
    expect(screen.getByLabelText('Return date')).toHaveValue('');
  });

  test('writes the message in the page language', () => {
    render(<TransferWhatsAppCta locale="es" blogSlug="puertoviejobyplane" from="limon_airport" />);
    expect(screen.getByRole('heading', { name: '¿Necesitas un transfer privado?' })).toBeInTheDocument();
    pickDate('Fecha', '2027-01-08');
    pickDate('Pasajeros', '2');
    expect(decodedText(quoteButton('Cotizar por WhatsApp'))).toBe([
      '¡Hola! Quiero cotizar un transfer privado.',
      'Desde: Aeropuerto de Limón',
      'Hasta: Puerto Viejo',
      'Fecha: viernes, 8 de enero de 2027',
      'Solo ida',
      'Pasajeros: 2',
    ].join('\n'));
  });

  test('tracks the trip, the group size, the guide and how far ahead it is', () => {
    jest.useFakeTimers().setSystemTime(new Date(2027, 0, 1, 12));
    try {
      render(<TransferWhatsAppCta locale="en" blogSlug="puerto-viejo-to-san-jose-bus" from="puerto_viejo" />);
      pickDate('Date', '2027-01-08');
      fireEvent.click(screen.getByLabelText('Return trip'));
      pickDate('Return date', '2027-01-15');
      pickDate('Passengers', '4');
      fireEvent.click(quoteButton());
      expect(trackContactWhatsappClicked).toHaveBeenCalledWith({
        location: 'blog_transfer',
        language: 'en',
        transfer_route: 'san_jose',
        transfer_from: 'puerto_viejo',
        transfer_to: 'san_jose',
        transfer_round_trip: true,
        transfer_days_ahead: 7,
        transfer_passengers: 4,
        blog_slug: 'puerto-viejo-to-san-jose-bus',
      });
    } finally {
      jest.useRealTimers();
    }
  });

  describe('floating WhatsApp icon', () => {
    function scrollTo(y: number) {
      act(() => {
        Object.defineProperty(window, 'scrollY', { value: y, configurable: true });
        window.dispatchEvent(new Event('scroll'));
      });
    }
    afterEach(() => scrollTo(0));

    test('stays hidden at the top of the article', () => {
      render(<TransferWhatsAppCta locale="en" blogSlug="puertoviejobyplane" />);
      expect(screen.queryByRole('link', { name: 'Book a private transfer on WhatsApp' })).not.toBeInTheDocument();
    });

    test('appears once the reader scrolls and opens a route-neutral chat', () => {
      render(<TransferWhatsAppCta locale="en" blogSlug="puertoviejobyplane" />);
      scrollTo(900);
      const icon = screen.getByRole('link', { name: 'Book a private transfer on WhatsApp' });
      expect(decodedText(icon)).toBe("Hi! I'd like to book a private transfer to Puerto Viejo.");
      fireEvent.click(icon);
      expect(trackContactWhatsappClicked).toHaveBeenCalledWith({
        location: 'blog_transfer_float',
        language: 'en',
        blog_slug: 'puertoviejobyplane',
      });
    });

    test('steps aside while the chat prompt bubble is open', async () => {
      render(<TransferWhatsAppCta locale="en" blogSlug="puertoviejobyplane" />);
      scrollTo(900);
      const bubble = document.createElement('div');
      bubble.className = 'chat-launcher__ask';
      await act(async () => {
        document.body.appendChild(bubble);
        await new Promise((r) => requestAnimationFrame(() => r(null)));
      });
      expect(screen.queryByRole('link', { name: 'Book a private transfer on WhatsApp' })).not.toBeInTheDocument();
      bubble.remove();
    });

    test('is left out of the react-snap snapshot', () => {
      (isPrerender as jest.Mock).mockReturnValue(true);
      try {
        render(<TransferWhatsAppCta locale="en" blogSlug="puertoviejobyplane" />);
        scrollTo(900);
        expect(document.querySelector('.transfer-whatsapp-float')).toBeNull();
      } finally {
        (isPrerender as jest.Mock).mockReturnValue(false);
      }
    });
  });
});
