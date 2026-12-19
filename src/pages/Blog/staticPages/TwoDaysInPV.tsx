import React, { useEffect } from "react";
import { cdnImage, cdnSrcSet } from '../../../utils/imageCdn';
import { Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import '../../Listing/Listing.style.scss';

import FixedNavigation from "../../../components/FixedNavigation/FixedNavigation.component";
import OtherBlogs from "../Components/OtherBlogs.Component";
import { puertoViejoBlogRecommendations } from "../../../utils/constants";
import ContactUs from "../../../components/ContactUs/ContactUs.component";
import { Helmet } from "react-helmet";
import BookingSearchWidget from "../../../components/BookingSearchWidget/BookingSearchWidget.component";
import StayRecommendation from "../../../components/StayRecommendation/StayRecommendation.component";
import WhyStayWithUs from "../../../components/WhyStayWithUs/WhyStayWithUs.component";
import PartnerOffers from "../../../components/PartnerOffers/PartnerOffers.component";
import { useLocale, useMessages } from "../../../i18n";
import { homePath } from "../../../i18n/paths";
import { canonicalUrl, hreflangLinks } from "../../../i18n/seo";
import { pathForKey, type RouteKey } from "../../../routes.config";
import { internalLinkLabel } from "../../../i18n/content/internalLinks";
import { twoDaysInPVContent } from "../../../i18n/content/blog";
import { Prose } from "../Components/readability/Prose";
import { BlogFigure, BlogSummary, TipBox } from "../Components/readability/Readability";
import { pickLocale } from "../../../i18n/content/blogReadability";
import { photos, summary } from "../../../i18n/content/blogExtras/TwoDaysInPV";

const HERO_IMAGE =
  'https://lh3.googleusercontent.com/d/13j6FfwVMxVg9lU4SuGST8ljrVkyW7rla=w1000';

/** Rafting, guided tours and the shuttle onward, for a short stay. */
const TOUR_GUIDE_LINKS: RouteKey[] = ['blogPacuareRafting', 'blogCaribbeanTours', 'blogTourTransfers'];

const TwoDaysInPV = () => {
    const locale = useLocale();
    const m = useMessages();
    const content = twoDaysInPVContent(locale);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [])
    return (

        <div className={`listingContainer`}>
            <Helmet>
                <meta charSet="utf-8" />
                <title>{content.seoTitle}</title>
                <meta name="description" content={content.seoDescription} />
                <link rel="canonical" href={canonicalUrl('blogTwodays', locale)} />
                {hreflangLinks('blogTwodays')}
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
                                alt="Kayaking in Punta Uva"
                                width="1000"
                                height="600"
                            />
                        </div>
                    </div>

                    <div className="description" style={{ maxWidth: 1000, }}>
                        <BlogSummary locale={locale} blogSlug="twodaysinpuertoviejo" title={content.heading} facts={pickLocale(summary, locale)} />
                        <Prose text={content.intro} />
                        <br />
                        {/* Stay Recommendation Component - positioned in middle of article */}
                        <StayRecommendation
                            title={content.stayRecommendationTitle}
                            properties={puertoViejoBlogRecommendations(locale)}
                        />
                        <br />

                        {/* Day one starts on the beach at Punta Uva. */}
                        <BlogFigure locale={locale} photo={photos.puntaUva} />
                        {content.day1Paragraphs.map((paragraph, i) => (
                            <React.Fragment key={i}>
                                <Prose text={paragraph} />
                                {/* The quad from Mistery Jungle is in the first paragraph. */}
                                {i === 0 && <PartnerOffers locale={locale} blogSlug="twodaysinpuertoviejo" offers={["rental"]} />}
                                {/* The evening in town, by the beach. */}
                                {i === 1 && <BlogFigure locale={locale} photo={photos.town} />}
                                <br />
                            </React.Fragment>
                        ))}
                        <p>
                            <Link to={pathForKey('blogBeaches', locale)}><strong>{internalLinkLabel('blogBeaches', locale)}</strong></Link>
                        </p>
                        <p>
                            <Link to={pathForKey('blogFood', locale)}><strong>{internalLinkLabel('blogFood', locale)}</strong></Link>
                        </p>
                        {/* Day trips and onward travel: links only, the WhatsApp requests live on the tour guides. */}
                        {TOUR_GUIDE_LINKS.map((key) => (
                            <p key={key}>
                                <Link to={pathForKey(key, locale)}><strong>{internalLinkLabel(key, locale)}</strong></Link>
                            </p>
                        ))}
                        <br />

                        {/* Why Stay With Us Component - after main content, before OtherBlogs */}
                        <div style={{ maxWidth: 1000 }}>
                            <WhyStayWithUs
                                locale={locale}
                                ctaLink={homePath(locale)}
                            />
                        </div>

                        {content.day2Paragraphs.map((paragraph, i) => (
                            <React.Fragment key={i}>
                                {/* No big trucks on Sunday: the practical note for the drive back. */}
                                {i === 1 ? <TipBox locale={locale}>{paragraph}</TipBox> : <Prose text={paragraph} />}
                                <br />
                            </React.Fragment>
                        ))}

                        <Prose text={content.closing} />
                    </div>



                    {/* Smoobu Booking Component */}
                    <div className="blog-smoobu-container" style={{ maxWidth: 1000, marginTop: '2rem', marginBottom: '2rem' }}>
                        <h2 className="smoobu-title">{m.blog.bookYourStay}</h2>
                        <div className="smoobu-wrapper">
                            <BookingSearchWidget locale={locale} variant="hero" source="blog" />
                        </div>
                    </div>

                    <OtherBlogs currentBlog="twodaysinpuertoviejo" locale={locale} />
                </Col>
            </Row>
            <ContactUs />
        </div>
    )

}

export default TwoDaysInPV;
