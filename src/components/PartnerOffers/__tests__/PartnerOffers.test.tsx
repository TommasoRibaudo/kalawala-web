import { fireEvent, render, screen } from '@testing-library/react';
import PartnerOffers from '../PartnerOffers.component';
import { trackContactWhatsappClicked } from '../../../services/BookingAnalytics.service';

jest.mock('../../../services/BookingAnalytics.service', () => ({
  trackContactWhatsappClicked: jest.fn(),
}));

jest.mock('../../../utils/isPrerender', () => ({ isPrerender: jest.fn(() => true) }));

function prefillOf(link: HTMLElement): string {
  const url = new URL(link.getAttribute('href') as string);
  expect(url.origin + url.pathname).toBe('https://wa.me/50684632276');
  return url.searchParams.get('text') as string;
}

describe('PartnerOffers', () => {
  afterEach(() => jest.clearAllMocks());

  test('shows only the offers asked for, in that order, under one heading', () => {
    render(<PartnerOffers locale="en" blogSlug="gettingtogandoca" offers={['rental', 'tour']} />);
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveTextContent('Quads, scooters and buggies');
    expect(links[1]).toHaveTextContent('Guided quad and buggy tours');
    expect(screen.getByText('We can arrange it for you on WhatsApp')).toBeInTheDocument();
    expect(screen.queryByText('Private transfer')).not.toBeInTheDocument();
  });

  test('each row opens the reservations WhatsApp with its own request', () => {
    render(<PartnerOffers locale="es" blogSlug="things-to-do-puerto-viejo" offers={['rental', 'tour', 'transfer']} />);
    const [rental, tour, transfer] = screen.getAllByRole('link');
    expect(prefillOf(rental)).toBe('¡Hola! Quiero alquilar un scooter o una cuadra.');
    expect(prefillOf(tour)).toBe('¡Hola! Quiero reservar un tour en cuadra o buggy.');
    expect(prefillOf(transfer)).toBe('¡Hola! Quiero cotizar un transfer privado.');
  });

  test("a transfer on a route page names the page's route", () => {
    render(<PartnerOffers locale="en" blogSlug="puertoviejobyplane" offers={['transfer']} transferFrom="limon_airport" />);
    const link = screen.getByRole('link');
    expect(prefillOf(link)).toBe("Hi! I'd like a quote for a private transfer: Limón Airport → Puerto Viejo.");
    fireEvent.click(link);
    expect(trackContactWhatsappClicked).toHaveBeenCalledWith({
      location: 'blog_transfer',
      language: 'en',
      blog_slug: 'puertoviejobyplane',
      transfer_route: 'limon_airport',
      transfer_from: 'limon_airport',
      transfer_to: 'puerto_viejo',
    });
  });

  test('a single offer is one line, with no heading', () => {
    const { container } = render(<PartnerOffers locale="en" blogSlug="twodaysinpuertoviejo" offers={['rental']} />);
    expect(container.querySelector('.partner-offers--single')).not.toBeNull();
    expect(screen.queryByText('We can arrange it for you on WhatsApp')).not.toBeInTheDocument();
  });

  test('rental and tour clicks are tracked under their own locations', () => {
    render(<PartnerOffers locale="en" blogSlug="gettingtogandoca" offers={['rental', 'tour']} />);
    const [rental, tour] = screen.getAllByRole('link');
    fireEvent.click(rental);
    fireEvent.click(tour);
    expect(trackContactWhatsappClicked).toHaveBeenNthCalledWith(1, { location: 'blog_rental', language: 'en', blog_slug: 'gettingtogandoca' });
    expect(trackContactWhatsappClicked).toHaveBeenNthCalledWith(2, { location: 'blog_tour', language: 'en', blog_slug: 'gettingtogandoca' });
  });

  test('a tour row asks one fact per line and reports its option', () => {
    render(<PartnerOffers locale="en" blogSlug="pacuare-river-rafting-from-puerto-viejo" offers={['pacuare']} />);
    const link = screen.getByRole('link');
    expect(prefillOf(link)).toBe("Hi! I'd like to book a day tour.\nTour: Pacuare rafting, 1 day\nDate:\nPeople:\nPick-up:");
    fireEvent.click(link);
    expect(trackContactWhatsappClicked).toHaveBeenCalledWith({
      location: 'blog_tour',
      language: 'en',
      blog_slug: 'pacuare-river-rafting-from-puerto-viejo',
      tour_option: 'pacuare',
    });
  });

  test('the private transfer next to the shuttle stays a transfer click', () => {
    render(<PartnerOffers locale="es" blogSlug="transfers-from-puerto-viejo-arenal-tortuguero" offers={['shuttle', 'private_transfer']} />);
    const [shuttle, privateTransfer] = screen.getAllByRole('link');
    expect(prefillOf(shuttle)).toBe('¡Hola! Quiero reservar un traslado.\nOpción: Shuttle compartido\nDestino:\nFecha:\nPersonas:\nRecogida:');
    fireEvent.click(privateTransfer);
    expect(trackContactWhatsappClicked).toHaveBeenCalledWith({
      location: 'blog_transfer',
      language: 'es',
      blog_slug: 'transfers-from-puerto-viejo-arenal-tortuguero',
      tour_option: 'private_transfer',
    });
  });
});
