import React, { useEffect } from "react";
import { cdnImage, cdnSrcSet } from '../../../utils/imageCdn';
import { Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import '../../Listing/Listing.style.scss';

import FixedNavigation from "../../../components/FixedNavigation/FixedNavigation.component";
import { Helmet } from "react-helmet";
import ContactUs from "../../../components/ContactUs/ContactUs.component";
import OtherBlogs from "../Components/OtherBlogs.Component";
import StayRecommendation from "../../../components/StayRecommendation/StayRecommendation.component";
import BlogBookingPrompt from "../../../components/BlogBookingPrompt/BlogBookingPrompt.component";
import WhyStayWithUs from "../../../components/WhyStayWithUs/WhyStayWithUs.component";
import BookingSearchWidget from "../../../components/BookingSearchWidget/BookingSearchWidget.component";
import PartnerOffers from "../../../components/PartnerOffers/PartnerOffers.component";
import { generalPuertoViejoRecommendations } from "../../../utils/constants";
import { useLocale, useMessages } from "../../../i18n";
import { homePath } from "../../../i18n/paths";
import { canonicalUrl, hreflangLinks } from "../../../i18n/seo";
import { pathForKey } from "../../../routes.config";
import { internalLinkLabel } from "../../../i18n/content/internalLinks";
import { travellingToPuertoContent } from "../../../i18n/content/blog";
import { Prose } from "../Components/readability/Prose";
import { BlogFigure, BlogSummary, TipBox } from "../Components/readability/Readability";
import { pickLocale } from "../../../i18n/content/blogReadability";
import { photos, summary } from "../../../i18n/content/blogExtras/TravellingToPuerto";

const HERO_IMAGE =
  'https://lh3.googleusercontent.com/d/1JxE6lYoK9C2maxtGP9rlUp2a47Ce5C9W=w1000';

const TravellingToPuerto = () => {
    const locale = useLocale();
    const m = useMessages();
    const content = travellingToPuertoContent(locale);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [])
    return (

        <div className={`listingContainer`}>
            <Helmet>
                <meta charSet="utf-8" />
                <title>{content.seoTitle}</title>
                <meta name="description" content={content.seoDescription} />
                <link rel="canonical" href={canonicalUrl('blogSanjose', locale)} />
                {hreflangLinks('blogSanjose')}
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
                                alt="Surqui"
                                width="1000"
                                height="600"
                            />
                        </div>
                    </div>

                    <div className="description" style={{ maxWidth: 1000, }}>
                        {/* No WhatsApp button: readers would write to us about MEPE buses. */}
                        <BlogSummary locale={locale} blogSlug="travellingtopuertoviejo" title={content.heading} facts={pickLocale(summary, locale)} contact={false} />
                        {content.paragraphsBeforeStay.map((paragraph, i) => (
                            <React.Fragment key={i}>
                                {/* The last paragraph is the "no advance tickets, come early" warning. */}
                                {i === 3 ? <TipBox locale={locale}>{paragraph}</TipBox> : <Prose text={paragraph} />}
                                <br />
                            </React.Fragment>
                        ))}
                        <p>
                            <Link to={pathForKey('blogBushours', locale)}><strong>{internalLinkLabel('blogBushours', locale)}</strong></Link>
                        </p>
                        <br />

                        {/* Stay Recommendation Component - positioned in middle of article */}
                        <BlogBookingPrompt locale={locale} topic="trip" />
                        <StayRecommendation
                            title={content.stayRecommendationTitle}
                            properties={generalPuertoViejoRecommendations(locale)}
                        />
                        <br />

                        {content.paragraphsBetween.map((paragraph, i) => (
                            <React.Fragment key={i}>
                                {/* Index 3 warns about the last bus from Limón; index 2 walks to the MEPE stop by Limón's market. */}
                                {i === 3 ? <TipBox locale={locale}>{paragraph}</TipBox> : <Prose text={paragraph} />}
                                {i === 2 && <BlogFigure locale={locale} photo={photos.limonMarket} />}
                                {i !== 2 && <br />}
                            </React.Fragment>
                        ))}
                        <PartnerOffers locale={locale} blogSlug="travellingtopuertoviejo" offers={["transfer"]} transferFrom="san_jose" />
                        <p>
                            <Link to={pathForKey('blogPrivateTransfers', locale)}><strong>{internalLinkLabel('blogPrivateTransfers', locale)}</strong></Link>
                        </p>
                        <p>
                            <Link to={pathForKey('blogSanjoseOptions', locale)}><strong>{internalLinkLabel('blogSanjoseOptions', locale)}</strong></Link>
                        </p>
                        <br />
                    </div>

                    {/* Why Stay With Us Component - after main content, before OtherBlogs */}
                    <div style={{ maxWidth: 1000 }}>
                        <WhyStayWithUs
                            locale={locale}
                            ctaLink={homePath(locale)}
                        />
                    </div>

                    {/* Smoobu Booking Component */}
                    <div className="blog-smoobu-container" style={{ maxWidth: 1000, marginTop: '2rem', marginBottom: '2rem' }}>
                        <h2 className="smoobu-title">{m.blog.bookYourStay}</h2>
                        <div className="smoobu-wrapper">
                            <BookingSearchWidget locale={locale} variant="hero" source="blog" />
                        </div>
                    </div>

                    <OtherBlogs currentBlog="travellingtopuertoviejo" locale={locale} />
                </Col>
            </Row>
            <ContactUs />
        </div>
    )

}

export default TravellingToPuerto;
