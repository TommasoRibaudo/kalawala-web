import React, { FC, useEffect } from "react";
import { Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import '../../Listing/Listing.style.scss';
import FixedNavigation from "../../../components/FixedNavigation/FixedNavigation.component";
import ContactUs from "../../../components/ContactUs/ContactUs.component";
import { Helmet } from "react-helmet";
import OtherBlogs from "./OtherBlogs.Component";
import RainyCaribbean from "./RainyCaribbean";
import BookingSearchWidget from "../../../components/BookingSearchWidget/BookingSearchWidget.component";
import StayRecommendation from "../../../components/StayRecommendation/StayRecommendation.component";
import BlogBookingPrompt from "../../../components/BlogBookingPrompt/BlogBookingPrompt.component";
import PartnerOffers from "../../../components/PartnerOffers/PartnerOffers.component";
import WhyStayWithUs from "../../../components/WhyStayWithUs/WhyStayWithUs.component";
import { generalPuertoViejoRecommendations } from "../../../utils/constants";
import { useLocale, useMessages } from "../../../i18n";
import { homePath } from "../../../i18n/paths";
import { canonicalUrl, hreflangLinks } from "../../../i18n/seo";
import { pathForKey, RouteKey } from "../../../routes.config";
import { monthlyWeatherContent, resolveMonthlyWeatherYear, MonthKey } from "../../../i18n/content/blog";
import { internalLinkLabel, RAINY_DAY_LINK_TARGET } from "../../../i18n/content/internalLinks";
import { leadIn } from "./leadIn";
import { Prose, ProseList } from "./readability/Prose";
import { BlogSummary, BlogToc, TipBox, headingId } from "./readability/Readability";

/** Months the site describes as low rain with an often calm sea (weather hub table). */
const DRY_MONTHS: readonly MonthKey[] = ['february', 'march', 'april', 'september', 'october'];

interface IMonthlyWeatherArticle {
    /** Which month's content to render. */
    month: MonthKey;
    /** This page's own route key — drives canonical/hreflang and the Smoobu id. */
    routeKey: RouteKey;
    /** English slug, used to exclude this article from its own OtherBlogs list. */
    slug: string;
    /** Hero image URL. */
    heroImage: string;
}

/**
 * Shared renderer for the twelve month-specific weather spokes. Each spoke is
 * a one-line wrapper that passes its month/routeKey/slug/heroImage in — the
 * copy lives in monthlyWeatherContent(), the layout lives here, so there is a
 * single component to maintain rather than twelve near-identical pages.
 */
const MonthlyWeatherArticle: FC<IMonthlyWeatherArticle> = ({ month, routeKey, slug, heroImage }) => {
    const locale = useLocale();
    const m = useMessages();
    const content = monthlyWeatherContent(month, locale);
    const rainyDayLinkTarget = RAINY_DAY_LINK_TARGET[month];
    const seoTitle = resolveMonthlyWeatherYear(month, content.seoTitle);
    const seoDescription = resolveMonthlyWeatherYear(month, content.seoDescription);
    const heading = resolveMonthlyWeatherYear(month, content.heading);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

        return (
        <div className={`listingContainer`}>
            <Helmet>
                <meta charSet="utf-8" />
                <title>{seoTitle}</title>
                <meta name="description" content={seoDescription} />
                <link rel="canonical" href={canonicalUrl(routeKey, locale)} />
                {hreflangLinks(routeKey)}
            </Helmet>

            <FixedNavigation isBlog={true} />

            <Row className="subContainer" style={{ justifyContent: 'center' }}>
                <Col className="info col" lg={{ order: 'first', span: 8 }} md={{ order: 'first', span: 10 }} sm={12} xs={12}>

                    <div className="blog-header" style={{ maxWidth: 1000, marginBottom: '2rem' }}>
                        <div className="heading title-container">
                            <h1 className="title blog-title">{heading}</h1>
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
                                src={heroImage}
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
                        {/* The month at a glance: the snapshot rows as the summary box. */}
                        <BlogSummary locale={locale} blogSlug={slug} title={heading} facts={content.snapshot} />
                        <TipBox locale={locale}>{m.blog.weatherVariabilityNote}</TipBox>

                        <BlogToc
                            locale={locale}
                            headings={[content.whatItsLikeHeading, content.rainHeading, content.crowdsHeading, content.verdictHeading, content.takeawaysHeading]}
                        />

                        <BlogBookingPrompt locale={locale} topic="weather" month={month} />

                        <h2 id={headingId(content.whatItsLikeHeading)}>{content.whatItsLikeHeading}</h2>
                        <ProseList items={content.whatItsLikeParagraphs} />
                        <PartnerOffers locale={locale} blogSlug={slug} offers={["activity"]} weather={DRY_MONTHS.includes(month) ? 'dry' : 'rainy'} />
                        <br />

                        {/* Stay Recommendation Component - positioned in middle of article */}
                        <StayRecommendation
                            title={content.stayRecommendationTitle}
                            properties={generalPuertoViejoRecommendations(locale)}
                        />
                        <br />

                        <h2 id={headingId(content.rainHeading)}>{content.rainHeading}</h2>
                        <Prose text={content.rainParagraph} />
                        <p>{content.rainyDayIntro}</p>
                        <ul>
                            {content.rainyDayItems.map((item, i) => <li key={i}>{leadIn(item)}</li>)}
                        </ul>
                        <p>
                            <Link to={pathForKey(rainyDayLinkTarget, locale)}><strong>{internalLinkLabel(rainyDayLinkTarget, locale)}</strong></Link>
                        </p>
                        <br />

                        <RainyCaribbean locale={locale} />

                        <h2 id={headingId(content.crowdsHeading)}>{content.crowdsHeading}</h2>
                        <Prose text={content.crowdsParagraph} />
                        <br />

                        {/* Why Stay With Us Component - after main content, before OtherBlogs */}
                        <div style={{ maxWidth: 1000 }}>
                            <WhyStayWithUs locale={locale} ctaLink={homePath(locale)} />
                        </div>
                        <br />

                        <h2 id={headingId(content.verdictHeading)}>{content.verdictHeading}</h2>
                        <Prose text={content.verdictParagraph} />
                        <br />

                        <h2 id={headingId(content.takeawaysHeading)}>{content.takeawaysHeading}</h2>
                        <Prose text={content.takeawaysParagraph} />
                        <br />

                        <p>
                            <Link to={pathForKey('blogWeather', locale)}><strong>{content.hubLinkText}</strong></Link>
                        </p>
                    </div>

                    {/* Smoobu Booking Component */}
                    <div className="blog-smoobu-container" style={{ maxWidth: 1000, marginTop: '2rem', marginBottom: '2rem' }}>
                        <h2 className="smoobu-title">{m.blog.bookYourStay}</h2>
                        <div className="smoobu-wrapper">
                            <BookingSearchWidget locale={locale} variant="hero" source="blog" />
                        </div>
                    </div>

                    <OtherBlogs currentBlog={slug} locale={locale} />
                </Col>
            </Row>

            <ContactUs />
        </div>
    );
};

export default MonthlyWeatherArticle;
