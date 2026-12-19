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
import PartnerOffers from "../../../components/PartnerOffers/PartnerOffers.component";
import { generalPuertoViejoRecommendations } from "../../../utils/constants";
import { useLocale, useMessages } from "../../../i18n";
import { homePath } from "../../../i18n/paths";
import { canonicalUrl, hreflangLinks } from "../../../i18n/seo";
import { pathForKey } from "../../../routes.config";
import { internalLinkLabel } from "../../../i18n/content/internalLinks";
import { gandocaRefugeContent } from "../../../i18n/content/blog";
import { leadIn } from "../Components/leadIn";
import { Prose, ProseList } from "../Components/readability/Prose";
import { BlogFigure, BlogSummary, BlogToc, TipBox, headingId } from "../Components/readability/Readability";
import { pickLocale } from "../../../i18n/content/blogReadability";
import { photos, summary } from "../../../i18n/content/blogExtras/GandocaManzanilloRefuge";

const HERO_IMAGE = "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Lim%C3%B3n_Province%2C_Sixaola%2C_Costa_Rica_-_panoramio_%282%29.jpg/960px-Lim%C3%B3n_Province%2C_Sixaola%2C_Costa_Rica_-_panoramio_%282%29.jpg";

const GandocaManzanilloRefuge = () => {
    const locale = useLocale();
    const m = useMessages();
    const content = gandocaRefugeContent(locale);
    const headings = [
        content.wildlifeHeading,
        content.beachesHeading,
        content.thingsHeading,
        content.practicalHeading,
        content.gettingThereHeading,
        content.takeawaysHeading,
    ];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className={`listingContainer`}>
            <Helmet>
                <meta charSet="utf-8" />
                <title>{content.seoTitle}</title>
                <meta name="description" content={content.seoDescription} />
                <link rel="canonical" href={canonicalUrl('blogGandocaRefuge', locale)} />
                {hreflangLinks('blogGandocaRefuge')}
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
                        <BlogSummary locale={locale} blogSlug="gandoca-manzanillo-refuge" title={content.heading} facts={pickLocale(summary, locale)} />

                        <ProseList items={content.introParagraphs} />

                        <BlogToc locale={locale} headings={headings} />
                        <br />

                        <h2 id={headingId(content.wildlifeHeading)}>{content.wildlifeHeading}</h2>
                        <Prose text={content.wildlifeIntro} />
                        <ul>{content.wildlifeItems.map((item, i) => <li key={i}>{leadIn(item)}</li>)}</ul>
                        <p>
                            <Link to={pathForKey('blogWildlife', locale)}><strong>{internalLinkLabel('blogWildlife', locale)}</strong></Link>
                        </p>
                        <br />

                        <BlogBookingPrompt locale={locale} topic="trip" />
                        <StayRecommendation title={content.stayRecommendationTitle} properties={generalPuertoViejoRecommendations(locale)} />
                        <br />

                        <BlogFigure locale={locale} photo={photos.manzanillo} />
                        <h2 id={headingId(content.beachesHeading)}>{content.beachesHeading}</h2>
                        <Prose text={content.beachesParagraphs[0]} />
                        <TipBox locale={locale}>{content.beachesParagraphs[1]}</TipBox>
                        <p>
                            <Link to={pathForKey('blogBeaches', locale)}><strong>{internalLinkLabel('blogBeaches', locale)}</strong></Link>
                        </p>
                        <br />

                        <BlogFigure locale={locale} photo={photos.puntaMona} />
                        <h2 id={headingId(content.thingsHeading)}>{content.thingsHeading}</h2>
                        <Prose text={content.thingsIntro} />
                        <ul>{content.thingsItems.map((item, i) => <li key={i}>{leadIn(item)}</li>)}</ul>
                        <br />

                        <h2 id={headingId(content.practicalHeading)}>{content.practicalHeading}</h2>
                        <ul>{content.practicalItems.map((item, i) => <li key={i}>{leadIn(item)}</li>)}</ul>
                        <br />

                        <div style={{ maxWidth: 1000 }}>
                            <WhyStayWithUs locale={locale} ctaLink={homePath(locale)} />
                        </div>
                        <br />

                        <h2 id={headingId(content.gettingThereHeading)}>{content.gettingThereHeading}</h2>
                        <Prose text={content.gettingThereParagraph} />
                        <p><Link to={pathForKey('blogGandoca', locale)}><strong>{content.gettingThereLinkText}</strong></Link></p>
                        {/* Getting here on your own wheels, or on the guided ride that ends here. */}
                        <PartnerOffers locale={locale} blogSlug="gandoca-manzanillo-refuge" offers={["tour", "rental"]} />
                        <br />

                        <h2 id={headingId(content.takeawaysHeading)}>{content.takeawaysHeading}</h2>
                        <Prose text={content.takeawaysParagraph} />
                    </div>

                    <div className="blog-smoobu-container" style={{ maxWidth: 1000, marginTop: '2rem', marginBottom: '2rem' }}>
                        <h2 className="smoobu-title">{m.blog.bookYourStay}</h2>
                        <div className="smoobu-wrapper">
                            <BookingSearchWidget locale={locale} variant="hero" source="blog" />
                        </div>
                    </div>

                    <OtherBlogs currentBlog="gandoca-manzanillo-refuge" locale={locale} />
                </Col>
            </Row>

            <ContactUs />
        </div>
    );
};

export default GandocaManzanilloRefuge;
