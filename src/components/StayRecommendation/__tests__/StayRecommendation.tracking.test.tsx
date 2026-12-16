import { fireEvent, render, screen } from '@testing-library/react';
import StayRecommendation from '../StayRecommendation.component';
import WhyStayWithUs from '../../WhyStayWithUs';
import { puertoViejoBlogRecommendations } from '../../../utils/constants';
import { trackArticleCtaClicked } from '../../../services/BookingAnalytics.service';

jest.mock('../../../services/BookingAnalytics.service', () => ({
  trackArticleCtaClicked: jest.fn(),
}));

describe('article CTA click tracking', () => {
  beforeEach(() => {
    (trackArticleCtaClicked as jest.Mock).mockClear();
    window.history.pushState({}, '', '/en/bushours/');
  });

  test('a stay recommendation click reports the article, home and slot', () => {
    render(<StayRecommendation title="Where to stay" properties={puertoViejoBlogRecommendations('en')} />);

    fireEvent.click(screen.getByRole('link', { name: /Plumeria/i }));

    expect(trackArticleCtaClicked).toHaveBeenCalledWith({
      article: 'blogBushours',
      cta: 'stay_recommendation',
      target: 'plumeria',
      position: 1,
    });
  });

  test('the why-stay-with-us button reports its target', () => {
    render(<WhyStayWithUs ctaLink="/en/book/" locale="en" />);

    fireEvent.click(screen.getByRole('link'));

    expect(trackArticleCtaClicked).toHaveBeenCalledWith(
      expect.objectContaining({ article: 'blogBushours', cta: 'why_stay_with_us' })
    );
  });
});
