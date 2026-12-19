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
import { bestTimeToVisitContent } from "../../../i18n/content/blog";
import { leadIn } from "../Components/leadIn";
import { Prose, ProseList } from "../Components/readability/Prose";
import { BlogFigure, BlogSummary, BlogToc, TipBox, headingId } from "../Components/readability/Readability";
import { pickLocale } from "../../../i18n/content/blogReadability";
import { photos, summary } from "../../../i18n/content/blogExtras/BestTimeToVisitPuerto";

const HERO_IMAGE = "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Lim%C3%B3n_Province%2C_Puerto_Viejo_de_Talamanca%2C_Costa_Rica_-_panoramio_%281%29.jpg/1280px-Lim%C3%B3n_Province%2C_Puerto_Viejo_de_Talamanca%2C_Costa_Rica_-_panoramio_%281%29.jpg?20170313071619";

const BestTimeToVisitPuerto = () => {
    const locale = useLocale();
    const m = useMessages();
    const content = bestTimeToVisitContent(locale);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [])
    return (

        <div className={`listingContainer`}>
            <Helmet>
                <meta charSet="utf-8" />
                <title>{content.seoTitle}</title>
                <meta
                    name="description"
                    content={content.seoDescription}
                />
                <link
                    rel="canonical"
                    href={canonicalUrl('blogBesttime', locale)}
                />
                {hreflangLinks('blogBesttime')}
            </Helmet>

            <FixedNavigation isBlog={true} />

            <Row className="subContainer" style={{ justifyContent: 'center' }}>
                <Col
                    className="info col"
                    lg={{ order: 'first', span: 8 }}
                    md={{ order: 'first', span: 10 }}
                    sm={12}
                    xs={12}
                >
                    <br />

                    <div className="heading title-container" style={{ maxWidth: 1000 }}>
                        <h1 className="title blog-title">
                            {content.heading}
                        </h1>
                        <br />
                        <div className="border"></div>
                    </div>

                    <div className="description" style={{ maxWidth: 1000 }}>
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <img
                                loading="eager"
                                fetchPriority="high"
                                decoding="async"
                                src={HERO_IMAGE}
                                className="responsive-image"
                                alt={content.heroAlt}
                                style={{
                                    maxWidth: '100%',
                                    height: 'auto',
                                    display: 'block'
                                }}
                                width="1000"
                                height="600"
                            />
                        </div>
                        {content.photoCredit}

                        <br />
                        <br />

                        <BlogSummary locale={locale} blogSlug="bestTimeToVisitPuerto" title={content.heading} facts={pickLocale(summary, locale)} />
                        <ProseList items={content.introParagraphs} />

                        <BlogToc
                            locale={locale}
                            headings={[
                                content.hardToPredictHeading,
                                content.bestTimeHeading,
                                content.febAprHeading,
                                content.wetMonthsHeading,
                                content.tipsHeading,
                                content.conclusionHeading,
                            ]}
                        />

                        <BlogBookingPrompt locale={locale} topic="bestTime" />

                        {/* Stay Recommendation Component - positioned in middle of article */}
                        <StayRecommendation
                            title={content.stayRecommendationTitle}
                            properties={generalPuertoViejoRecommendations(locale)}
                        />

                        <h2 id={headingId(content.hardToPredictHeading)}>{content.hardToPredictHeading}</h2>

                        <ProseList items={content.hardToPredictParagraphs} />

                        <ul>
                            {content.surprisesListItems.map((item, i) => <li key={i}>{leadIn(item)}</li>)}
                        </ul>

                        <br />

                        {/* September and October: clear sky and a calm sea. */}
                        <BlogFigure locale={locale} photo={photos.calmSea} />
                        <h2 id={headingId(content.bestTimeHeading)}>{content.bestTimeHeading}</h2>

                        <ProseList items={content.bestTimeParagraphs} />

                        <ul>
                            {content.bestTimeListItems.map((item, i) => <li key={i}>{leadIn(item)}</li>)}
                        </ul>
                        <p>
                            <Link to={pathForKey('blogWeather', locale)}><strong>{internalLinkLabel('blogWeather', locale)}</strong></Link>
                        </p>

                        <br />

                        <h2 id={headingId(content.febAprHeading)}>{content.febAprHeading}</h2>

                        <Prose text={content.febAprParagraphs[0]} />
                        {/* "Keep a rainy-day plan ready." */}
                        <TipBox locale={locale}>{content.febAprParagraphs[1]}</TipBox>

                        <br />

                        {/* The wetter months: grey sky and a rougher sea. */}
                        <BlogFigure locale={locale} photo={photos.greySky} />
                        <h2 id={headingId(content.wetMonthsHeading)}>{content.wetMonthsHeading}</h2>

                        <ProseList items={content.wetMonthsParagraphs} />

                        {/* Why Stay With Us Component - after main content, before OtherBlogs */}
                        <div style={{ maxWidth: 1000 }}>
                            <WhyStayWithUs locale={locale} ctaLink={homePath(locale)} />
                        </div>

                        <br />

                        <h2 id={headingId(content.tipsHeading)}>{content.tipsHeading}</h2>

                        <ul>
                            {content.tipsListItems.map((item, i) => <li key={i}>{leadIn(item)}</li>)}
                        </ul>

                        <br />

                        <h2 id={headingId(content.conclusionHeading)}>{content.conclusionHeading}</h2>

                        <Prose text={content.conclusionParagraph} />
                    </div>

                    <div
                        className="blog-smoobu-container"
                        style={{
                            maxWidth: 1000,
                            marginTop: '2rem',
                            marginBottom: '2rem',
                        }}
                    >
                        <h2 className="smoobu-title">{m.blog.bookYourStay}</h2>
                        <div className="smoobu-wrapper">
                            <BookingSearchWidget locale={locale} variant="hero" source="blog" />
                        </div>
                    </div>

                    <OtherBlogs currentBlog="bestTimeToVisitPuerto" locale={locale} />
                </Col>
            </Row>

            <ContactUs />
        </div>


    )

}

export default BestTimeToVisitPuerto;
