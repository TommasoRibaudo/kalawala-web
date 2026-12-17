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

  test('opens the reservations WhatsApp with the route already written', () => {
    render(<TransferWhatsAppCta locale="en" blogSlug="san-jose-to-puerto-viejo" />);
    const sanJose = screen.getByRole('link', { name: 'From San José' });
    expect(sanJose.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/50684632276\?text=/);
    expect(decodedText(sanJose)).toBe("Hi! I'd like to book a private transfer from San José to Puerto Viejo.");
    expect(sanJose).toHaveAttribute('target', '_blank');
  });

  test('puts the route the article is about first', () => {
    render(<TransferWhatsAppCta locale="en" blogSlug="puertoviejobyplane" primaryRoute="limon_airport" />);
    const links = screen.getAllByRole('link');
    expect(links.map((l) => l.textContent)).toEqual(['From Limón Airport', 'From San José']);
  });

  test('writes the message in the page language', () => {
    render(<TransferWhatsAppCta locale="es" blogSlug="puertoviejobyplane" primaryRoute="limon_airport" />);
    expect(screen.getByRole('heading', { name: '¿Necesitas transporte a Puerto Viejo?' })).toBeInTheDocument();
    const limon = screen.getByRole('link', { name: 'Desde el aeropuerto de Limón' });
    expect(decodedText(limon)).toBe('¡Hola! Quiero reservar un transfer privado del aeropuerto de Limón a Puerto Viejo.');
  });

  test('tracks the click with route and guide', () => {
    render(<TransferWhatsAppCta locale="en" blogSlug="puerto-viejo-to-cahuita-and-limon" primaryRoute="limon_airport" />);
    fireEvent.click(screen.getByRole('link', { name: 'From Limón Airport' }));
    expect(trackContactWhatsappClicked).toHaveBeenCalledWith({
      location: 'blog_transfer',
      language: 'en',
      transfer_route: 'limon_airport',
      blog_slug: 'puerto-viejo-to-cahuita-and-limon',
    });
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
