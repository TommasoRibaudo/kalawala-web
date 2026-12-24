import React, { useEffect } from "react";
import { cdnImage, cdnSrcSet } from '../../../utils/imageCdn';
import { Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import '../../Listing/Listing.style.scss';

import FixedNavigation from "../../../components/FixedNavigation/FixedNavigation.component";
import OtherBlogs from "../Components/OtherBlogs.Component";
import ContactUs from "../../../components/ContactUs/ContactUs.component";
import { Helmet } from "react-helmet";
import StayRecommendation from "../../../components/StayRecommendation/StayRecommendation.component";
import WhyStayWithUs from "../../../components/WhyStayWithUs/WhyStayWithUs.component";
import BookingSearchWidget from "../../../components/BookingSearchWidget/BookingSearchWidget.component";
import { cahuitaAreaRecommendations } from "../../../utils/constants";
import { useLocale, useMessages } from "../../../i18n";
import { homePath } from "../../../i18n/paths";
import { canonicalUrl, hreflangLinks } from "../../../i18n/seo";
import { pathForKey } from "../../../routes.config";
import { internalLinkLabel } from "../../../i18n/content/internalLinks";
import { tenHoursInPuertoContent } from "../../../i18n/content/blog";
import { Prose } from "../Components/readability/Prose";
import { BlogFigure, BlogSummary, TipBox } from "../Components/readability/Readability";
import { pickLocale } from "../../../i18n/content/blogReadability";
import { photos, summary } from "../../../i18n/content/blogExtras/TenHoursInPuerto";

const HERO_IMAGE =
  'https://lh3.googleusercontent.com/d/1H81sxVh2z1VmcbZvVTlhdEINmQ0tQ5Es=w1000';

const TenHoursInPuerto = () => {
    const locale = useLocale();
    const m = useMessages();
    const content = tenHoursInPuertoContent(locale);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [])
    return (

        <div className={`listingContainer`}>
            <Helmet>
                <meta charSet="utf-8" />
                <title>{content.seoTitle}</title>
                <meta name="description" content={content.seoDescription} />
                <link rel="canonical" href={canonicalUrl('blogTenhours', locale)} />
                {hreflangLinks('blogTenhours')}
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
                                alt="Traveling to Puerto Viejo by bus"
                                width="1000"
                                height="600"
                            />
                        </div>
                    </div>

                    <div className="description" style={{ maxWidth: 1000, }}>
                        <BlogSummary locale={locale} blogSlug="tenhoursinpuerto" title={content.heading} facts={pickLocale(summary, locale)} />
                        {content.paragraphsBeforeStay.map((paragraph, i) => (
                            <React.Fragment key={i}>
                                {/* The park opens before we get there: show it as we arrive. */}
                                {i === 3 && <BlogFigure locale={locale} photo={photos.parkBeach} />}
                                {/* Which of the two bus stops to use is the practical aside. */}
                                {i === 1 ? <TipBox locale={locale}>{paragraph}</TipBox> : <Prose text={paragraph} />}
                            </React.Fragment>
                        ))}
                        <p>
                            <Link to={pathForKey('blogBushours', locale)}><strong>{internalLinkLabel('blogBushours', locale)}</strong></Link>
                        </p>
                        <p>
                            <Link to={pathForKey('blogCahuitapark', locale)}><strong>{internalLinkLabel('blogCahuitapark', locale)}</strong></Link>
                        </p>
                        <br />

                        {/* Stay Recommendation Component - positioned in middle of article */}
                        <StayRecommendation
                            title={content.stayRecommendationTitle}
                            properties={cahuitaAreaRecommendations(locale)}
                        />
                        <br />

                        {content.paragraphsAfterStay.map((paragraph, i) => (
                            <React.Fragment key={i}>
                                <Prose text={paragraph} />
                                {/* The guided hike, where the howler monkeys show up. */}
                                {i === 0 && <BlogFigure locale={locale} photo={photos.howler} />}
                            </React.Fragment>
                        ))}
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

                    <OtherBlogs currentBlog="tenhoursinpuerto" locale={locale} />
                </Col>
            </Row>
            <ContactUs />
        </div>
    )

}

export default TenHoursInPuerto;
