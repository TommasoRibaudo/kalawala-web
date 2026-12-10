import React from 'react';
import { Link } from 'react-router-dom';
import './PropertyNotBookableNotice.style.scss';
import { getMessages, bookingPath, type Locale } from '../../i18n';
import { pathForKey, routeKeyForSlug } from '../../routes.config';
import { PROPERTY_DISPLAY_NAMES } from '../../utils/constants';
import { usePropertyCatalog } from '../../services/PropertyCatalog.service';

interface PropertyNotBookableNoticeProps {
  /** Engine slug of the home this page is about, e.g. "Geco" or "VillaMar". */
  propertyKey: string;
  locale: Locale;
}

/**
 * Takes the place of the booking sidebar (price line, date picker, Book
 * button) on a listing page whose home the booking engine reports as not
 * bookable. The page keeps its URL and copy, since the home may come back, and
 * points the guest at the homes that can be booked instead.
 */
const PropertyNotBookableNotice: React.FC<PropertyNotBookableNoticeProps> = ({ propertyKey, locale }) => {
  const m = getMessages(locale);
  const catalog = usePropertyCatalog();
  const currentName = PROPERTY_DISPLAY_NAMES[propertyKey] ?? propertyKey;

  const suggestions = Object.entries(PROPERTY_DISPLAY_NAMES)
    .filter(([code]) => code !== propertyKey && catalog.isBookable(code))
    .map(([code, name]) => {
      const routeKey = routeKeyForSlug(code);
      return routeKey ? { code, name, href: pathForKey(routeKey, locale) } : null;
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <section className="property-not-bookable" role="status" aria-labelledby={`not-bookable-${propertyKey}`}>
      <h2 id={`not-bookable-${propertyKey}`} className="property-not-bookable__title">{m.property.notBookableTitle}</h2>
      <p className="property-not-bookable__body">{m.property.notBookableBody(currentName)}</p>
      {suggestions.length > 0 && (
        <ul className="property-not-bookable__list">
          {suggestions.map(({ code, name, href }) => (
            <li key={code}><Link to={href}>{name}</Link></li>
          ))}
        </ul>
      )}
      <Link className="property-not-bookable__search" to={bookingPath(locale)}>{m.property.notBookableSearchAll}</Link>
    </section>
  );
};

export default PropertyNotBookableNotice;
