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
import PartnerOffers from "../../../components/PartnerOffers/PartnerOffers.component";
import WhyStayWithUs from "../../../components/WhyStayWithUs/WhyStayWithUs.component";
import { generalPuertoViejoRecommendations } from "../../../utils/constants";
import { useLocale, useMessages } from "../../../i18n";
import { homePath } from "../../../i18n/paths";
import { canonicalUrl, hreflangLinks } from "../../../i18n/seo";
import { pathForKey } from "../../../routes.config";
import { internalLinkLabel } from "../../../i18n/content/internalLinks";
import { pvToSanJoseBusContent } from "../../../i18n/content/blog";
import { leadIn } from "../Components/leadIn";
import {
    PUERTO_VIEJO_TO_SAN_JOSE, SAN_JOSE_TO_PUERTO_VIEJO, SCHEDULES_CHECKED,
    departureLabels, withScheduleYear,
} from "../busSchedules";
import { Prose, ProseList } from "../Components/readability/Prose";
import { BlogFigure, BlogSummary, BlogToc, TipBox, headingId } from "../Components/readability/Readability";
import { pickLocale } from "../../../i18n/content/blogReadability";
import { photos, summary } from "../../../i18n/content/blogExtras/PvToSanJoseBus";

// Same MEPE route photo the bus-hours and transport guides use.
const HERO_IMAGE = "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Lim%C3%B3n_Province%2C_Sixaola%2C_Costa_Rica_-_panoramio_%282%29.jpg/960px-Lim%C3%B3n_Province%2C_Sixaola%2C_Costa_Rica_-_panoramio_%282%29.jpg";

const cell: React.CSSProperties = { border: '1px solid #ddd', padding: '10px 12px', verticalAlign: 'top' };

const badges = (times: string[]) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: '8px', fontSize: '14px' }}>
        {times.map((time) => (
            <span key={time} style={{ backgroundColor: '#e8f4f8', padding: '4px 8px', borderRadius: '4px', textAlign: 'center' }}>{time}</span>
        ))}
    </div>
);

/** The return-trip guide: the direct MEPE bus from Puerto Viejo to San José, and getting on to SJO. */
const PvToSanJoseBus = () => {
    const locale = useLocale();
    const m = useMessages();
    const raw = pvToSanJoseBusContent(locale);
    const content = { ...raw, seoTitle: withScheduleYear(raw.seoTitle), heading: withScheduleYear(raw.heading) };
    const dayLabels = { friSat: content.dayLabelFriSat, satSun: content.dayLabelSatSun };
    const checkedMonth = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric", timeZone: "UTC" })
        .format(new Date(Date.UTC(SCHEDULES_CHECKED.year, SCHEDULES_CHECKED.month - 1, 1)));

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className={`listingContainer`}>
            <Helmet>
                <meta charSet="utf-8" />
                <title>{content.seoTitle}</title>
                <meta name="description" content={content.seoDescription} />
                <link rel="canonical" href={canonicalUrl('blogPvToSanJoseBus', locale)} />
                {hreflangLinks('blogPvToSanJoseBus')}
            </Helmet>

            <FixedNavigation isBlog={true} />

            <Row className="subContainer" style={{ justifyContent: 'center' }}>
                <Col className="info col" lg={{ order: 'first', span: 8 }} md={{ order: 'first', span: 10 }} sm={12} xs={12}>

                    <div className="blog-header" style={{ maxWidth: 1000, marginBottom: '2rem' }}>
                        <div className="heading title-container">
                            <h1 className="title blog-title">{content.heading}</h1>
                            <div className="border"></div>
                        </div>
                        <p style={{ marginTop: '0.75rem', fontSize: '0.95rem' }}>
                            <strong>{content.checkedLabel}</strong> <time dateTime={`${SCHEDULES_CHECKED.year}-${String(SCHEDULES_CHECKED.month).padStart(2, '0')}`}>{checkedMonth}</time>
                        </p>
                        <div className="blog-hero-image" style={{
                            display: 'flex', flexDirection: 'column', alignItems: 'center',
                            marginTop: '1.5rem', borderRadius: '8px', overflow: 'hidden',
                            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
                        }}>
                            <img loading="eager" fetchPriority="high" decoding="async" src={HERO_IMAGE}
                                className="responsive-image" style={{ maxWidth: '100%', height: 'auto', display: 'block' }}
                                alt={content.heroAlt} width="1000" height="600" />
                            <p style={{ fontSize: '0.85rem', margin: '4px 0 0' }}>{content.photoCredit}</p>
                        </div>
                    </div>

                    <div className="description" style={{ maxWidth: 1000 }}>
                        {/* No WhatsApp button: readers would write to us about MEPE buses. */}
                        <BlogSummary locale={locale} blogSlug="puerto-viejo-to-san-jose-bus" title={content.heading} facts={pickLocale(summary, locale)} contact={false} />
                        <ProseList items={content.introParagraphs} />
                        <BlogToc locale={locale} headings={[content.quickFactsHeading, content.timetableHeading, content.stopHeading, content.arrivalHeading, content.flightHeading, content.fasterHeading, content.tipsHeading, content.faqHeading, content.contactHeading]} />

                        <h2 id={headingId(content.quickFactsHeading)}>{content.quickFactsHeading}</h2>
                        <div style={{ overflowX: 'auto', marginBottom: '20px' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
                                <tbody>
                                    {content.quickFacts.map(([label, value], i) => (
                                        <tr key={label} style={i % 2 === 1 ? { backgroundColor: '#f9f9f9' } : undefined}>
                                            <th scope="row" style={{ ...cell, textAlign: 'start', width: '40%' }}>{label}</th>
                                            <td style={cell}>{value}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <br />

                        <h2 id={headingId(content.timetableHeading)}>{content.timetableHeading}</h2>
                        <Prose text={content.timetableIntro} />
                        <div style={{ overflowX: 'auto', marginBottom: '20px' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
                                <thead>
                                    <tr style={{ backgroundColor: '#f5f5f5' }}>
                                        <th style={{ ...cell, textAlign: 'start', width: '35%' }}>{content.tableRouteHeader}</th>
                                        <th style={{ ...cell, textAlign: 'center' }}>{content.tableDepartureHeader}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td style={cell}><strong>Puerto Viejo → San José</strong></td>
                                        <td style={cell}>{badges(departureLabels(PUERTO_VIEJO_TO_SAN_JOSE, dayLabels))}</td>
                                    </tr>
                                    <tr style={{ backgroundColor: '#f9f9f9' }}>
                                        <td style={cell}><strong>San José → Puerto Viejo</strong></td>
                                        <td style={cell}>{badges(departureLabels(SAN_JOSE_TO_PUERTO_VIEJO, dayLabels))}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <TipBox locale={locale}>{content.timetableNote}</TipBox>
                        <p>
                            <Link to={pathForKey('blogBushours', locale)}><strong>{internalLinkLabel('blogBushours', locale)}</strong></Link>
                        </p>
                        <br />

                        <h2 id={headingId(content.stopHeading)}>{content.stopHeading}</h2>
                        <ProseList items={content.stopParagraphs} />
                        <br />

                        <BlogBookingPrompt locale={locale} topic="trip" />
                        <StayRecommendation
                            title={content.stayRecommendationTitle}
                            properties={generalPuertoViejoRecommendations(locale)}
                        />
                        <br />

                        <h2 id={headingId(content.arrivalHeading)}>{content.arrivalHeading}</h2>
                        <ProseList items={content.arrivalParagraphs} />
                        <br />

                        <BlogFigure locale={locale} photo={photos.sjo} />
                        <h2 id={headingId(content.flightHeading)}>{content.flightHeading}</h2>
                        <ProseList items={content.flightParagraphs} />
                        <br />

                        <h2 id={headingId(content.fasterHeading)}>{content.fasterHeading}</h2>
                        <ProseList items={content.fasterParagraphs} />
                        <PartnerOffers locale={locale} blogSlug="puerto-viejo-to-san-jose-bus" offers={["transfer"]} transferFrom="puerto_viejo" transferTo="san_jose" />
                        <p>
                            <Link to={pathForKey('blogPrivateTransfers', locale)}><strong>{internalLinkLabel('blogPrivateTransfers', locale)}</strong></Link>
                        </p>
                        <p>
                            <Link to={pathForKey('blogSanjoseOptions', locale)}><strong>{internalLinkLabel('blogSanjoseOptions', locale)}</strong></Link>
                        </p>
                        <p>
                            <Link to={pathForKey('blogByplane', locale)}><strong>{internalLinkLabel('blogByplane', locale)}</strong></Link>
                        </p>
                        <br />

                        <BlogFigure locale={locale} photo={photos.route32} />
                        <h2 id={headingId(content.tipsHeading)}>{content.tipsHeading}</h2>
                        <ul>
                            {content.tipsItems.map((item, i) => <li key={i}>{leadIn(item)}</li>)}
                        </ul>
                        <br />

                        <div style={{ maxWidth: 1000 }}>
                            <WhyStayWithUs locale={locale} ctaLink={homePath(locale)} />
                        </div>
                        <br />

                        <h2 id={headingId(content.faqHeading)}>{content.faqHeading}</h2>
                        {content.faqItems.map(({ q, a }) => (
                            <React.Fragment key={q}>
                                <h3 style={{ fontSize: '1.15rem', marginTop: '1.25rem' }}>{q}</h3>
                                <Prose text={a} />
                            </React.Fragment>
                        ))}
                        <br />

                        <h2 id={headingId(content.contactHeading)}>{content.contactHeading}</h2>
                        <Prose text={content.contactIntro} />
                        <p><strong>WhatsApp: <a href="https://wa.me/50672852592" target="_blank" rel="noopener noreferrer">+(506) 7285-2592</a></strong></p>
                    </div>

                    <div className="blog-smoobu-container" style={{ maxWidth: 1000, marginTop: '2rem', marginBottom: '2rem' }}>
                        <h2 className="smoobu-title">{m.blog.bookYourStay}</h2>
                        <div className="smoobu-wrapper">
                            <BookingSearchWidget locale={locale} variant="hero" source="blog" />
                        </div>
                    </div>

                    <OtherBlogs currentBlog="puerto-viejo-to-san-jose-bus" locale={locale} />
                </Col>
            </Row>

            <ContactUs />
        </div>
    );
};

export default PvToSanJoseBus;
