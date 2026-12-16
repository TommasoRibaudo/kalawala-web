import React from 'react';
import BookingSearchWidget from '../BookingSearchWidget/BookingSearchWidget.component';
import type { Locale } from '../../i18n';
import { getMessages } from '../../i18n';
import { intlLocaleTag } from '../../i18n/locales';
import type { MonthKey } from '../../i18n/content/blog';
import './BlogBookingPrompt.style.scss';

const MONTH_INDEX: Record<MonthKey, number> = {
  january: 0, february: 1, march: 2, april: 3, may: 4, june: 5,
  july: 6, august: 7, september: 8, october: 9, november: 10, december: 11,
};

/** 'trip' is the generic headline for guides that are not about weather, buses or seasons. */
export type BlogBookingPromptTopic = 'weather' | 'bus' | 'bestTime' | 'trip';

interface BlogBookingPromptProps {
  locale: Locale;
  topic: BlogBookingPromptTopic;
  /** Monthly weather spokes name their month in the headline. */
  month?: MonthKey;
}

/** "December" in the page's language, for the monthly weather headline. */
export function localizedMonthName(month: MonthKey, locale: Locale): string {
  // Mid-month at noon UTC, so no time zone can roll it into a neighbouring month.
  const date = new Date(Date.UTC(2026, MONTH_INDEX[month], 15, 12));
  return new Intl.DateTimeFormat(intlLocaleTag(locale), { month: 'long', timeZone: 'UTC' }).format(date);
}

/**
 * A date search placed right after the part of an article a reader came for
 * (the weather table, the first bus timetable). Search Console sends most of
 * the site's organic traffic to these guides, and in PostHog those visitors
 * ran no booking searches at all: the only search box sat below the whole
 * article. Searches started here carry src=widget_blog so the funnel can tell
 * them apart from the homepage hero.
 */
const BlogBookingPrompt: React.FC<BlogBookingPromptProps> = ({ locale, topic, month }) => {
  const prompt = getMessages(locale).blog.bookingPrompt;

  let title: string;
  if (topic === 'bus') title = prompt.busTitle;
  else if (topic === 'bestTime') title = prompt.bestTimeTitle;
  else if (topic === 'trip') title = prompt.tripTitle;
  else if (month) title = prompt.weatherMonthTitle.replace('{month}', localizedMonthName(month, locale));
  else title = prompt.weatherTitle;

  const subtitle = topic === 'bus' ? prompt.busSubtitle : prompt.subtitle;

  return (
    <aside className="blog-booking-prompt" aria-label={title}>
      <h2 className="blog-booking-prompt__title">{title}</h2>
      <p className="blog-booking-prompt__subtitle">{subtitle}</p>
      <BookingSearchWidget locale={locale} variant="hero" source="blog" />
    </aside>
  );
};

export default BlogBookingPrompt;
