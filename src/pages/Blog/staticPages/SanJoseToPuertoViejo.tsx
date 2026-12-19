import React, { useEffect } from "react";
import { Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import '../../Listing/Listing.style.scss';
import FixedNavigation from "../../../components/FixedNavigation/FixedNavigation.component";
import ContactUs from "../../../components/ContactUs/ContactUs.component";
import { Helmet } from "react-helmet";
import OtherBlogs from "../Components/OtherBlogs.Component";
import BookingSearchWidget from "../../../components/BookingSearchWidget/BookingSearchWidget.component";
import PartnerOffers from "../../../components/PartnerOffers/PartnerOffers.component";
import StayRecommendation from "../../../components/StayRecommendation/StayRecommendation.component";
import BlogBookingPrompt from "../../../components/BlogBookingPrompt/BlogBookingPrompt.component";
import WhyStayWithUs from "../../../components/WhyStayWithUs/WhyStayWithUs.component";
import { generalPuertoViejoRecommendations } from "../../../utils/constants";
import { useLocale, useMessages } from "../../../i18n";
import { homePath } from "../../../i18n/paths";
import { canonicalUrl, hreflangLinks } from "../../../i18n/seo";
import { pathForKey } from "../../../routes.config";
import { sanJoseOptionsContent } from "../../../i18n/content/blog";
import { internalLinkLabel } from "../../../i18n/content/internalLinks";
import { leadIn } from "../Components/leadIn";
import { Prose, ProseList } from "../Components/readability/Prose";
import { BlogFigure, BlogSummary, BlogToc, TipBox, headingId } from "../Components/readability/Readability";
import { pickLocale } from "../../../i18n/content/blogReadability";
import { photos, summary } from "../../../i18n/content/blogExtras/SanJoseToPuertoViejo";

const HERO_IMAGE = "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Lim%C3%B3n_Province%2C_Sixaola%2C_Costa_Rica_-_panoramio_%282%29.jpg/960px-Lim%C3%B3n_Province%2C_Sixaola%2C_Costa_Rica_-_panoramio_%282%29.jpg";

const SanJoseToPuertoViejo = () => {
    const locale = useLocale();
    const m = useMessages();
    const content = sanJoseOptionsContent(locale);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const cell: React.CSSProperties = { border: '1px solid #ddd', padding: '10px 12px', verticalAlign: 'top' };

    return (
        <div className={`listingContainer`}>
            <Helmet>
                <meta charSet="utf-8" />
                <title>{content.seoTitle}</title>
                <meta name="description" content={content.seoDescription} />
                <link rel="canonical" href={canonicalUrl('blogSanjoseOptions', locale)} />
                {hreflangLinks('blogSanjoseOptions')}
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
                                style={{ maxWidth: '100%', height: 'auto', display: 'block' }}
                                alt={content.heroAlt}
                                width="1000"
                                height="600"
                            />
                            <p style={{ fontSize: '0.85rem', margin: '4px 0 0' }}>{content.photoCredit}</p>
                        </div>
                    </div>

                    <div className="description" style={{ maxWidth: 1000 }}>
                        <BlogSummary locale={locale} blogSlug="san-jose-to-puerto-viejo" title={content.heading} facts={pickLocale(summary, locale)} />
                        <ProseList items={content.introParagraphs} />
                        <BlogToc locale={locale} headings={[content.tableHeading, content.busHeading, content.shuttleHeading, content.transferHeading, content.flightHeading, content.returnHeading, content.chooseHeading, content.takeawaysHeading]} />

                        {/* Comparison table */}
                        <h2 id={headingId(content.tableHeading)}>{content.tableHeading}</h2>
                        <TipBox locale={locale}>{content.tableIntro}</TipBox>
                        <br />
                        <div style={{ overflowX: 'auto', marginBottom: '20px' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
                                <thead>
                                    <tr style={{ backgroundColor: '#f5f5f5' }}>
                                        <th style={{ ...cell, textAlign: 'left' }}>{content.colOption}</th>
                                        <th style={{ ...cell, textAlign: 'left' }}>{content.colCost}</th>
                                        <th style={{ ...cell, textAlign: 'left' }}>{content.colTime}</th>
                                        <th style={{ ...cell, textAlign: 'left' }}>{content.colComfort}</th>
                                        <th style={{ ...cell, textAlign: 'left' }}>{content.colBestFor}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {content.rows.map((r, i) => (
                                        <tr key={r.option} style={i % 2 === 1 ? { backgroundColor: '#f9f9f9' } : undefined}>
                                            <td style={cell}><strong>{r.option}</strong></td>
                                            <td style={cell}>{r.cost}</td>
                                            <td style={cell}>{r.time}</td>
                                            <td style={cell}>{r.comfort}</td>
                                            <td style={cell}>{r.bestFor}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <br />

                        <BlogFigure locale={locale} photo={photos.route32} />
                        <h2 id={headingId(content.busHeading)}>{content.busHeading}</h2>
                        <ProseList items={content.busParagraphs} />
                        <p>
                            <Link to={pathForKey('blogBushours', locale)}><strong>{content.busLinkText}</strong></Link>
                        </p>
                        <br />

                        {/* Stay Recommendation Component - positioned in middle of article */}
                        <BlogBookingPrompt locale={locale} topic="trip" />
                        <StayRecommendation
                            title={content.stayRecommendationTitle}
                            properties={generalPuertoViejoRecommendations(locale)}
                        />
                        <br />

                        <h2 id={headingId(content.shuttleHeading)}>{content.shuttleHeading}</h2>
                        <ProseList items={content.shuttleParagraphs} />
                        <br />

                        <h2 id={headingId(content.transferHeading)}>{content.transferHeading}</h2>
                        <ProseList items={content.transferParagraphs} />
                        <PartnerOffers locale={locale} blogSlug="san-jose-to-puerto-viejo" offers={["transfer"]} transferFrom="san_jose" />
                        <p>
                            <Link to={pathForKey('blogPrivateTransfers', locale)}><strong>{internalLinkLabel('blogPrivateTransfers', locale)}</strong></Link>
                        </p>
                        <br />

                        <BlogFigure locale={locale} photo={photos.limonAirport} />
                        <h2 id={headingId(content.flightHeading)}>{content.flightHeading}</h2>
                        <ProseList items={content.flightParagraphs} />
                        <p>
                            <Link to={pathForKey('blogByplane', locale)}><strong>{content.flightLinkText}</strong></Link>
                        </p>
                        <br />

                        <h2 id={headingId(content.returnHeading)}>{content.returnHeading}</h2>
                        <Prose text={content.returnParagraph} />
                        <p>
                            <Link to={pathForKey('blogPvToSanJoseBus', locale)}><strong>{internalLinkLabel('blogPvToSanJoseBus', locale)}</strong></Link>
                        </p>
                        <br />

                        {/* Why Stay With Us Component - after main content, before OtherBlogs */}
                        <div style={{ maxWidth: 1000 }}>
                            <WhyStayWithUs locale={locale} ctaLink={homePath(locale)} />
                        </div>
                        <br />

                        <h2 id={headingId(content.chooseHeading)}>{content.chooseHeading}</h2>
                        <Prose text={content.chooseIntro} />
                        <ul>
                            {content.chooseListItems.map((item, i) => <li key={i}>{leadIn(item)}</li>)}
                        </ul>
                        <br />

                        <h2 id={headingId(content.takeawaysHeading)}>{content.takeawaysHeading}</h2>
                        <Prose text={content.takeawaysParagraph} />
                    </div>

                    {/* Smoobu Booking Component */}
                    <div className="blog-smoobu-container" style={{ maxWidth: 1000, marginTop: '2rem', marginBottom: '2rem' }}>
                        <h2 className="smoobu-title">{m.blog.bookYourStay}</h2>
                        <div className="smoobu-wrapper">
                            <BookingSearchWidget locale={locale} variant="hero" source="blog" />
                        </div>
                    </div>

                    <OtherBlogs currentBlog="san-jose-to-puerto-viejo" locale={locale} />
                </Col>
            </Row>

            <ContactUs />
        </div>
    );
};

export default SanJoseToPuertoViejo;
