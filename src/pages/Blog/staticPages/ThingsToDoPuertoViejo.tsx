import React, { useEffect } from "react";
import { Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import '../../Listing/Listing.style.scss';
import FixedNavigation from "../../../components/FixedNavigation/FixedNavigation.component";
import ContactUs from "../../../components/ContactUs/ContactUs.component";
import { Helmet } from "react-helmet";
import OtherBlogs from "../Components/OtherBlogs.Component";
import BookingSearchWidget from "../../../components/BookingSearchWidget/BookingSearchWidget.component";
import StayRecommendation from "../../../components/StayRecommendation/StayRecommendation.component";
import BlogBookingPrompt from "../../../components/BlogBookingPrompt/BlogBookingPrompt.component";
import PartnerOffers, { type PartnerOffer } from "../../../components/PartnerOffers/PartnerOffers.component";
import WhyStayWithUs from "../../../components/WhyStayWithUs/WhyStayWithUs.component";
import { generalPuertoViejoRecommendations } from "../../../utils/constants";
import { useLocale, useMessages } from "../../../i18n";
import { homePath } from "../../../i18n/paths";
import { canonicalUrl, hreflangLinks } from "../../../i18n/seo";
import { pathForKey, RouteKey } from "../../../routes.config";
import { internalLinkLabel } from "../../../i18n/content/internalLinks";
import { thingsToDoContent } from "../../../i18n/content/blog";
import { Prose, ProseList } from "../Components/readability/Prose";
import { BlogFigure, BlogSummary, BlogToc, TipBox, headingId } from "../Components/readability/Readability";
import { pickLocale, type BlogPhoto } from "../../../i18n/content/blogReadability";
import { photos, summary } from "../../../i18n/content/blogExtras/ThingsToDoPuertoViejo";

const HERO_IMAGE = "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Puerto_Viejo_de_Talamanca%2C_Costa_Rica_2012.JPG/960px-Puerto_Viejo_de_Talamanca%2C_Costa_Rica_2012.JPG?20120902175205";

// One entry per activity card, paired by index with content.activities.
// `null` = that activity doesn't point at an existing article. Same
// content/routing split as WeatherPuertoViejo's MONTH_ROUTE_KEYS.
const ACTIVITY_LINKS: (RouteKey | null)[] = [
    null, 'blogBeaches', 'blogCahuitapark', 'blogGandocaRefuge', null,
    'blogIndigenous', null, null, null, null, 'blogWeather',
];

// What we arrange that fits an activity, paired by index the same way: the
// quad and scooter ride gets the rental and the guided tours.
const ACTIVITY_OFFERS: Record<number, PartnerOffer[]> = { 9: ['rental', 'tour'] };

// The tour guide an activity leads on to, paired by index the same way: the
// rescue centre visit is part of the Caribbean full days. Only a link: the
// tour's WhatsApp request lives on the guide, away from this page's stays.
const ACTIVITY_TOUR_GUIDES: Record<number, RouteKey> = { 4: 'blogCaribbeanTours' };

// Day trips and onward travel, linked from the itinerary section.
const TOUR_GUIDE_LINKS: RouteKey[] = ['blogPacuareRafting', 'blogRaftingCompare', 'blogCaribbeanTours', 'blogTourTransfers'];

// A photo shown before the activity at that index, paired the same way:
// a sloth in Cahuita National Park and a spider monkey at the Jaguar Rescue Center.
const ACTIVITY_PHOTOS: Record<number, BlogPhoto> = { 2: photos.cahuitaSloth, 4: photos.rescueCentre };

// The rainy-day backup plan reads as an aside, so its text sits in a tip box.
const ACTIVITY_TIP = 10;

const ThingsToDoPuertoViejo = () => {
    const locale = useLocale();
    const m = useMessages();
    const content = thingsToDoContent(locale);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className={`listingContainer`}>
            <Helmet>
                <meta charSet="utf-8" />
                <title>{content.seoTitle}</title>
                <meta name="description" content={content.seoDescription} />
                <link rel="canonical" href={canonicalUrl('blogThingsToDo', locale)} />
                {hreflangLinks('blogThingsToDo')}
            </Helmet>

            <FixedNavigation isBlog={true} />

            <Row className="subContainer" style={{ justifyContent: 'center' }}>
                <Col className="info col" lg={{ order: 'first', span: 8 }} md={{ order: 'first', span: 10 }} sm={12} xs={12}>

                    <div className="blog-header" style={{ maxWidth: 1000, marginBottom: '2rem' }}>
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
                                src={HERO_IMAGE}
                                className="responsive-image"
                                style={{ maxWidth: '100%', height: 'auto', display: 'block' }}
                                alt={content.heroAlt}
                                width="1000"
                                height="600"
                            />
                            <p style={{ fontSize: '0.85rem', margin: '4px 0 0' }}>{content.photoCredit}</p>
                        </div>
                    </div>

                    <div className="description" style={{ maxWidth: 1000 }}>
                        <BlogSummary locale={locale} blogSlug="things-to-do-puerto-viejo" title={content.heading} facts={pickLocale(summary, locale)} />
                        <ProseList items={content.introParagraphs} />
                        <br />

                        <BlogToc
                            locale={locale}
                            headings={[...content.activities.map((a) => a.title), content.itineraryHeading, content.takeawaysHeading]}
                        />

                        {content.activities.slice(0, 4).map((activity, i) => {
                            const key = ACTIVITY_LINKS[i];
                            return (
                                <React.Fragment key={activity.title}>
                                    {ACTIVITY_PHOTOS[i] && <BlogFigure locale={locale} photo={ACTIVITY_PHOTOS[i]} />}
                                    <h2 id={headingId(activity.title)}>{activity.title}</h2>
                                    <Prose text={activity.description} />
                                    {key && activity.linkText && (
                                        <p><Link to={pathForKey(key, locale)}><strong>{activity.linkText}</strong></Link></p>
                                    )}
                                    <br />
                                </React.Fragment>
                            );
                        })}

                        {/* Stay Recommendation Component - positioned in middle of article */}
                        <BlogBookingPrompt locale={locale} topic="trip" />
                        <StayRecommendation
                            title={content.stayRecommendationTitle}
                            properties={generalPuertoViejoRecommendations(locale)}
                        />
                        <br />

                        {content.activities.slice(4).map((activity, i) => {
                            const key = ACTIVITY_LINKS[i + 4];
                            return (
                                <React.Fragment key={activity.title}>
                                    {ACTIVITY_PHOTOS[i + 4] && <BlogFigure locale={locale} photo={ACTIVITY_PHOTOS[i + 4]} />}
                                    <h2 id={headingId(activity.title)}>{activity.title}</h2>
                                    {i + 4 === ACTIVITY_TIP
                                        ? <TipBox locale={locale}>{activity.description}</TipBox>
                                        : <Prose text={activity.description} />}
                                    {key && activity.linkText && (
                                        <p><Link to={pathForKey(key, locale)}><strong>{activity.linkText}</strong></Link></p>
                                    )}
                                    {ACTIVITY_TOUR_GUIDES[i + 4] && (
                                        <p><Link to={pathForKey(ACTIVITY_TOUR_GUIDES[i + 4], locale)}><strong>{internalLinkLabel(ACTIVITY_TOUR_GUIDES[i + 4], locale)}</strong></Link></p>
                                    )}
                                    {ACTIVITY_OFFERS[i + 4] && (
                                        <PartnerOffers locale={locale} blogSlug="things-to-do-puerto-viejo" offers={ACTIVITY_OFFERS[i + 4]} />
                                    )}
                                    <br />
                                </React.Fragment>
                            );
                        })}

                        {/* Why Stay With Us Component - after main content, before OtherBlogs */}
                        <div style={{ maxWidth: 1000 }}>
                            <WhyStayWithUs locale={locale} ctaLink={homePath(locale)} />
                        </div>
                        <br />

                        <h2 id={headingId(content.itineraryHeading)}>{content.itineraryHeading}</h2>
                        <ProseList items={content.itineraryParagraphs} />
                        <p><Link to={pathForKey('blogSanjoseOptions', locale)}><strong>{content.itineraryLinkText}</strong></Link></p>
                        <p><Link to={pathForKey('blogFood', locale)}><strong>{internalLinkLabel('blogFood', locale)}</strong></Link></p>
                        {TOUR_GUIDE_LINKS.map((key) => (
                            <p key={key}><Link to={pathForKey(key, locale)}><strong>{internalLinkLabel(key, locale)}</strong></Link></p>
                        ))}
                        <br />

                        <h2 id={headingId(content.takeawaysHeading)}>{content.takeawaysHeading}</h2>
                        <Prose text={content.takeawaysParagraph} />
                    </div>

                    {/* Smoobu Booking Component */}
                    <div className="blog-smoobu-container" style={{ maxWidth: 1000, marginTop: '2rem', marginBottom: '2rem' }}>
                        <h2 className="smoobu-title">{m.blog.bookYourStay}</h2>
                        <div className="smoobu-wrapper">
                            <BookingSearchWidget locale={locale} variant="hero" source="blog" />
                        </div>
                    </div>

                    <OtherBlogs currentBlog="things-to-do-puerto-viejo" locale={locale} />
                </Col>
            </Row>

            <ContactUs />
        </div>
    );
};

export default ThingsToDoPuertoViejo;
