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
import { generalPuertoViejoRecommendations } from "../../../utils/constants";
import { useLocale, useMessages } from "../../../i18n";
import { canonicalUrl, hreflangLinks } from "../../../i18n/seo";
import { pathForKey } from "../../../routes.config";
import { internalLinkLabel } from "../../../i18n/content/internalLinks";
import { beachSafetyMapContent, caribbeanGuardBeachUrl, CARIBBEAN_GUARD_MAP_URL } from "../../../i18n/content/blog";
import { Prose, ProseList } from "../Components/readability/Prose";
import { BlogFigure, BlogSummary, BlogToc, TipBox, headingId } from "../Components/readability/Readability";
import { pickLocale } from "../../../i18n/content/blogReadability";
import { photos, summary } from "../../../i18n/content/blogExtras/BeachSafetyMap";

// Punta Uva, the calm-water beach the article points swimmers to.
const HERO_IMAGE = "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Playa_de_Punta_Uva%2C_Costa_Rica.jpg/1280px-Playa_de_Punta_Uva%2C_Costa_Rica.jpg";
const DONATE_URL = "https://www.caribbeanguard.org/donar";

const cell: React.CSSProperties = { border: '1px solid #ddd', padding: '10px 12px', verticalAlign: 'top' };
const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const BeachSafetyMap = () => {
    const locale = useLocale();
    const m = useMessages();
    const content = beachSafetyMapContent(locale);
    const mapUrl = CARIBBEAN_GUARD_MAP_URL;
    const headings = [
        content.readHeading,
        content.beachesHeading,
        content.limitsHeading,
        content.ripHeading,
        content.phoneHeading,
        content.guardHeading,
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
                <link rel="canonical" href={canonicalUrl('blogBeachSafety', locale)} />
                {hreflangLinks('blogBeachSafety')}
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
                                alt={content.heroAlt} width="1280" height="960" />
                            <p style={{ fontSize: '0.85rem', margin: '4px 0 0' }}>{content.photoCredit}</p>
                        </div>
                    </div>

                    <div className="description" style={{ maxWidth: 1000 }}>
                        <BlogSummary locale={locale} blogSlug="puerto-viejo-beach-safety-map" title={content.heading} facts={pickLocale(summary, locale)} />

                        <ProseList items={content.introParagraphs} />
                        <p>
                            <a href={mapUrl} {...external}><strong>{content.mapButtonText}</strong></a>
                        </p>

                        <BlogToc locale={locale} headings={headings} />
                        <br />

                        <h2 id={headingId(content.readHeading)}>{content.readHeading}</h2>
                        <ProseList items={content.readParagraphs} />
                        <br />

                        <h2 id={headingId(content.beachesHeading)}>{content.beachesHeading}</h2>
                        <Prose text={content.beachesIntro} />
                        <div style={{ overflowX: 'auto', marginBottom: '20px' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
                                <thead>
                                    <tr style={{ backgroundColor: '#f5f5f5' }}>
                                        <th style={{ ...cell, textAlign: 'left' }}>{content.colBeach}</th>
                                        <th style={{ ...cell, textAlign: 'center' }}>{content.colLevel}</th>
                                        <th style={{ ...cell, textAlign: 'left' }}>{content.colNote}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {content.rows.map((r, i) => (
                                        <tr key={r.name} style={i % 2 === 1 ? { backgroundColor: '#f9f9f9' } : undefined}>
                                            <td style={cell}>
                                                <a href={caribbeanGuardBeachUrl(r.zone)} {...external}><strong>{r.name}</strong></a>
                                            </td>
                                            <td style={{ ...cell, textAlign: 'center', whiteSpace: 'nowrap' }}>{r.level}</td>
                                            <td style={cell}>{r.note}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <Prose text={content.beachesAfter[0]} />
                        <BlogFigure locale={locale} photo={photos.playaNegra} />
                        <Prose text={content.beachesAfter[1]} />
                        <p>
                            <Link to={pathForKey('blogBeaches', locale)}><strong>{internalLinkLabel('blogBeaches', locale)}</strong></Link>
                        </p>
                        <br />

                        <h2 id={headingId(content.limitsHeading)}>{content.limitsHeading}</h2>
                        <Prose text={content.limitsParagraphs[0]} />
                        <TipBox locale={locale}>{content.limitsParagraphs[1]}</TipBox>
                        <br />

                        <h2 id={headingId(content.ripHeading)}>{content.ripHeading}</h2>
                        <TipBox locale={locale}>{content.ripParagraphs}</TipBox>
                        <br />

                        <h2 id={headingId(content.phoneHeading)}>{content.phoneHeading}</h2>
                        <ProseList items={content.phoneParagraphs} />
                        <p>
                            <a href={mapUrl} {...external}><strong>{content.mapButtonText}</strong></a>
                        </p>
                        <br />

                        <StayRecommendation
                            title={content.stayRecommendationTitle}
                            properties={generalPuertoViejoRecommendations(locale)}
                        />
                        <br />

                        <h2 id={headingId(content.guardHeading)}>{content.guardHeading}</h2>
                        <ProseList items={content.guardParagraphs} />
                        <p>
                            <a href={DONATE_URL} {...external}><strong>{content.donateLinkText}</strong></a>
                        </p>
                    </div>

                    <div className="blog-smoobu-container" style={{ maxWidth: 1000, marginTop: '2rem', marginBottom: '2rem' }}>
                        <h2 className="smoobu-title">{m.blog.bookYourStay}</h2>
                        <div className="smoobu-wrapper">
                            <BookingSearchWidget locale={locale} variant="hero" source="blog" />
                        </div>
                    </div>

                    <OtherBlogs currentBlog="puerto-viejo-beach-safety-map" locale={locale} />
                </Col>
            </Row>

            <ContactUs />
        </div>
    );
};

export default BeachSafetyMap;
