import React, { useEffect } from "react";
import { cdnImage, cdnSrcSet } from '../../../utils/imageCdn';
import { Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import '../../Listing/Listing.style.scss';

import FixedNavigation from "../../../components/FixedNavigation/FixedNavigation.component";
import OtherBlogs from "../Components/OtherBlogs.Component";
import ContactUs from "../../../components/ContactUs/ContactUs.component";
import { Helmet } from "react-helmet";
import BookingSearchWidget from "../../../components/BookingSearchWidget/BookingSearchWidget.component";
import StayRecommendation from "../../../components/StayRecommendation/StayRecommendation.component";
import BlogBookingPrompt from "../../../components/BlogBookingPrompt/BlogBookingPrompt.component";
import WhyStayWithUs from "../../../components/WhyStayWithUs/WhyStayWithUs.component";
import PartnerOffers from "../../../components/PartnerOffers/PartnerOffers.component";
import { generalPuertoViejoRecommendations } from "../../../utils/constants";
import { useLocale, useMessages } from "../../../i18n";
import { homePath } from "../../../i18n/paths";
import { canonicalUrl, hreflangLinks } from "../../../i18n/seo";
import { pathForKey } from "../../../routes.config";
import { internalLinkLabel } from "../../../i18n/content/internalLinks";
import { gettingToGandocaContent } from "../../../i18n/content/blog";
import { Prose } from "../Components/readability/Prose";
import { BlogFigure, BlogSummary, BlogToc, headingId } from "../Components/readability/Readability";
import { pickLocale } from "../../../i18n/content/blogReadability";
import { photos, summary } from "../../../i18n/content/blogExtras/GettingToGandoca";

// Matches the real "gettingtogandoca" thumbnail in assets/blogs/blogs.ts and
// the pre-merge Spanish page. The pre-merge English page pointed at a
// placeholder id ("1example-gandoca-image") that 404s.
const HERO_IMAGE = 'https://cdn.pixabay.com/photo/2020/01/07/05/11/beach-4746787_960_720.jpg';

const scheduleBadges = (times: string[]) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(80px, 1fr))', gap: '8px', fontSize: '14px' }}>
        {times.map((time) => (
            <span key={time} style={{ backgroundColor: '#e8f4f8', padding: '4px 8px', borderRadius: '4px', textAlign: 'center' }}>{time}</span>
        ))}
    </div>
);

const TO_MANZANILLO = ['7:40 AM', '8:10 AM', '9:40 AM', '11:40 AM', '1:40 PM', '4:40 PM', '6:40 PM'];
const TO_PUERTO_VIEJO = ['5:00 AM', '6:30 AM', '8:00 AM', '10:00 AM', '10:30 AM', '12:30 PM', '1:30 PM', '3:30 PM', '4:00 PM', '5:00 PM'];

const GettingToGandoca = () => {
    const locale = useLocale();
    const m = useMessages();
    const content = gettingToGandocaContent(locale);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [])
    return (

        <div className={`listingContainer`}>
            <Helmet>
                <meta charSet="utf-8" />
                <title>{content.seoTitle}</title>
                <meta name="description" content={content.seoDescription} />
                <link rel="canonical" href={canonicalUrl('blogGandoca', locale)} />
                {hreflangLinks('blogGandoca')}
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
                            justifyContent: 'center',
                            marginTop: '1.5rem',
                            borderRadius: '8px',
                            overflow: 'hidden',
                            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
                        }}>
                            <img
                                loading="eager"
                                fetchPriority="high"
                                srcSet={cdnSrcSet(HERO_IMAGE)}
                                sizes="(max-width: 767px) 92vw, (max-width: 1199px) 78vw, 880px"
                                decoding="async"
                                src={cdnImage(HERO_IMAGE, 960)}
                                className="responsive-image"
                                style={{
                                    maxWidth: '100%',
                                    height: 'auto',
                                    display: 'block'
                                }}
                                alt={content.heroAlt}
                                width="1000"
                                height="600"
                            />
                        </div>
                    </div>

                    <div className="description" style={{ maxWidth: 1000, }}>
                        <BlogSummary locale={locale} blogSlug="gettingtogandoca" title={content.heading} facts={pickLocale(summary, locale)} />
                        <Prose text={content.intro} />
                        <BlogToc locale={locale} headings={[content.busHeading, content.scooterHeading, content.carHeading, content.conclusionHeading]} />
                        <BlogFigure locale={locale} photo={photos.coast} />
                        <h3><strong>{content.transportOptionsHeading}</strong></h3>
                        <br />
                        {/* Stay Recommendation Component - positioned in middle of article */}
                        <BlogBookingPrompt locale={locale} topic="trip" />
                        <StayRecommendation
                            title={content.stayRecommendationTitle}
                            properties={generalPuertoViejoRecommendations(locale)}
                        />
                        <br />

                        <h4 id={headingId(content.busHeading)}><strong>{content.busHeading}</strong></h4>
                        <p>{content.busIntro}</p>
                        <br />
                        <p><strong>{content.busSchedulesLabel}</strong></p>
                        <br />
                        <div style={{ overflowX: 'auto', marginBottom: '20px' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
                                <thead>
                                    <tr style={{ backgroundColor: '#f5f5f5' }}>
                                        <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left' }}>{content.tableRouteHeader}</th>
                                        <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'center' }}>{content.tableDepartureHeader}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td style={{ border: '1px solid #ddd', padding: '12px', verticalAlign: 'top' }}><strong>Puerto Viejo → Manzanillo</strong></td>
                                        <td style={{ border: '1px solid #ddd', padding: '12px', verticalAlign: 'top' }}>{scheduleBadges(TO_MANZANILLO)}</td>
                                    </tr>
                                    <tr style={{ backgroundColor: '#f9f9f9' }}>
                                        <td style={{ border: '1px solid #ddd', padding: '12px', verticalAlign: 'top' }}><strong>Manzanillo → Puerto Viejo</strong></td>
                                        <td style={{ border: '1px solid #ddd', padding: '12px', verticalAlign: 'top' }}>{scheduleBadges(TO_PUERTO_VIEJO)}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <p>
                            <Link to={pathForKey('blogBushours', locale)}><strong>{internalLinkLabel('blogBushours', locale)}</strong></Link>
                        </p>
                        <br />
                        {/* Why Stay With Us Component - after main content, before OtherBlogs */}
                        <div style={{ maxWidth: 1000 }}>
                            <WhyStayWithUs
                                locale={locale}
                                ctaLink={homePath(locale)}
                            />
                        </div>
                        <h4 id={headingId(content.scooterHeading)}><strong>{content.scooterHeading}</strong></h4>
                        <p>{content.scooterParagraph1}</p>
                        <br />
                        <Prose text={content.scooterParagraph2} />
                        {/* The rental, and the guided ride that ends at the refuge. */}
                        <PartnerOffers locale={locale} blogSlug="gettingtogandoca" offers={["rental", "tour"]} />
                        <BlogFigure locale={locale} photo={photos.beach} />
                        <h4 id={headingId(content.carHeading)}><strong>{content.carHeading}</strong></h4>
                        <Prose text={content.carParagraph} />
                        <br />
                        <h3 id={headingId(content.conclusionHeading)}><strong>{content.conclusionHeading}</strong></h3>
                        <Prose text={content.conclusionParagraph1} />
                        <br />
                        <p>
                            <Link to={pathForKey('blogGandocaRefuge', locale)}><strong>{internalLinkLabel('blogGandocaRefuge', locale)}</strong></Link>
                        </p>
                        <br />
                        <Prose text={content.conclusionParagraph2} />
                    </div>


                    {/* Smoobu Booking Component */}
                    <div className="blog-smoobu-container" style={{ maxWidth: 1000, marginTop: '2rem', marginBottom: '2rem' }}>
                        <h2 className="smoobu-title">{m.blog.bookYourStay}</h2>
                        <div className="smoobu-wrapper">
                            <BookingSearchWidget locale={locale} variant="hero" source="blog" />
                        </div>
                    </div>

                    <OtherBlogs currentBlog="gettingtogandoca" locale={locale} />
                </Col>
            </Row>
            <ContactUs />
        </div>
    )

}

export default GettingToGandoca;
