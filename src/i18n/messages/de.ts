import type { Messages } from './en';

/**
 * German UI strings.
 *
 * Formal register ("Sie"), matching the tone a German-speaking guest expects
 * from a hospitality booking site. `bedrooms`/`bathrooms` deliberately do not
 * mirror English's singular/plural ternary — "Schlafzimmer" and "Badezimmer"
 * are invariant compound nouns in German (same form for one or many), so
 * branching on `count` there would be wrong, not just redundant.
 */
export const de: Messages = {
  common: {
    checkAvailability: 'Verfügbarkeit prüfen',
    readyToBook: 'Bereit zu buchen?',
    instantConfirmation: 'Sofortige Bestätigung',
  },

  nav: {
    home: 'Startseite',
    blog: 'Blog',
    myBooking: 'Meine Buchung',
    bookNow: 'Jetzt buchen',
  },

  footer: {
    ourHomes: 'Unsere Häuser',
    travelGuides: 'Reiseführer',
    contact: 'Kontakt',
    chatOnWhatsApp: 'Auf WhatsApp chatten',
    copyrightNotice: 'Alle Rechte vorbehalten. Texte und Fotos dürfen ohne schriftliche Genehmigung nicht kopiert oder weiterverwendet werden.',
    privacyPolicy: 'Datenschutzerklärung',
    siteBy: 'Website von CoastalCode',
  },

  callToAction: {
    exploreAvailability:
      'Entdecken Sie Verfügbarkeit und Preise für alle unsere Unterkünfte in Puerto Viejo und Playa Chiquita.',
    nonRefundableLead: 'Wählen Sie den',
    nonRefundableBold: 'nicht erstattungsfähigen Tarif',
    nonRefundableTail: 'im Buchungstool, um 10 % Rabatt zu erhalten.',
    availabilityDisclaimer:
      '*Zeigt die Verfügbarkeit aller verfügbaren Unterkünfte im Gebiet von Puerto Viejo an, einschließlich Unterkünften, die auf anderen Seiten beworben werden. Bitte überprüfen Sie vor der Buchung unbedingt den Namen des Hauses und das dazugehörige Foto!',
    bankTransferLead: 'Möchten Sie lieber per Banküberweisung oder SINPE bezahlen? Buchen Sie sicher bei uns und senden Sie Ihre Anzahlungsbestätigung an',
    bankTransferMid: 'oder per WhatsApp an',
    bankTransferTail: 'innerhalb von 6 Stunden nach Ihrer Reservierung.',
  },

  hero: {
    tagline: 'Voll ausgestattete Ferienhäuser im Herzen von Puerto Viejo und Playa Chiquita.',
    trust: '✓ Sofortige Bestätigung · ✓ Sichere Buchung · ✓ Keine Plattformgebühren',
    rating: '⭐⭐⭐⭐⭐ 4,9/5 aus Tausenden von Aufenthalten seit 2015',
  },

  sections: {
    ourLead: 'Unsere',
    homesHighlight: 'Häuser',
    homeHighlight: 'Haus',
    villasHighlight: 'Villen',
    exploreOtherStays: 'Entdecken Sie weitere einzigartige Unterkünfte in Puerto Viejo & Playa Chiquita.',
    villasWithPool: 'Luxusvillen mit privatem Pool in Playa Chiquita, Puerto Viejo.',
    privateRetreat: 'Privater Rückzugsort in Playa Chiquita, Puerto Viejo',
    otherBlogsHeading: 'Entdecken Sie unsere weiteren Blogbeiträge!',
    otherListingsHeading: 'Entdecken Sie unsere weiteren Unterkünfte!',
    readBlog: (title: string) => `Blogbeitrag lesen: ${title}`,
    weOfferEquipped: 'Wir bieten voll ausgestattete Häuser:',
    ourPhotosHeading: 'Fotos',
  },

  contact: {
    headingMain: 'Nehmen Sie',
    headingHighlight: 'Kontakt auf',
    askUsAnything: 'Fragen Sie uns alles',
    replyTime: 'Wir antworten in der Regel innerhalb einer Stunde auf WhatsApp.',
    phoneLabel: 'Telefon, WhatsApp:',
    chatOnWhatsApp: 'auf WhatsApp chatten',
    emailLabel: 'E-Mail:',
  },

  reviews: {
    headingMain: 'Was unsere Gäste',
    headingHighlight: 'sagen',
    heading: 'Was unsere Gäste sagen',
    closeReview: 'Bewertung schließen',
    closeReviews: 'Bewertungen schließen',
  },

  price: {
    tooltip: 'Niedrigster verfügbarer Preis in den nächsten 30 Tagen. Die Preise variieren je nach Saison und den gewählten Daten.',
    fromPerNight: (price: string) => `Ab ${price} pro Nacht`,
    discountLead: 'Wählen Sie die',
    discountBold: 'nicht erstattungsfähige Rate',
    discountTail: 'für 10% zusätzlichen Rabatt',
  },

  tips: {
    instantConfirmation: (propertyName: string) =>
      `✔ Sofortige Bestätigung garantiert für ${propertyName}. Jetzt buchen und Ihren Aufenthalt sichern!`,
    nonRefundableDiscount:
      'Wählen Sie im Buchungstool den nicht erstattungsfähigen Tarif, um 10 % Rabatt zu erhalten.',
    mobileScroll:
      'Scrollen Sie nach Auswahl der Daten und Klick auf Suchen nach unten, um den Preis zu sehen und zu buchen.',
  },

  blog: {
    weatherVariabilityNote: 'Das Wetter in Puerto Viejo ändert sich schnell, manchmal mehrmals am Tag. Sieh das als Orientierung für ein typisches Jahr, nicht als Garantie.',
    bookYourStay: 'Buchen Sie Ihren Aufenthalt',
    bookingPrompt: {
      weatherTitle: 'Stehen Ihre Reisedaten schon fest?',
      weatherMonthTitle: 'Kommen Sie im {month}?',
      busTitle: 'Mit dem Bus nach Puerto Viejo?',
      bestTimeTitle: 'Reisezeit gefunden?',
      tripTitle: 'Planen Sie eine Reise nach Puerto Viejo?',
      subtitle: 'Wählen Sie Ihre Daten und sehen Sie, welche unserer Häuser frei sind und was sie kosten. Direkt gebucht erhalten Sie unseren besten Preis.',
      busSubtitle: 'Klären Sie gleich auch die Unterkunft: Wählen Sie Ihre Daten und sehen Sie, welche unserer Häuser frei sind.',
    },
    /** Used by the floating WhatsApp icon on pages that offer the transfer. */
    transferCta: {
      places: {
        puerto_viejo: 'Puerto Viejo',
        san_jose: 'San José',
        limon_airport: 'Flughafen Limón',
      },
      floatLabel: 'Privattransfer per WhatsApp buchen',
      prefillGeneric: 'Hallo! Ich möchte einen Privattransfer nach Puerto Viejo buchen.',
    },
    /** The compact offers block (PartnerOffers): each row opens the reservations WhatsApp, where the bot sells it. */
    partnerOffers: {
      heading: "Wir organisieren es für Sie per WhatsApp",
      ask: "Anfragen",
      quote: "Preis anfragen",
      rental: { title: "Quads, Roller und Buggys", subtitle: "Ab 30 $ pro Tag, Lieferung zu Ihrem Haus", prefill: "Hallo! Ich möchte einen Roller oder ein Quad mieten." },
      tour: { title: "Geführte Quad- und Buggytouren", subtitle: "Wasserfälle, Kakao, die Küste. Ab 85 $ pro Person", prefill: "Hallo! Ich möchte eine Quad- oder Buggytour buchen." },
      transfer: { title: "Privattransfer", subtitle: "San José, Flughafen Limón oder anderswohin, von Tür zu Tür", prefill: "Hallo! Ich hätte gern ein Angebot für einen Privattransfer.", prefillRoute: "Hallo! Ich hätte gern ein Angebot für einen Privattransfer: {from} → {to}." },
    },
    indexTitle: 'Reiseführer für Puerto Viejo | Reservas Kalawala',
    indexDescription:
      'Zehn lokale Reiseführer für Puerto Viejo de Talamanca: Anreise, Fortbewegung vor Ort und was man hier unternehmen kann.',
    indexHeading: 'Reiseführer für Puerto Viejo',
  },

  home: {
    pageTitle: 'Reservas Kalawala | Ferienhausvermietung in Puerto Viejo',
    pageDescription:
      'Entdecken Sie unsere Häuser, günstiger als auf jeder anderen Plattform! Willkommen bei Kalawala – wir bieten voll ausgestattete Ferienhäuser im Herzen von Puerto Viejo de Talamanca, Costa Rica. Unsere Häuser bieten Platz für bis zu 6 Personen, Klimaanlage, ein voll ausgestattetes eigenes Bad und eine eigene Küche sowie kostenloses WLAN.',
    helpMeChooseTitle: 'Finden Sie Ihren',
    helpMeChooseTitleHighlight: 'idealen Aufenthalt',
    optionCouples: 'Ideal für Paare',
    optionFamilies: 'Perfekt für Familien',
    optionPetFriendly: 'Haustierfreundlich',
    optionBestValue: 'Bestes Preis-Leistungs-Verhältnis',
  },

  property: {
    capacityAriaLabel: 'Kapazität der Unterkunft',
    viewListing: (name: string) => `Anzeige ansehen: ${name}`,
    checkInLabel: 'Check-in:',
    checkOutLabel: 'Check-out:',
    stickyCta: 'Verfügbarkeit prüfen',
    stayOfferTitle: 'Dein Aufenthalt',
    stayOfferNights: (n: number) => n === 1 ? '1 Nacht' : `${n} Nächte`,
    stayOfferGuests: (n: number) => n === 1 ? '1 Gast' : `${n} Gäste`,
    stayOfferTotal: 'Gesamt für deinen Aufenthalt',
    stayOfferNonRefundable: 'Nicht erstattbarer Tarif',
    stayOfferPriceAtCheckout: 'Den genauen Gesamtpreis siehst du vor der Zahlung.',
    stayOfferBook: 'Buchen',
    stayOfferChangeDates: 'Daten ändern',
    stayOfferOtherHomes: 'Andere Häuser für diese Daten ansehen',
    whyGuestsChoose: (propertyName: string) => `Warum Gäste sich für ${propertyName} entscheiden`,
    bedrooms: (count: number) => `${count} Schlafzimmer`,
    bathrooms: (count: number) => `${count} Badezimmer`,
    upToGuests: (count: number) => `Bis zu ${count} ${count === 1 ? 'Gast' : 'Gästen'}`,
    viewHomeCta: 'Haus ansehen →',
    notBookableTitle: 'Derzeit nicht buchbar',
    notBookableBody: (name: string) => `${name} nimmt im Moment keine Buchungen an. Diese Häuser schon:`,
    notBookableSearchAll: 'Verfügbarkeit in allen unseren Häusern prüfen',
  },
  // Site-owned chat button shown before the visitor has consented to the
  // coastal-bot widget (src/components/ChatLauncher).
  chatLauncher: {
    open: 'Chatten Sie mit uns',
    consent: 'Um mit unserem Assistenten zu chatten, akzeptieren Sie bitte Analyse-Cookies. Ihre Nachrichten werden von unserem Chat-Anbieter coastal-bot verarbeitet.',
    accept: 'Akzeptieren und chatten',
    decline: 'Jetzt nicht',
  },

  cookieBanner: {
    title: '🍪 Cookies',
    description: 'Wir verwenden Cookies, um Ihr Erlebnis zu verbessern und den Traffic zu analysieren.',
    acceptAll: 'Akzeptieren',
    rejectAll: 'Ablehnen',
    customize: 'Optionen',
    essential: 'Notwendig',
    analytics: 'Analyse',
    marketing: 'Marketing',
    required: '(Erf.)',
    essentialDesc: 'Notwendig, damit die Website funktioniert.',
    analyticsDesc: 'Hilft uns, die Nutzung der Website zu verstehen.',
    marketingDesc: 'Um relevante Werbung zu zeigen.',
    savePreferences: 'Speichern',
    cancel: 'Abbrechen',
  },

  notFound: {
    title: 'Seite nicht gefunden | Reservas Kalawala',
    heading: 'Wir konnten diese Seite nicht finden',
    body: 'Der Link ist möglicherweise fehlerhaft, oder die Seite wurde verschoben.',
    cta: 'Zurück zur Startseite',
  },

  whyStayWithUs: {
    title: 'Warum bei uns buchen?',
    benefits: [
      'Strategische Lagen',
      'Voll ausgestattete Häuser',
      'Direkte Buchung und lokaler Support',
      'Keine Plattformgebühren',
    ],
    ctaText: 'Alle unsere Unterkünfte ansehen',
  },

  imagesModal: {
    close: 'Schließen',
    photos: 'Fotos',
    previous: 'Zurück',
    next: 'Weiter',
    empty: 'Keine Bilder verfügbar',
  },

  reviewTags: {
    'Stayed a few nights': 'Aufenthalt von ein paar Nächten',
    'Stayed one night': 'Aufenthalt von einer Nacht',
    'Stayed with kids': 'Aufenthalt mit Kindern',
    'Stayed with a pet': 'Aufenthalt mit Haustier',
    'Stayed about a week': 'Aufenthalt von etwa einer Woche',
  },

};
