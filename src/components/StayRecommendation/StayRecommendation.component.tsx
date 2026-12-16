import React from 'react';
import './StayRecommendation.style.scss';
import { routeKeyForPath } from '../../routes.config';
import { usePropertyCatalog } from '../../services/PropertyCatalog.service';
import { trackArticleCtaClicked } from '../../services/BookingAnalytics.service';
import { currentArticleKey } from '../../utils/currentArticleKey';

interface PropertyRecommendation {
  name: string;
  reason: string;
  link: string;
}

interface StayRecommendationProps {
  title: string;
  properties: PropertyRecommendation[];
}

const StayRecommendation: React.FC<StayRecommendationProps> = ({ title, properties: allProperties }) => {
  // Recommendations link to listing pages; a home deleted in Smoobu is not
  // recommended. The route key ("villacoral") is the home's slug, lowercased.
  const catalog = usePropertyCatalog();
  const properties = allProperties.filter((property) => {
    const routeKey = routeKeyForPath(property.link)?.key;
    return !routeKey || catalog.isBookable(routeKey);
  });
  if (properties.length === 0) return null;

  return (
    <div className="stay-recommendation">
      <div className="stay-recommendation__container">
        <h2 className="stay-recommendation__title">{title}</h2>
        <div className="stay-recommendation__properties">
          {properties.map((property, index) => (
            <div key={index} className="stay-recommendation__property">
              <a 
                href={property.link} 
                className="stay-recommendation__property-link"
                target="_blank" 
                rel="noopener noreferrer"
                onClick={() =>
                  trackArticleCtaClicked({
                    article: currentArticleKey(),
                    cta: 'stay_recommendation',
                    target: routeKeyForPath(property.link)?.key ?? property.link,
                    position: index,
                  })
                }
              >
                <div className="stay-recommendation__property-content">
                  <h3 className="stay-recommendation__property-name">{property.name}</h3>
                  <p className="stay-recommendation__property-reason">{property.reason}</p>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StayRecommendation;