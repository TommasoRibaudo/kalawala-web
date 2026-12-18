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
import { indigenousTravelContent } from "../../../i18n/content/blog";

const HERO_IMAGE = "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Palenque_bribri._Costa_Rica.jpg/960px-Palenque_bribri._Costa_Rica.jpg";

const IndigenousTravel = () => {
    const locale = useLocale();
    const m = useMessages();
    const content = indigenousTravelContent(locale);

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
                    href={canonicalUrl('blogIndigenous', locale)}
                />
                {hreflangLinks('blogIndigenous')}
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

                    <br />
                    <br />
                    <br />
                    <br />

                    <div className="description" style={{ maxWidth: 1000 }}>
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <img
                                loading="eager"
                                fetchPriority="high"
                                decoding="async"
                                src={HERO_IMAGE}
                                className="responsive-image"
                                alt={content.heroAlt}
                            />
                        </div>

                        <br />

                        <p>{content.introParagraph}</p>
                        <p>
                            <Link to={pathForKey('blogBeaches', locale)}><strong>{internalLinkLabel('blogBeaches', locale)}</strong></Link>
                        </p>
                        <br />
                        {/* Stay Recommendation Component - positioned in middle of article */}
                        <BlogBookingPrompt locale={locale} topic="trip" />
                        <StayRecommendation
                            title={content.stayRecommendationTitle}
                            properties={generalPuertoViejoRecommendations(locale)}
                        />

                        <p>{content.afterStayParagraph}</p>

                        <br />

                        <h2>{content.territoriesHeading}</h2>

                        <p>{content.territoriesParagraphs[0]}</p>

                        <br />

                        <p>{content.territoriesParagraphs[1]}</p>

                        <br />

                        <h2>{content.experiencesHeading}</h2>

                        <p>{content.experiencesIntro}</p>

                        <br />

                        <h3>{content.dailyLifeHeading}</h3>

                        <p>{content.dailyLifeParagraph}</p>

                        <br />

                        <h3>{content.cacaoHeading}</h3>

                        <p>{content.cacaoParagraphs[0]}</p>

                        <br />

                        <p>{content.cacaoParagraphs[1]}</p>
                        {/* Mistery Jungle's guided ride to a Bribri cacao farm. */}
                        <PartnerOffers locale={locale} blogSlug="indigenousTravelPV" offers={["tour"]} />

                        <br />

                        <h3>{content.medicinalHeading}</h3>

                        <p>{content.medicinalParagraphs[0]}</p>

                        <br />

                        <p>{content.medicinalParagraphs[1]}</p>

                        <br />

                        <h2>{content.operatorsHeading}</h2>

                        <p>{content.operatorsIntro}</p>

                        <br />

                        <ul>
                            {content.operators.map((op) => (
                                <li key={op.name}>
                                    {op.routeKey ? (
                                        // Booked through us: our own guide, not the operator's site.
                                        <Link to={pathForKey(op.routeKey, locale)}><strong>{op.name}</strong></Link>
                                    ) : (
                                        <a href={op.href} target="_blank" rel="noopener noreferrer">
                                            <strong>{op.name}</strong>
                                        </a>
                                    )} – {op.description}
                                </li>
                            ))}
                        </ul>

                        {/* Why Stay With Us Component - after main content, before OtherBlogs */}
                        <div style={{ maxWidth: 1000 }}>
                            <WhyStayWithUs
                                locale={locale}
                                ctaLink={homePath(locale)}
                            />
                        </div>

                        <p>{content.askAboutTourParagraph}</p>

                        <br />

                        <h2>{content.tipsHeading}</h2>

                        <p>{content.tipsParagraphs[0]}</p>

                        <br />

                        <p>{content.tipsParagraphs[1]}</p>

                        <br />

                        <p>{content.tipsParagraphs[2]}</p>

                        <br />

                        <h2>{content.differentWayHeading}</h2>

                        <p>{content.differentWayParagraphs[0]}</p>

                        <br />

                        <p>{content.differentWayParagraphs[1]}</p>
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

                    <OtherBlogs
                        currentBlog="indigenousTravelPV"
                        locale={locale}
                    />
                </Col>
            </Row>

            <ContactUs />
        </div>

    )

}

export default IndigenousTravel;
