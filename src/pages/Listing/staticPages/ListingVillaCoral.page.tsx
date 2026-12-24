import React, { useEffect, useRef, useState } from "react";
import { Col, Row, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import '../Listing.style.scss'
import OtherListings from "../components/OtherListings/OtherListings.component";
import BookingSearchWidget, { BookingSearchWidgetHandle } from "../../../components/BookingSearchWidget/BookingSearchWidget.component";
import ImagesContainer from "../components/ImagesContainer/ImagesContainer.component";
import ImagesModal from "../components/ImagesModal/ImagesModal.component";
import Footer from "../../../components/Footer/Footer.component";
import { VillaSnippet } from "../../../utils/constants";
import { HouseDataType } from "../../../utils/types";
import Amenities from "../components/Amenities/Amenities.component";
import { AmenityType } from "../../../utils/types";
import { Helmet } from "react-helmet";
import FixedNavigation from "../../../components/FixedNavigation/FixedNavigation.component";
import ListingMarketingSection from "../../../components/ListingMarketingSection/ListingMarketingSection.component";
import SocialStatement from "../../../components/SocialStatement/SocialStatement.component";
import FeatureHighlights from "../../../components/FeatureHighlights/FeatureHighlights.component";
import PriceConfirmationSection from "../../../components/PriceConfirmationSection/PriceConfirmationSection.component";
import { DatedStayOffer, DatedStayStickyBar, useDatedStay } from "../../../components/DatedStayOffer/DatedStayOffer.component";
import GuestReviews from "../../../components/GuestReviews/GuestReviews.component";
import { useLocale, useMessages } from "../../../i18n";
import { localeSuffix } from "../../../i18n/paths";
import { canonicalUrl, hreflangLinks } from "../../../i18n/seo";
import { pathForKey } from "../../../routes.config";
import { internalLinkLabel } from "../../../i18n/content/internalLinks";
import { listingContent } from "../../../i18n/content/listings";
import { vacationRentalJsonLd } from "../../../i18n/structuredData";
import { houseDataByLangCode } from "../../../utils/constants";
import { isPrerender } from "../../../utils/isPrerender";
import { useIsBookable } from "../../../services/PropertyCatalog.service";
import PropertyNotBookableNotice from "../../../components/PropertyNotBookableNotice/PropertyNotBookableNotice.component";


const ListingVillaCoral = () => {
    const locale = useLocale();
    const m = useMessages();
    const content = listingContent('VillaCoral', locale);
    const listing = `Villa Coral${localeSuffix(locale)}`
    // Seeded null, not read from useMediaQuery/matchMedia synchronously —
    // react-snap's puppeteer viewport at prerender time and a real visitor's
    // viewport at hydration time are different numbers, and isScreenSmall
    // drives whether the sticky mobile CTA div renders at all (a structural
    // difference, not just style). null means "not yet measured" (no CTA
    // div) until the effect below sets the real match post-mount — and that
    // effect is now itself isPrerender()-guarded, because react-snap's
    // actual crawl viewport is 480x850 ("mobile first", its own default),
    // not desktop-width as previously assumed here: without the guard this
    // media query matches true during the crawl and bakes the mobile CTA
    // div into the snapshot, mismatching a real client's null-seeded first
    // render. React error #418, found 2026-08-11 once removing route-level
    // Suspense (docs/i18n-rollout-plan.md, Phase 11 P2) let hydration
    // reconcile far enough to reach this element for the first time.
    const [isScreenSmall, setIsScreenSmall] = useState<boolean | null>(null);
    // Lets the sticky mobile CTA below ask the widget whether dates are
    // already picked, so it can search directly instead of just scrolling.
    const widgetRef = useRef<BookingSearchWidgetHandle>(null);
    // False once the booking engine reports this home deleted in Smoobu: the
    // page stays (it may come back) but offers no dates, price or Book button.
    const bookable = useIsBookable('VillaCoral');
    // Set when the page was opened from search results with a stay already
    // chosen: the page then offers that stay instead of the date picker.
    const datedStay = useDatedStay('VillaCoral');
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    // `listing` ('Villa Coral', with a space) is the display/snippet-lookup
    // value used below for ImagesContainer/OtherListings/ImagesModal — it is
    // NOT the houseLangCode, which has no space (matches the /VillaCoral
    // route, same as the propertyKey="VillaCoral" literals elsewhere here).
    // The villas are the one place where the property's houseLangCode
    // ("VillaCoral") is not the string used for images and OtherListings
    // ("Villa Coral"). The pre-merge pages hid this by passing a literal to
    // .find() while using `listing` everywhere else.
    const houseData: HouseDataType | undefined = houseDataByLangCode(`VillaCoral${localeSuffix(locale)}`);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [])

    useEffect(() => {
        if (isPrerender()) return;
        const mq = window.matchMedia('(max-width: 992px)');
        setIsScreenSmall(mq.matches); // real match, read only after mount
        const handleChange = () => setIsScreenSmall(mq.matches);
        mq.addEventListener('change', handleChange);
        return () => mq.removeEventListener('change', handleChange);
    }, [])
    //const description = houseData?.description.split('<br/>');
    //const neighborhood = houseData?.neighborhood.split('<br/>');
    return (
        <div className={`listingContainer${show ? ' modal-open' : ''}`}>
            <Helmet>
                <meta charSet="utf-8" />
                <title>{content.seoTitle}</title>
                <meta name="description" content={content.seoDescription} />
                <link rel="canonical" href={canonicalUrl('villacoral', locale)} />
                {hreflangLinks('villacoral')}
                <script type="application/ld+json">{JSON.stringify(vacationRentalJsonLd('VillaCoral', locale))}</script>
            </Helmet>
            <FixedNavigation isBlog={false} />
            {isScreenSmall && bookable && datedStay && <DatedStayStickyBar offer={datedStay} locale={locale} apartmentSlug="VillaCoral" />}
            {isScreenSmall && bookable && !datedStay && (
                <div className="button-hold fixed-bottom sticky-cta-mobile" style={{ paddingBottom: "env(safe-area-inset-bottom);" }}><Button className='btn-darker sticky-cta-button' href="#smoobuComp" onClick={(e) => { if (widgetRef.current?.hasSelectedDates()) { e.preventDefault(); widgetRef.current.submit(); } }}>{m.property.stickyCta}</Button></div>)}

            <Row className="subContainer">
                <Col className="info col" lg={{ order: 'first', span: 10 }} md={{ order: 'first', span: 12 }} sm={12} xs={12}>
                    <div className="heading">
                        <h1 className="title">{content.heading}</h1>
                        <p className="location">
                            <a href="https://maps.app.goo.gl/cJa27cXoXunmuNkf7" target="_blank" rel="noopener noreferrer">
                                Playa Chiquita, Puerto Viejo de Talamanca, Limón, Costa Rica
                            </a>
                        </p>
                        {/* Add marketing section after title */}
                        <ListingMarketingSection propertyKey="VillaCoral" locale={locale} />
                    </div>
                    <ImagesContainer showModal={handleShow} houseName={listing!} />
                    {/* Add social statement after images */}
                    <SocialStatement propertyKey="VillaCoral" locale={locale} />
                    <div className="amenaties">
                        <Amenities amenities={houseData?.amenities as AmenityType[]} propertyKey="VillaCoral" locale={locale} />
                    </div>

                    {/* Add feature highlights before description */}
                    <FeatureHighlights propertyKey="VillaCoral" propertyName={content.featureName} locale={locale} />

                    <div className="description">
                        <div className="check-times" style={{ marginBottom: '20px', padding: '15px', borderRadius: '8px' }}>
                            <p><strong>{m.property.checkInLabel}</strong> {content.checkIn}</p>
                            <p><strong>{m.property.checkOutLabel}</strong> {content.checkOut}</p>
                        </div>
                        {content.paragraphs.map((paragraph, i) => {
                            // Index keys: a fixed, ordered block of prose that is
                            // never reordered, filtered or appended to.
                            const text = typeof paragraph === 'string' ? paragraph : paragraph.text;
                            const withBreak = typeof paragraph === 'string';
                            return <p key={i}>{text}{withBreak && <br />}</p>;
                        })}
                        <p>
                            <Link to={pathForKey('blogBeaches', locale)}><strong>{internalLinkLabel('blogBeaches', locale)}</strong></Link>
                        </p>
                        <p>
                            <Link to={pathForKey('blogBushours', locale)}><strong>{internalLinkLabel('blogBushours', locale)}</strong></Link>
                        </p>
                    </div>

                    <GuestReviews propertyKey="VILLA CORAL" locale={locale} />

                </Col>
                <Col id="smoobuComp" className="book col" lg={2} md={{ span: 12 }} sm={{ span: 12 }} xs={{ span: 12 }}>
                    {bookable ? (
                        <>
                            {datedStay ? (
                                <DatedStayOffer offer={datedStay} locale={locale} apartmentSlug="VillaCoral" />
                            ) : (
                                <>
                                    <PriceConfirmationSection propertyKey="VillaCoral" locale={locale} />
                                    <BookingSearchWidget ref={widgetRef} locale={locale} defaultGuests={houseData!.guestNumber} variant="sidebar" apartmentSlug="VillaCoral" />
                                </>
                            )}
                        </>
                    ) : (
                        <PropertyNotBookableNotice propertyKey="VillaCoral" locale={locale} />
                    )}
                </Col>
            </Row>

            <div className="other-listings-bottom">
                <OtherListings listings={VillaSnippet} currentListing={listing || ''} />
            </div>
            {show && <ImagesModal closeModal={handleClose} houseName={listing!} locale={locale} />}
            <Footer locale={locale} />

        </div>
    )

}

export default ListingVillaCoral;
