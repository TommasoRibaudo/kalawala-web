/**
 * English UI strings. This file is the source of truth for the message shape:
 * `Messages` is derived from it, so every other locale is checked against it by
 * the compiler rather than by a CI script.
 *
 * Only *UI chrome* belongs here — labels, headings, button text. Two things
 * deliberately do not:
 *
 *  - Content that is already keyed by locale in the data itself (review bodies,
 *    per-property marketing copy, blog titles). Read those with `pickLocalized`.
 *  - Rich JSX with embedded markup. Keeping React out of the catalogs means a
 *    translator edits strings, not elements.
 *
 * Values that interpolate or pluralise are functions. That keeps them type-safe
 * and lets each language handle its own plural rules, which a format string
 * cannot.
 */

export const en = {
  common: {
    checkAvailability: 'Check availability',
    readyToBook: 'Ready to book?',
    instantConfirmation: 'Instant confirmation',
  },

  nav: {
    home: 'Home',
    blog: 'Blog',
    myBooking: 'My Booking',
    bookNow: 'Book now',
  },

  footer: {
    ourHomes: 'Our Homes',
    travelGuides: 'Travel Guides',
    contact: 'Contact',
    chatOnWhatsApp: 'Chat on WhatsApp',
    copyrightNotice: 'All rights reserved. Text and photos may not be copied or reused without written permission.',
    privacyPolicy: 'Privacy Policy',
    siteBy: 'Site by CoastalCode',
  },

  callToAction: {
    exploreAvailability:
      'Explore Availability and Prices Across All Our Properties in Puerto Viejo and Playa Chiquita.',
    nonRefundableLead: 'Select the',
    nonRefundableBold: 'non-refundable rate',
    nonRefundableTail: 'in the booking tool to enjoy a 10% discount.',
    availabilityDisclaimer:
      '*Showing availability for all available properties in the puerto viejo area, including properties advertised on other pages, make sure you check the name of the house and its photo before booking!',
    bankTransferLead: 'Prefer to pay via bank transfer or SINPE? Book securely with us and send your deposit confirmation to',
    bankTransferMid: 'or via WhatsApp at',
    bankTransferTail: 'within 6 hours of making your reservation.',
  },

  hero: {
    // `namTitle` lived here until PR #43 retired the Namaitami page. Removed
    // rather than left dormant: Phase 8 translates every key in this file into
    // six more languages, and a dead one is six wasted translations.
    tagline: 'Fully equipped vacation homes in the heart of Puerto Viejo and Playa Chiquita.',
    trust: '✓ Instant confirmation · ✓ Secure booking · ✓ No platform fees',
    rating: '⭐⭐⭐⭐⭐ 4.9/5 from thousands of stays since 2015',
  },

  sections: {
    // "Our Homes" / "Our Villas" — split so the second word carries the accent.
    ourLead: 'Our',
    homesHighlight: 'Homes',
    homeHighlight: 'Home',
    villasHighlight: 'Villas',
    exploreOtherStays: 'Explore Other Unique Stays in Puerto Viejo & Playa Chiquita.',
    // The two column headings under "Explore Other Unique Stays". The Spanish
    // second heading is not a translation of the English — EN says "Private
    // Retreat", ES says "Casitas Privadas A Solo Unos Pasos" ("private cottages
    // just steps away"). Each locale keeps its own copy; that is what a catalog
    // is for, and picking one to be "correct" would be a marketing decision.
    villasWithPool: 'Private Pool Luxury Villas in Playa Chiquita, Puerto Viejo.',
    privateRetreat: 'Private Retreat in Playa Chiquita, Puerto Viejo',
    otherBlogsHeading: 'Check out our other blogs!',
    otherListingsHeading: 'Check out our other options!',
    readBlog: (title: string) => `Read blog: ${title}`,
    weOfferEquipped: 'We offer fully equipped homes:',
    // Portfolio.component.tsx's "Our Photos" gallery heading — was literal
    // JSX with no locale branching at all, not even for Spanish.
    ourPhotosHeading: 'Photos',
  },

  contact: {
    // Split so the second word can carry the colour accent.
    headingMain: 'Get In',
    headingHighlight: 'Touch',
    askUsAnything: 'Ask us anything',
    replyTime: 'We usually reply within an hour on WhatsApp.',
    phoneLabel: 'Phone, Whatsapp:',
    chatOnWhatsApp: 'chat on WhatsApp',
    emailLabel: 'Email:',
  },

  reviews: {
    // HomeReviews splits its heading so the second half can be colour-accented.
    headingMain: 'What our guests are',
    headingHighlight: 'saying',
    // GuestReviews renders the same sentence unsplit.
    heading: 'What our guests are saying',
    closeReview: 'Close review',
    closeReviews: 'Close reviews',
  },

  price: {
    tooltip: 'Lowest available rate over the next 30 days. Rates vary by season and by the dates you choose.',
    fromPerNight: (price: string) => `From ${price} per night`,
    discountLead: 'Choose the',
    discountBold: 'non-refundable rate',
    discountTail: 'for an extra 10% discount',
  },

  tips: {
    instantConfirmation: (propertyName: string) =>
      `✔ Instant confirmation guaranteed for ${propertyName}. Book now and secure your stay!`,
    nonRefundableDiscount:
      'Select the non-refundable rate in the booking tool to enjoy a 10% discount.',
    mobileScroll:
      'After selecting dates and pressing search, scroll down to see the price and book.',
  },

  blog: {
    bookYourStay: 'Book Your Stay',
    bookingPrompt: {
      weatherTitle: 'Already know your dates?',
      weatherMonthTitle: 'Coming in {month}?',
      busTitle: 'Taking the bus to Puerto Viejo?',
      bestTimeTitle: 'Picked your season?',
      tripTitle: 'Planning a trip to Puerto Viejo?',
      subtitle: 'Pick your dates to see which of our homes are free and what they cost. Booking direct gets you our best price.',
      busSubtitle: 'Sort out where you\'ll stay too: pick your dates to see which of our homes are free.',
    },
    /** Used by the floating WhatsApp icon on pages that offer the transfer. */
    transferCta: {
      places: {
        puerto_viejo: 'Puerto Viejo',
        san_jose: 'San José',
        limon_airport: 'Limón Airport',
      },
      floatLabel: 'Book a private transfer on WhatsApp',
      prefillGeneric: 'Hi! I\'d like to book a private transfer to Puerto Viejo.',
    },
    /** The compact offers block (PartnerOffers): each row opens the reservations WhatsApp, where the bot sells it. */
    partnerOffers: {
      heading: "We can arrange it for you on WhatsApp",
      ask: "Ask",
      quote: "Get a quote",
      rental: { title: "Quads, scooters and buggies", subtitle: "From $30 a day, delivered to your house", prefill: "Hi! I'd like to rent a scooter or a quad." },
      tour: { title: "Guided quad and buggy tours", subtitle: "Waterfalls, cacao, the coast. From $85 per person", prefill: "Hi! I'd like to book a quad or buggy tour." },
      transfer: { title: "Private transfer", subtitle: "San José, Limón airport or anywhere else, door to door", prefill: "Hi! I'd like a quote for a private transfer.", prefillRoute: "Hi! I'd like a quote for a private transfer: {from} → {to}." },
    },
    weatherVariabilityNote: 'Puerto Viejo weather changes quickly, sometimes several times in one day. Use this as a guide to a typical year, not a guarantee.',
    indexTitle: 'Puerto Viejo Travel Guides | Reservas Kalawala',
    indexDescription:
      "Ten local guides to Puerto Viejo de Talamanca: getting there, getting around, and what to do once you're here.",
    indexHeading: 'Puerto Viejo Travel Guides',
  },

  home: {
    pageTitle: 'Reservas Kalawala | Puerto Viejo House Rental',
    pageDescription:
      "Discover our homes, cheaper than any other platform! Welcome to Kalawala, we offer fully equipped vacation homes nestled in the heart of Puerto Viejo de Talamanca, Costa Rica. Our houses offer space for up to 6 people, A/C, fully equipped private bathroom and kitchen and free Wi-Fi internet connection.",
    helpMeChooseTitle: 'Find your',
    helpMeChooseTitleHighlight: 'Ideal Stay',
    optionCouples: 'Ideal for couples',
    optionFamilies: 'Perfect for families',
    // Kept in English on the Spanish homepage too — "pet-friendly" is the
    // pre-merge Spanish copy's own choice, a commonly borrowed term in Costa
    // Rican rental listings, not an untranslated leftover.
    optionPetFriendly: 'Pet-friendly',
    optionBestValue: 'Best value',
  },

  property: {
    capacityAriaLabel: 'Property capacity',
    viewListing: (name: string) => `View listing: ${name}`,
    checkInLabel: 'Check-in:',
    checkOutLabel: 'Check-out:',
    // The mobile sticky CTA on a property page. Deliberately not
    // `common.checkAvailability` — that reads "Check availability" in sentence
    // case, and this button has always been title case in English and full caps
    // in Spanish. Sharing the key would have quietly restyled both.
    stickyCta: 'Check Availability',
    // The offer on a listing page opened from search results with the stay
    // already chosen (see components/DatedStayOffer). Replaces the date picker
    // and the sticky CTA there.
    stayOfferTitle: 'Your stay',
    stayOfferNights: (n: number) => n === 1 ? '1 night' : `${n} nights`,
    stayOfferGuests: (n: number) => n === 1 ? '1 guest' : `${n} guests`,
    stayOfferTotal: 'Total for your stay',
    stayOfferNonRefundable: 'Non-refundable rate',
    stayOfferPriceAtCheckout: 'You see the exact total before you pay.',
    stayOfferBook: 'Book',
    stayOfferChangeDates: 'Change dates',
    stayOfferOtherHomes: 'See other homes for these dates',
    whyGuestsChoose: (propertyName: string) => `Why guests choose ${propertyName}`,
    bedrooms: (count: number) => `${count} ${count === 1 ? 'bedroom' : 'bedrooms'}`,
    bathrooms: (count: number) => `${count} ${count === 1 ? 'bathroom' : 'bathrooms'}`,
    upToGuests: (count: number) => `Up to ${count} ${count === 1 ? 'guest' : 'guests'}`,
    // Shared by HomeCard, HelpMeChoose, and both OtherHomesCard variants — was
    // four separate hardcoded `locale === 'es' ? 'Ver casa →' : 'View home →'`
    // ternaries that silently fell back to English for every other locale.
    viewHomeCta: 'View home →',
    // Shown on a listing page whose home the booking engine reports as
    // not bookable (deleted in Smoobu). The page itself stays up for SEO.
    notBookableTitle: 'Not available for booking right now',
    notBookableBody: (name: string) => `${name} is not taking bookings at the moment. These homes are:`,
    notBookableSearchAll: 'Check availability across all our homes',
  },

  // Site-owned chat button shown before the visitor has consented to the
  // coastal-bot widget (src/components/ChatLauncher).
  chatLauncher: {
    open: 'Chat with us',
    consent: 'To chat with our assistant, please accept analytics cookies. Your messages are handled by our chat provider, coastal-bot.',
    accept: 'Accept and chat',
    decline: 'Not now',
  },

  cookieBanner: {
    title: '🍪 Cookies',
    description: 'We use cookies to improve your experience and analyze traffic.',
    acceptAll: 'Accept',
    rejectAll: 'Reject',
    customize: 'Options',
    essential: 'Essential',
    analytics: 'Analytics',
    marketing: 'Marketing',
    required: '(Req.)',
    essentialDesc: 'Required for the site to function.',
    analyticsDesc: 'Help us understand site usage.',
    marketingDesc: 'To show relevant ads.',
    savePreferences: 'Save',
    cancel: 'Cancel',
  },

  notFound: {
    title: 'Page not found | Reservas Kalawala',
    heading: 'We could not find that page',
    body: 'The link may be broken, or the page may have moved.',
    cta: 'Back to home',
  },

  whyStayWithUs: {
    title: 'Why book with us?',
    benefits: [
      'Strategic locations',
      'Fully equipped houses',
      'Direct booking and local support',
      'No platform commissions',
    ],
    ctaText: 'View all our properties',
  },

  imagesModal: {
    close: 'Close',
    photos: 'photos',
    previous: 'Previous',
    next: 'Next',
    empty: 'No images available',
  },

  // Looked up by the exact English `stayType` string stored on each review
  // (see reviewsData.ts / HomeReviews's own review objects) — not renamed
  // keys, so a new stayType value falls back to the raw English string
  // instead of silently mapping to the wrong label.
  reviewTags: {
    'Stayed a few nights': 'Stayed a few nights',
    'Stayed one night': 'Stayed one night',
    'Stayed with kids': 'Stayed with kids',
    'Stayed with a pet': 'Stayed with a pet',
    'Stayed about a week': 'Stayed about a week',
  },
};

/**
 * The shape every locale must satisfy. `es.ts` is typed as this, so a missing or
 * misspelled key is a compile error — no runtime key-parity check needed for a
 * fully translated locale.
 *
 * Note the absence of `as const` on `en` above: it would make every value a
 * string *literal* type, and Spanish would then fail to satisfy `Messages`
 * because "Ver disponibilidad" is not the literal "Check availability". The
 * widened types are what make this a shape contract rather than a value one.
 */
export type Messages = typeof en;
