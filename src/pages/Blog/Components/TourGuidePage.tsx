import React, { useEffect } from "react";
import { Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import '../../Listing/Listing.style.scss';
import FixedNavigation from "../../../components/FixedNavigation/FixedNavigation.component";
import ContactUs from "../../../components/ContactUs/ContactUs.component";
import { Helmet } from "react-helmet";
import OtherBlogs from "./OtherBlogs.Component";
import PartnerOffers, { type PartnerOffer } from "../../../components/PartnerOffers/PartnerOffers.component";
import { useLocale } from "../../../i18n";
import { canonicalUrl, hreflangLinks } from "../../../i18n/seo";
import { faqPageJsonLd, touristTripJsonLd } from "../../../i18n/tourStructuredData";
import { pathForKey, type RouteKey } from "../../../routes.config";
import { internalLinkLabel } from "../../../i18n/content/internalLinks";
import type { TourGuideContent, TourGuideSection } from "../../../i18n/content/blog";
import type { Locale } from "../../../i18n";
import { leadIn } from "./leadIn";
import { ProseList } from "./readability/Prose";
import { BlogFigure, BlogSummary, BlogToc, TipBox, headingId } from "./readability/Readability";
import { blogReadabilityCopy, pickLocale, type BlogPhoto, type SummaryFact } from "../../../i18n/content/blogReadability";

const cell: React.CSSProperties = { border: '1px solid #ddd', padding: '10px 12px', verticalAlign: 'top' };

export interface TourGuideHero {
  src: string;
  width: number;
  height: number;
  /** Author and licence, linked to the file page; the page adds "Photo:"/"Foto:". */
  credit: string;
  creditHref: string;
}

interface TourGuidePageProps {
  routeKey: RouteKey;
  /** The guide's slug, sent with each WhatsApp click. */
  slug: string;
  content: (locale: Locale) => TourGuideContent;
  /** The WhatsApp rows, in order. The first is also what the mobile float asks for. */
  offers: PartnerOffer[];
  /** Guides linked at the end of the page. */
  guides: RouteKey[];
  hero: TourGuideHero;
  /** Key facts for the summary box under the title, per locale. */
  summary?: Partial<Record<Locale, SummaryFact[]>> & { en: SummaryFact[] };
  /** Photos shown before the section at that index. */
  photos?: Record<number, BlogPhoto>;
}

const Section: React.FC<{ section: TourGuideSection; locale: Locale; photo?: BlogPhoto }> = ({ section, locale, photo }) => (
  <>
    {photo && <BlogFigure locale={locale} photo={photo} />}
    <h2 id={headingId(section.heading)}>{section.heading}</h2>
    {section.paragraphs && <ProseList items={section.paragraphs} />}
    {section.items && (
      <ul>
        {section.items.map((item, i) => <li key={i}>{leadIn(item)}</li>)}
      </ul>
    )}
    {section.table && (
      <div style={{ overflowX: 'auto', marginBottom: '12px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
          <thead>
            <tr style={{ backgroundColor: '#f5f5f5' }}>
              {section.table.headers.map((h, i) => <th key={i} style={{ ...cell, textAlign: 'start' }}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {section.table.rows.map(([first, ...rest], i) => (
              <tr key={first} style={i % 2 === 1 ? { backgroundColor: '#f9f9f9' } : undefined}>
                <th scope="row" style={{ ...cell, textAlign: 'start' }}>{first}</th>
                {rest.map((value, j) => <td key={j} style={cell}>{value}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
    {section.after && section.after.length > 0 && (
      <TipBox locale={locale}>{section.after.map((p, i) => <p key={i}>{p}</p>)}</TipBox>
    )}
    <br />
  </>
);

/**
 * The layout every tour guide shares: Exploradores Outdoors day trips and
 * transfers sold on WhatsApp. Modelled on PrivateTransfers.tsx, minus
 * everything that books a home: no nav "Book now" button, no BookingSearchWidget, no BlogBookingPrompt,
 * no stay recommendations, and an OtherBlogs slider that stays among the tour
 * and transport guides (see TOUR_GUIDES in utils/constants.ts). The WhatsApp
 * bot must never take a reader from here into a home-stay conversation.
 */
const TourGuidePage: React.FC<TourGuidePageProps> = ({ routeKey, slug, content: contentFor, offers, guides, hero, summary, photos }) => {
  const locale = useLocale();
  const content = contentFor(locale);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className={`listingContainer`}>
      <Helmet>
        <meta charSet="utf-8" />
        <title>{content.seoTitle}</title>
        <meta name="description" content={content.seoDescription} />
        <link rel="canonical" href={canonicalUrl(routeKey, locale)} />
        {hreflangLinks(routeKey)}
        <script type="application/ld+json">{JSON.stringify(touristTripJsonLd(routeKey, locale, content.trips))}</script>
        <script type="application/ld+json">{JSON.stringify(faqPageJsonLd(content.faqItems))}</script>
      </Helmet>

      <FixedNavigation isBlog={true} hideBookNow={true} />

      <Row className="subContainer" style={{ justifyContent: 'center' }}>
        <Col className="info col" lg={{ order: 'first', span: 8 }} md={{ order: 'first', span: 10 }} sm={12} xs={12}>

          <div className="blog-header" style={{ maxWidth: 1000, marginBottom: '1.5rem' }}>
            <div className="heading title-container">
              <h1 className="title blog-title">{content.heading}</h1>
              <div className="border"></div>
            </div>

            <div className="blog-hero-image" style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              marginTop: '1.5rem',
              borderRadius: '8px',
              overflow: 'hidden',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
            }}>
              <img
                loading="eager"
                fetchPriority="high"
                decoding="async"
                src={hero.src}
                className="responsive-image"
                style={{ maxWidth: '100%', height: 'auto', display: 'block' }}
                alt={content.heroAlt}
                width={hero.width}
                height={hero.height}
              />
              <p style={{ fontSize: '0.85rem', margin: '4px 0 0' }}>
                {blogReadabilityCopy(locale).photo}: <a href={hero.creditHref} target="_blank" rel="noopener noreferrer">{hero.credit}</a>
              </p>
            </div>
          </div>

          <div className="description" style={{ maxWidth: 1000 }}>
            {summary && (
              <BlogSummary locale={locale} blogSlug={slug} title={content.heading} facts={pickLocale(summary, locale)} contact={false} />
            )}
            <ProseList items={content.introParagraphs} />

            <PartnerOffers locale={locale} blogSlug={slug} offers={offers} />
            <br />

            <BlogToc
              locale={locale}
              headings={[...content.sections.map((s) => s.heading), content.bookingHeading, content.faqHeading]}
            />

            {content.sections.map((section, i) => (
              <Section key={section.heading} section={section} locale={locale} photo={photos?.[i]} />
            ))}

            <h2 id={headingId(content.bookingHeading)}>{content.bookingHeading}</h2>
            <ol>
              {content.bookingItems.map((item, i) => <li key={i}>{leadIn(item)}</li>)}
            </ol>
            <br />

            <h2 id={headingId(content.faqHeading)}>{content.faqHeading}</h2>
            {content.faqItems.map(({ q, a }) => (
              <React.Fragment key={q}>
                <h3 style={{ fontSize: '1.15rem', marginTop: '1.25rem' }}>{q}</h3>
                <p>{a}</p>
              </React.Fragment>
            ))}
            <br />

            <h2>{content.guidesHeading}</h2>
            {guides.map((key) => (
              <p key={key}>
                <Link to={pathForKey(key, locale)}><strong>{internalLinkLabel(key, locale)}</strong></Link>
              </p>
            ))}
          </div>

          <OtherBlogs currentBlog={slug} locale={locale} />
        </Col>
      </Row>

      <ContactUs />
    </div>
  );
};

export default TourGuidePage;
