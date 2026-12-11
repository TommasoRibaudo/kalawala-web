import React from 'react';
import type { BookingLanguage } from '../../services/BookingApi.service';
import { calendarSlugsForGuests, loadCalendars } from '../../services/availabilityShortcuts';
import { usePropertyCatalog } from '../../services/PropertyCatalog.service';
import { trackNearbyDatesOffered } from '../../services/BookingAnalytics.service';
import { getCostaRicaToday } from '../../utils/dates';
import { findNearbyStays, monthsToLoad, NearbyStay } from '../../utils/nearbyStays';
import './NearbyStays.style.scss';

export interface NearbyStaysStrings {
  nearbyTitle: string;
  nearbyIntro: string;
  nearbyHomesOne: string;
  nearbyHomesMany: string;
  nearbyLoading: string;
}

interface NearbyStaysProps {
  arrivalDate: string;
  departureDate: string;
  guests: number;
  language: BookingLanguage;
  strings: NearbyStaysStrings;
  onSelect: (stay: NearbyStay) => void;
}

type State = { status: 'loading' } | { status: 'done'; stays: NearbyStay[] };

function formatDay(date: string, language: BookingLanguage): string {
  const d = new Date(`${date}T12:00:00Z`);
  return new Intl.DateTimeFormat(language, { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' }).format(d);
}

/**
 * Shown under "no houses available": the same stay length on nearby dates,
 * worked out from each home's public calendar rather than by firing more
 * searches (searches are rate-limited and escalate to a captcha). The search
 * itself still decides what is bookable; this only points at dates worth
 * searching, and picking one runs that search.
 */
const NearbyStays: React.FC<NearbyStaysProps> = ({ arrivalDate, departureDate, guests, language, strings, onSelect }) => {
  const catalog = usePropertyCatalog();
  const [state, setState] = React.useState<State>({ status: 'loading' });

  const slugs = React.useMemo(() => calendarSlugsForGuests(guests, catalog.isBookable), [guests, catalog]);

  React.useEffect(() => {
    let cancelled = false;
    setState({ status: 'loading' });
    const months = monthsToLoad(arrivalDate, departureDate);

    loadCalendars(slugs, months, language).then((calendars) => {
      if (cancelled) return;
      const stays = findNearbyStays(calendars, arrivalDate, departureDate, getCostaRicaToday());
      setState({ status: 'done', stays });
      trackNearbyDatesOffered({ arrival_date: arrivalDate, departure_date: departureDate, guests, options_count: stays.length, language });
    });

    return () => { cancelled = true; };
  // slugs is derived from guests + catalog; keying on its contents avoids refetching on every catalog emit.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [arrivalDate, departureDate, guests, language, slugs.join(',')]);

  if (state.status === 'loading') {
    return <p className="nearby-stays__loading" aria-live="polite">{strings.nearbyLoading}</p>;
  }
  if (state.stays.length === 0) return null;

  return (
    <div className="nearby-stays">
      <h3 className="nearby-stays__title">{strings.nearbyTitle}</h3>
      <p className="nearby-stays__intro">{strings.nearbyIntro}</p>
      <ul className="nearby-stays__list">
        {state.stays.map((stay) => {
          const count = stay.freeSlugs.length;
          const homes = count === 1 ? strings.nearbyHomesOne : strings.nearbyHomesMany.replace('{count}', String(count));
          return (
            <li key={stay.arrivalDate}>
              <button type="button" className="nearby-stays__option" onClick={() => onSelect(stay)}>
                <span className="nearby-stays__dates">
                  {formatDay(stay.arrivalDate, language)} → {formatDay(stay.departureDate, language)}
                </span>
                <span className="nearby-stays__homes">{homes}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default NearbyStays;
