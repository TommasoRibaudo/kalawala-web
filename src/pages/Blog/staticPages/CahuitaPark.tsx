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
import WhyStayWithUs from "../../../components/WhyStayWithUs/WhyStayWithUs.component";
import { generalPuertoViejoRecommendations } from "../../../utils/constants";
import { useLocale, useMessages } from "../../../i18n";
import { homePath } from "../../../i18n/paths";
import { canonicalUrl, hreflangLinks } from "../../../i18n/seo";
import { pathForKey } from "../../../routes.config";
import { internalLinkLabel } from "../../../i18n/content/internalLinks";
import { cahuitaParkContent } from "../../../i18n/content/blog";
import { leadIn } from "../Components/leadIn";
import { Prose, ProseList } from "../Components/readability/Prose";
import { BlogFigure, BlogSummary, BlogToc, TipBox, headingId } from "../Components/readability/Readability";
import { pickLocale } from "../../../i18n/content/blogReadability";
import { photos, summary } from "../../../i18n/content/blogExtras/CahuitaPark";

const HERO_IMAGE = "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Cahuita_national_park%2C_Costa_Rica.jpg/1280px-Cahuita_national_park%2C_Costa_Rica.jpg?20090819063715";

const CahuitaPark = () => {
    const locale = useLocale();
    const m = useMessages();
    const content = cahuitaParkContent(locale);
    const headings = [
        content.enterHeading,
        content.snorkelHeading,
        content.wildlifeHeading,
        content.scheduleHeading,
        content.boatHeading,
        content.plasticHeading,
        content.tipsHeading,
    ];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [])
    return (

        <div className={`listingContainer`}>
            <Helmet>
                <meta charSet="utf-8" />
                <title>{content.seoTitle}</title>
                <meta name="description" content={content.seoDescription} />
                <link rel="canonical" href={canonicalUrl('blogCahuitapark', locale)} />
                {hreflangLinks('blogCahuitapark')}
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
                                style={{
                                    maxWidth: '100%',
                                    height: 'auto',
                                    display: 'block'
                                }}
                                alt="Cahuita National Park Beach"
                                width="1000"
                                height="600"
                            />
                            <p style={{ fontSize: '0.85rem', margin: '4px 0 0' }}>{content.photoCredit}</p>
                        </div>
                    </div>
                    <div className="description" style={{ maxWidth: 1000, }}>
                        <BlogSummary locale={locale} blogSlug="cahuitaParkwhattodo" title={content.heading} facts={pickLocale(summary, locale)} />

                        <ProseList items={content.introParagraphs} />
                        <p>
                            <Link to={pathForKey('blogTenhours', locale)}><strong>{internalLinkLabel('blogTenhours', locale)}</strong></Link>
                        </p>

                        <BlogToc locale={locale} headings={headings} />

                        <br />
                        <h3 id={headingId(content.enterHeading)}><strong>{content.enterHeading}</strong></h3>
                        <ProseList items={content.enterParagraphs} />
                        <p>
                            <Link to={pathForKey('blogCahuitaLimon', locale)}><strong>{internalLinkLabel('blogCahuitaLimon', locale)}</strong></Link>
                        </p>

                        <br />
                        {/* Stay Recommendation Component - positioned in middle of article */}
                        <BlogBookingPrompt locale={locale} topic="trip" />
                        <StayRecommendation
                            title={content.stayRecommendationTitle}
                            properties={generalPuertoViejoRecommendations(locale)}
                        />
                        <br />

                        <BlogFigure locale={locale} photo={photos.reef} />
                        <h3 id={headingId(content.snorkelHeading)}><strong>{content.snorkelHeading}</strong></h3>
                        <ProseList items={content.snorkelParagraphs} />
                        <ul>
                            {content.snorkelListItems.map((item, i) => <li key={i}>{leadIn(item)}</li>)}
                        </ul>

                        <TipBox locale={locale}>{content.snorkelClosing}</TipBox>

                        <br />
                        <BlogFigure locale={locale} photo={photos.capuchin} />
                        <h3 id={headingId(content.wildlifeHeading)}><strong>{content.wildlifeHeading}</strong></h3>
                        <Prose text={content.wildlifeParagraphs[0]} />
                        <TipBox locale={locale}>{content.wildlifeParagraphs.slice(1)}</TipBox>
                        <p>
                            <Link to={pathForKey('blogWildlife', locale)}><strong>{internalLinkLabel('blogWildlife', locale)}</strong></Link>
                        </p>

                        <br />
                        <h3 id={headingId(content.scheduleHeading)}><strong>{content.scheduleHeading}</strong></h3>
                        <ProseList items={content.scheduleParagraphs} />

                    {/* Why Stay With Us Component - after main content, before OtherBlogs */}
                    <div style={{ maxWidth: 1000 }}>
                        <WhyStayWithUs
                            locale={locale}
                            ctaLink={homePath(locale)}
                        />
                    </div>

                        <BlogFigure locale={locale} photo={photos.trail} />
                        <h3 id={headingId(content.boatHeading)}><strong>{content.boatHeading}</strong></h3>
                        <ProseList items={content.boatParagraphs} />

                        <br />
                        <h3 id={headingId(content.plasticHeading)}><strong>{content.plasticHeading}</strong></h3>
                        <ProseList items={content.plasticParagraphs} />

                        <br />
                        <h3 id={headingId(content.tipsHeading)}><strong>{content.tipsHeading}</strong></h3>
                        <ul>
                            {content.tipsListItems.map((item, i) => <li key={i}>{leadIn(item)}</li>)}
                        </ul>
                        <Prose text={content.closing} />
                    </div>


                    {/* Smoobu Booking Component */}
                    <div className="blog-smoobu-container" style={{ maxWidth: 1000, marginTop: '2rem', marginBottom: '2rem' }}>
                        <h2 className="smoobu-title">{m.blog.bookYourStay}</h2>
                        <div className="smoobu-wrapper">
                            <BookingSearchWidget locale={locale} variant="hero" source="blog" />
                        </div>
                    </div>

                    <OtherBlogs currentBlog="cahuitaParkwhattodo" locale={locale} />
                </Col>
            </Row>
            <ContactUs />
        </div>
    )

}

export default CahuitaPark;
