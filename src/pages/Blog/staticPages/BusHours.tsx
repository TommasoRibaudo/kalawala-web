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
import { busHoursContent, BusHoursContent } from "../../../i18n/content/blog";
import {
    LIMON_PUERTO_VIEJO_SCHEDULE, SCHEDULES_CHECKED, PUERTO_VIEJO_TO_SAN_JOSE, SAN_JOSE_TO_PUERTO_VIEJO,
    departureLabels, withScheduleYear,
} from "../busSchedules";
import { leadIn } from "../Components/leadIn";
import { Prose } from "../Components/readability/Prose";
import { BlogFigure, BlogSummary, BlogToc, headingId } from "../Components/readability/Readability";
import { pickLocale } from "../../../i18n/content/blogReadability";
import { photos, summary } from "../../../i18n/content/blogExtras/BusHours";

const HERO_IMAGE = "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Lim%C3%B3n_Province%2C_Sixaola%2C_Costa_Rica_-_panoramio_%282%29.jpg/960px-Lim%C3%B3n_Province%2C_Sixaola%2C_Costa_Rica_-_panoramio_%282%29.jpg";

const badges = (times: string[], color: string) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(80px, 1fr))', gap: '8px', fontSize: '14px' }}>
        {times.map((time) => (
            <span key={time} style={{ backgroundColor: color, padding: '4px 8px', borderRadius: '4px', textAlign: 'center' }}>{time}</span>
        ))}
    </div>
);

const SimpleScheduleTable = ({ content, rows }: { content: BusHoursContent, rows: [string, string[]][] }) => (
    <div style={{ overflowX: 'auto', marginBottom: '20px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
            <thead>
                <tr style={{ backgroundColor: '#f5f5f5' }}>
                    <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left', width: '50%' }}>{content.tableRouteHeader}</th>
                    <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'center', width: '50%' }}>{content.tableDepartureHeader}</th>
                </tr>
            </thead>
            <tbody>
                {rows.map(([route, times], i) => (
                    <tr key={route} style={i % 2 === 1 ? { backgroundColor: '#f9f9f9' } : undefined}>
                        <td style={{ border: '1px solid #ddd', padding: '12px', verticalAlign: 'top' }}><strong>{route}</strong></td>
                        <td style={{ border: '1px solid #ddd', padding: '12px', verticalAlign: 'top' }}>{badges(times, '#e8f4f8')}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

const SplitScheduleTable = ({ content, rows }: { content: BusHoursContent, rows: [string, string[], string[]][] }) => (
    <div style={{ overflowX: 'auto', marginBottom: '20px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
            <thead>
                <tr style={{ backgroundColor: '#f5f5f5' }}>
                    <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'left', width: '25%' }}>{content.tableRouteHeader}</th>
                    <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'center', width: '37.5%' }}>{content.tableWeekdayHeader}</th>
                    <th style={{ border: '1px solid #ddd', padding: '12px', textAlign: 'center', width: '37.5%' }}>{content.tableSundayHeader}</th>
                </tr>
            </thead>
            <tbody>
                {rows.map(([route, weekday, sunday], i) => (
                    <tr key={route} style={i % 2 === 1 ? { backgroundColor: '#f9f9f9' } : undefined}>
                        <td style={{ border: '1px solid #ddd', padding: '12px', verticalAlign: 'top' }}><strong>{route}</strong></td>
                        <td style={{ border: '1px solid #ddd', padding: '12px', verticalAlign: 'top' }}>{badges(weekday, '#e8f4f8')}</td>
                        <td style={{ border: '1px solid #ddd', padding: '12px', verticalAlign: 'top' }}>{badges(sunday, '#f0f8e8')}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

const BusHours = () => {
    const locale = useLocale();
    const m = useMessages();
    const raw = busHoursContent(locale);
    const content: BusHoursContent = {
        ...raw,
        seoTitle: withScheduleYear(raw.seoTitle),
        heading: withScheduleYear(raw.heading),
    };
    const dayLabels = { friSat: content.dayLabelFriSat, satSun: content.dayLabelSatSun };
    const checkedMonth = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric", timeZone: "UTC" })
        .format(new Date(Date.UTC(SCHEDULES_CHECKED.year, SCHEDULES_CHECKED.month - 1, 1)));

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [])
    return (

        <div className={`listingContainer`}>
            <Helmet>
                <meta charSet="utf-8" />
                <title>{content.seoTitle}</title>
                <meta name="description" content={content.seoDescription} />
                <link rel="canonical" href={canonicalUrl("blogBushours", locale)} />
                {hreflangLinks("blogBushours")}
            </Helmet>
            <FixedNavigation isBlog={true} />
            <Row className="subContainer" style={{ justifyContent: "center" }}>

                <Col className="info col" lg={{ order: "first", span: 8 }} md={{ order: "first", span: 10 }} sm={12} xs={12}>

                    <div className="blog-header" style={{ maxWidth: 1000, marginBottom: "2rem" }}>
                        <div className="heading title-container">
                            <h1 className="title blog-title">{content.heading}</h1>
                            <div className="border"></div>
                        </div>
                        <p style={{ marginTop: "0.75rem", fontSize: "0.95rem" }}>
                            <strong>{content.checkedLabel}</strong> <time dateTime={`${SCHEDULES_CHECKED.year}-${String(SCHEDULES_CHECKED.month).padStart(2, "0")}`}>{checkedMonth}</time>
                        </p>
                        <p>{content.introParagraph}</p>
                    </div>
                    <div className="description" style={{ maxWidth: 1000, }}>
                        {/* No WhatsApp button: readers would write to us about MEPE buses. */}
                        <BlogSummary locale={locale} blogSlug="bushours" title={content.heading} facts={pickLocale(summary, locale)} contact={false} />
                        <BlogToc locale={locale} headings={[content.schedulesHeading, content.routesHeading, content.ticketsHeading, content.tipsHeading, content.contactHeading]} />
                        <h2 id={headingId(content.schedulesHeading)}><strong>{content.schedulesHeading}</strong></h2>
                        <br />
                        <h3><strong>{content.sanJoseHeading}</strong></h3>
                        <Prose text={content.sanJoseIntro} />
                        <SimpleScheduleTable content={content} rows={[
                            ["San José → Puerto Viejo", departureLabels(SAN_JOSE_TO_PUERTO_VIEJO, dayLabels)],
                            ["Puerto Viejo → San José", departureLabels(PUERTO_VIEJO_TO_SAN_JOSE, dayLabels)],
                        ]} />
                        <p>
                            <Link to={pathForKey("blogPvToSanJoseBus", locale)}><strong>{internalLinkLabel("blogPvToSanJoseBus", locale)}</strong></Link>
                        </p>
                        <p>
                            <Link to={pathForKey("blogSanjoseOptions", locale)}><strong>{internalLinkLabel("blogSanjoseOptions", locale)}</strong></Link>
                        </p>
                        <br />
                        <BlogBookingPrompt locale={locale} topic="bus" />
                        <BlogFigure locale={locale} photo={photos.limon} />

                        <h3><strong>{content.limonHeading}</strong></h3>
                        <Prose text={content.limonIntro} />
                        <SplitScheduleTable content={content} rows={LIMON_PUERTO_VIEJO_SCHEDULE} />
                        <p>
                            <Link to={pathForKey("blogCahuitaLimon", locale)}><strong>{internalLinkLabel("blogCahuitaLimon", locale)}</strong></Link>
                        </p>
                        <br />

                        <StayRecommendation
                            title={content.stayRecommendationTitle}
                            properties={generalPuertoViejoRecommendations(locale)}
                        />
                        <br />

                        <h3><strong>{content.manzanilloHeading}</strong></h3>
                        <Prose text={content.manzanilloIntro} />
                        <SimpleScheduleTable content={content} rows={[
                            ["Puerto Viejo → Manzanillo", ["7:40 AM", "8:10 AM", "9:40 AM", "11:40 AM", "1:40 PM", "4:40 PM", "6:40 PM"]],
                            ["Manzanillo → Puerto Viejo", ["5:00 AM", "6:30 AM", "8:00 AM", "10:00 AM", "10:30 AM", "12:30 PM", "1:30 PM", "3:30 PM", "4:00 PM", "5:00 PM"]],
                        ]} />
                        <p>
                            <Link to={pathForKey("blogGandocaRefuge", locale)}><strong>{internalLinkLabel("blogGandocaRefuge", locale)}</strong></Link>
                        </p>
                        <BlogFigure locale={locale} photo={photos.sixaola} />
                        <h3><strong>{content.sixaolaHeading}</strong></h3>
                        <Prose text={content.sixaolaIntro} />
                        <SplitScheduleTable content={content} rows={[
                            ["Sixaola → Puerto Viejo",
                                ["5:30 AM", "6:30 AM", "7:30 AM", "8:30 AM", "9:30 AM", "10:30 AM", "11:30 AM", "12:30 PM", "1:30 PM", "2:30 PM", "3:30 PM", "4:30 PM", "5:30 PM", "7:00 PM"],
                                ["5:30 AM", "7:30 AM", "9:30 AM", "11:30 AM", "1:30 PM", "3:30 PM", "5:30 PM", "7:00 PM"]],
                            ["Puerto Viejo → Sixaola",
                                ["6:30 AM", "7:30 AM", "8:30 AM", "9:30 AM", "10:30 AM", "11:30 AM", "12:30 PM", "1:30 PM", "2:30 PM", "3:30 PM", "4:30 PM", "5:30 PM", "6:30 PM", "7:30 PM", "8:15 PM"],
                                ["6:30 AM", "8:30 AM", "10:30 AM", "12:30 PM", "2:30 PM", "4:30 PM", "6:30 PM", "8:15 PM"]],
                        ]} />
                        <p>
                            <Link to={pathForKey("blogBocas", locale)}><strong>{internalLinkLabel("blogBocas", locale)}</strong></Link>
                        </p>
                        <BlogFigure locale={locale} photo={photos.route32} />
                        <h2 id={headingId(content.routesHeading)}><strong>{content.routesHeading}</strong></h2>
                        <Prose text={content.routesIntro} />
                        <ul>
                            {content.destinations.map((d) => <li key={d}><strong>{d.split(" - ")[0]}</strong> - {d.split(" - ")[1]}</li>)}
                        </ul>
                        <p>
                            <Link to={pathForKey("blogCahuitapark", locale)}><strong>{internalLinkLabel("blogCahuitapark", locale)}</strong></Link>
                        </p>
                        <br />
                        <h2 id={headingId(content.ticketsHeading)}><strong>{content.ticketsHeading}</strong></h2>
                        <Prose text={content.ticketsParagraph} />
                        <br />
                        <h2 id={headingId(content.tipsHeading)}><strong>{content.tipsHeading}</strong></h2>
                        <ul>
                            {content.tipsListItems.map((item, i) => <li key={i}>{leadIn(item)}</li>)}
                        </ul>
                        <br />
                        <h2 id={headingId(content.contactHeading)}><strong>{content.contactHeading}</strong></h2>
                        <Prose text={content.contactIntro} />
                        <p><strong>WhatsApp: <a href="https://wa.me/50672852592" target="_blank" rel="noopener noreferrer">+(506) 7285-2592</a></strong></p>
                        <br />
                        <Prose text={content.closingParagraph} />
                    </div>

                    <div style={{ maxWidth: 1000 }}>
                        <WhyStayWithUs
                            locale={locale}
                            ctaLink={homePath(locale)}
                        />
                    </div>

                    <div className="blog-hero-image" style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        margin: "2rem 0",
                        borderRadius: "8px",
                        overflow: "hidden",
                        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                        maxWidth: 1000
                    }}>
                        <img
                            loading="lazy"
                            decoding="async"
                            src={HERO_IMAGE}
                            className="responsive-image"
                            style={{
                                maxWidth: "100%",
                                height: "auto",
                                display: "block"
                            }}
                            alt="Street in Sixaola, Limón, near the Panama border"
                            width="1000"
                            height="600"
                        />
                        <p style={{ fontSize: "0.85rem", margin: "4px 0 0" }}>{content.photoCredit}</p>
                    </div>

                    <div className="blog-smoobu-container" style={{ maxWidth: 1000, marginTop: "2rem", marginBottom: "2rem" }}>
                        <h2 className="smoobu-title">{m.blog.bookYourStay}</h2>
                        <div className="smoobu-wrapper">
                            <BookingSearchWidget locale={locale} variant="hero" source="blog" />
                        </div>
                    </div>

                    <OtherBlogs currentBlog="bushours" locale={locale} />
                </Col>
            </Row>
            <ContactUs />
        </div>
    )

}

export default BusHours;
