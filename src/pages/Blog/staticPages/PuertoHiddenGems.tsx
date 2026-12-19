import React, { useEffect } from "react";
import { Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import '../../Listing/Listing.style.scss';

import FixedNavigation from "../../../components/FixedNavigation/FixedNavigation.component";
import OtherBlogs from "../Components/OtherBlogs.Component";
import { generalPuertoViejoRecommendations } from "../../../utils/constants";
import ContactUs from "../../../components/ContactUs/ContactUs.component";
import { Helmet } from "react-helmet";
import BookingSearchWidget from "../../../components/BookingSearchWidget/BookingSearchWidget.component";
import StayRecommendation from "../../../components/StayRecommendation/StayRecommendation.component";
import BlogBookingPrompt from "../../../components/BlogBookingPrompt/BlogBookingPrompt.component";
import WhyStayWithUs from "../../../components/WhyStayWithUs/WhyStayWithUs.component";
import { useLocale, useMessages } from "../../../i18n";
import { homePath } from "../../../i18n/paths";
import { canonicalUrl, hreflangLinks } from "../../../i18n/seo";
import { pathForKey } from "../../../routes.config";
import { internalLinkLabel } from "../../../i18n/content/internalLinks";
import { puertoHiddenGemsContent, HiddenGemSection } from "../../../i18n/content/blog";
import { leadIn } from "../Components/leadIn";
import { Prose } from "../Components/readability/Prose";
import { BlogFigure, BlogSummary, BlogToc, TipBox, headingId } from "../Components/readability/Readability";
import { pickLocale, type BlogPhoto } from "../../../i18n/content/blogReadability";
import type { Locale } from "../../../i18n";
import { photos, summary } from "../../../i18n/content/blogExtras/PuertoHiddenGems";

const HERO_IMAGE = "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Puerto_Viejo_de_Talamanca%2C_Costa_Rica_2012.JPG/960px-Puerto_Viejo_de_Talamanca%2C_Costa_Rica_2012.JPG?20120902175205";

// A photo shown before the section at that index: the Jaguar Rescue Center's
// animals, Punta Uva, and Punta Mona inside the refuge.
const SECTION_PHOTOS: Record<number, BlogPhoto> = { 2: photos.jaguarRescue, 3: photos.puntaUva, 5: photos.puntaMona };

const Section = ({ section, locale, photo }: { section: HiddenGemSection; locale: Locale; photo?: BlogPhoto }) => (
    <>
        {photo && <BlogFigure locale={locale} photo={photo} />}
        <h2 id={headingId(section.headingText)}>
            {section.headingHref ? (
                <a href={section.headingHref} target="_blank" rel="noopener noreferrer">{section.headingText}</a>
            ) : section.headingText}
        </h2>
        <Prose text={section.paragraphs[0]} />
        <Prose text={section.paragraphs[1]} />
        <br />
        {section.list && (
            <>
                <p>{section.list.label}</p>
                <ul>
                    {section.list.items.map((item) => <li key={item}>{leadIn(item)}</li>)}
                </ul>
            </>
        )}
        {section.tipLine && <TipBox locale={locale}>{section.tipLine}</TipBox>}
        <br />
    </>
);

const PuertoHiddenGems = () => {
    const locale = useLocale();
    const m = useMessages();
    const content = puertoHiddenGemsContent(locale);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [])
    return (

        <div className={`listingContainer`}>
            <Helmet>
                <meta charSet="utf-8" />
                <title>{content.seoTitle}</title>
                <meta name="description" content={content.seoDescription} />
                <link rel="canonical" href={canonicalUrl('blogHiddengems', locale)} />
                {hreflangLinks('blogHiddengems')}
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
                                alt={content.heroAlt}
                                width="1000"
                                height="600"
                            />
                            <p style={{ fontSize: '0.85rem', margin: '4px 0 0' }}>{content.photoCredit}</p>
                        </div>
                    </div>
                    <div className="description" style={{ maxWidth: 1000 }}>
                        <BlogSummary locale={locale} blogSlug="puertoHiddenGems" title={content.heading} facts={pickLocale(summary, locale)} />
                        <Prose text={content.introParagraphs[0]} />
                        {/* "Bring sun protection and go early": the one practical note before the list. */}
                        <TipBox locale={locale}>{content.introParagraphs[1]}</TipBox>

                        <BlogToc
                            locale={locale}
                            headings={[...content.sections.map((s) => s.headingText), content.tipsHeading]}
                        />

                        {/* Optional: Stay Recommendation Component - place near the top */}
                        <BlogBookingPrompt locale={locale} topic="trip" />
                        <StayRecommendation
                            title={content.stayRecommendationTitle}
                            properties={generalPuertoViejoRecommendations(locale)}
                        />
                        <br />

                        {content.sections.slice(0, 6).map((section, i) => (
                            <Section key={i} section={section} locale={locale} photo={SECTION_PHOTOS[i]} />
                        ))}
                        <p>
                            <Link to={pathForKey('blogBeaches', locale)}><strong>{internalLinkLabel('blogBeaches', locale)}</strong></Link>
                        </p>
                        <p>
                            <Link to={pathForKey('blogGandocaRefuge', locale)}><strong>{internalLinkLabel('blogGandocaRefuge', locale)}</strong></Link>
                        </p>
                        <br />

                        {/* Why Stay With Us Component - after main content, before OtherBlogs */}
                        <div style={{ maxWidth: 1000 }}>
                            <WhyStayWithUs locale={locale} ctaLink={homePath(locale)} />
                        </div>

                        <h2 id={headingId(content.tipsHeading)}>{content.tipsHeading}</h2>
                        <Prose text={content.tipsIntro} />
                        <p>
                            <ul>
                                {content.tipsListItems.map((item, i) => <li key={i}>{leadIn(item)}</li>)}
                            </ul>
                        </p>
                        <br />

                        <Prose text={content.closingParagraph} />
                    </div>

                    {/* Smoobu Booking Component */}
                    <div className="blog-smoobu-container" style={{ maxWidth: 1000, marginTop: '2rem', marginBottom: '2rem' }}>
                        <h2 className="smoobu-title">{m.blog.bookYourStay}</h2>
                        <div className="smoobu-wrapper">
                            <BookingSearchWidget locale={locale} variant="hero" source="blog" />
                        </div>
                    </div>

                    <OtherBlogs currentBlog="puertoHiddenGems" locale={locale} />
                </Col>
            </Row>
            <ContactUs />
        </div>
    )

}

export default PuertoHiddenGems;
