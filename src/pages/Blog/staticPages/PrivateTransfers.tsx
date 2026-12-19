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
import { useLocale, useMessages } from "../../../i18n";
import { canonicalUrl, hreflangLinks } from "../../../i18n/seo";
import { pathForKey, type RouteKey } from "../../../routes.config";
import { internalLinkLabel } from "../../../i18n/content/internalLinks";
import { privateTransfersContent } from "../../../i18n/content/blog";
import { leadIn } from "../Components/leadIn";
import { Prose, ProseList } from "../Components/readability/Prose";
import { BlogFigure, BlogSummary, BlogToc, TipBox, headingId } from "../Components/readability/Readability";
import { pickLocale } from "../../../i18n/content/blogReadability";
import { photos, summary } from "../../../i18n/content/blogExtras/PrivateTransfers";

const cell: React.CSSProperties = { border: '1px solid #ddd', padding: '10px 12px', verticalAlign: 'top' };

/** Guides for readers who would rather take the bus or fly. */
const OTHER_WAYS: RouteKey[] = ['blogSanjoseOptions', 'blogPvToSanJoseBus', 'blogByplane', 'blogCahuitaLimon'];

/**
 * The page for the transfer quote form: the form first, then the routes and
 * prices the transport guides already state, how booking on WhatsApp works,
 * and links to the bus and plane guides.
 */
const PrivateTransfers = () => {
    const locale = useLocale();
    const m = useMessages();
    const content = privateTransfersContent(locale);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className={`listingContainer`}>
            <Helmet>
                <meta charSet="utf-8" />
                <title>{content.seoTitle}</title>
                <meta name="description" content={content.seoDescription} />
                <link rel="canonical" href={canonicalUrl('blogPrivateTransfers', locale)} />
                {hreflangLinks('blogPrivateTransfers')}
            </Helmet>

            <FixedNavigation isBlog={true} />

            <Row className="subContainer" style={{ justifyContent: 'center' }}>
                <Col className="info col" lg={{ order: 'first', span: 8 }} md={{ order: 'first', span: 10 }} sm={12} xs={12}>

                    <div className="blog-header" style={{ maxWidth: 1000, marginBottom: '1.5rem' }}>
                        <div className="heading title-container">
                            <h1 className="title blog-title">{content.heading}</h1>
                            <div className="border"></div>
                        </div>
                    </div>

                    <div className="description" style={{ maxWidth: 1000 }}>
                        {/* The quote form sits right below the intro, so the summary leaves out its own WhatsApp button. */}
                        <BlogSummary locale={locale} blogSlug="private-transfers-puerto-viejo" title={content.heading} facts={pickLocale(summary, locale)} contact={false} />
                        <ProseList items={content.introParagraphs} />

                        <PartnerOffers locale={locale} blogSlug="private-transfers-puerto-viejo" offers={["transfer"]} />
                        <BlogToc locale={locale} headings={[content.pricesHeading, content.howHeading ?? "", content.doorHeading, content.faqHeading, content.guidesHeading]} />
                        <BlogFigure locale={locale} photo={photos.route32} />

                        <h2 id={headingId(content.pricesHeading)}>{content.pricesHeading}</h2>
                        <div style={{ overflowX: 'auto', marginBottom: '12px' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
                                <thead>
                                    <tr style={{ backgroundColor: '#f5f5f5' }}>
                                        <th style={{ ...cell, textAlign: 'start' }}>{content.tableRouteHeader}</th>
                                        <th style={{ ...cell, textAlign: 'start' }}>{content.tablePriceHeader}</th>
                                        <th style={{ ...cell, textAlign: 'start' }}>{content.tableTimeHeader}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {content.prices.map(([route, price, time], i) => (
                                        <tr key={route} style={i % 2 === 1 ? { backgroundColor: '#f9f9f9' } : undefined}>
                                            <th scope="row" style={{ ...cell, textAlign: 'start' }}>{route}</th>
                                            <td style={cell}>{price}</td>
                                            <td style={cell}>{time}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <TipBox locale={locale}>{content.pricesNote}</TipBox>
                        <br />

                        {content.howHeading && content.howItems && (
                            <>
                                <h2 id={headingId(content.howHeading)}>{content.howHeading}</h2>
                                <ol>
                                    {content.howItems.map((item, i) => <li key={i}>{leadIn(item)}</li>)}
                                </ol>
                                <br />
                            </>
                        )}

                        <BlogFigure locale={locale} photo={photos.sjo} />
                        <h2 id={headingId(content.doorHeading)}>{content.doorHeading}</h2>
                        <ProseList items={content.doorParagraphs} />
                        <br />

                        <h2 id={headingId(content.faqHeading)}>{content.faqHeading}</h2>
                        {content.faqItems.map(({ q, a }) => (
                            <React.Fragment key={q}>
                                <h3 style={{ fontSize: '1.15rem', marginTop: '1.25rem' }}>{q}</h3>
                                <Prose text={a} />
                            </React.Fragment>
                        ))}
                        <br />

                        <h2 id={headingId(content.guidesHeading)}>{content.guidesHeading}</h2>
                        {OTHER_WAYS.map((key) => (
                            <p key={key}>
                                <Link to={pathForKey(key, locale)}><strong>{internalLinkLabel(key, locale)}</strong></Link>
                            </p>
                        ))}
                    </div>

                    <div className="blog-smoobu-container" style={{ maxWidth: 1000, marginTop: '2rem', marginBottom: '2rem' }}>
                        <h2 className="smoobu-title">{m.blog.bookYourStay}</h2>
                        <div className="smoobu-wrapper">
                            <BookingSearchWidget locale={locale} variant="hero" source="blog" />
                        </div>
                    </div>

                    <OtherBlogs currentBlog="private-transfers-puerto-viejo" locale={locale} />
                </Col>
            </Row>

            <ContactUs />
        </div>
    );
};

export default PrivateTransfers;
