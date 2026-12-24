import type { Messages } from './en';

/**
 * Dutch UI strings.
 *
 * Standard Netherlands Dutch (not Belgian/Flemish), informal register
 * ("je"/"jij", not "u") — matching how Dutch hospitality and travel sites
 * (Booking.com NL, Airbnb NL) address guests, and the warm, casual tone of
 * the English original. `bedrooms`/`bathrooms`/`upToGuests` pluralise
 * normally on `count === 1` — unlike German's invariant "Schlafzimmer" /
 * "Badezimmer", Dutch "slaapkamer(s)" / "badkamer(s)" / "gast(en)" behave
 * just like their English counterparts.
 */
export const nl: Messages = {
  common: {
    checkAvailability: 'Beschikbaarheid controleren',
    readyToBook: 'Klaar om te boeken?',
    instantConfirmation: 'Directe bevestiging',
  },

  nav: {
    home: 'Home',
    blog: 'Blog',
    myBooking: 'Mijn boeking',
    bookNow: 'Nu boeken',
  },

  footer: {
    ourHomes: 'Onze huizen',
    travelGuides: 'Reisgidsen',
    contact: 'Contact',
    chatOnWhatsApp: 'Chat via WhatsApp',
    copyrightNotice: 'Alle rechten voorbehouden. Tekst en foto\'s mogen niet zonder schriftelijke toestemming worden gekopieerd of hergebruikt.',
    privacyPolicy: 'Privacybeleid',
    siteBy: 'Site door CoastalCode',
  },

  callToAction: {
    exploreAvailability:
      'Ontdek de beschikbaarheid en prijzen van al onze woningen in Puerto Viejo en Playa Chiquita.',
    nonRefundableLead: 'Selecteer het',
    nonRefundableBold: 'niet-restitueerbare tarief',
    nonRefundableTail: 'in de boekingstool om 10% korting te krijgen.',
    availabilityDisclaimer:
      "*Toont de beschikbaarheid van alle beschikbare woningen in de omgeving van Puerto Viejo, inclusief woningen die op andere pagina's worden geadverteerd. Controleer voor het boeken altijd de naam van het huis en de bijbehorende foto!",
    bankTransferLead: 'Liever betalen via bankoverschrijving of SINPE? Boek veilig bij ons en stuur je aanbetalingsbevestiging naar',
    bankTransferMid: 'of via WhatsApp naar',
    bankTransferTail: 'binnen 6 uur na het maken van je reservering.',
  },

  hero: {
    tagline: 'Volledig uitgeruste vakantiehuizen in het hart van Puerto Viejo en Playa Chiquita.',
    trust: '✓ Directe bevestiging · ✓ Veilig boeken · ✓ Geen platformkosten',
    rating: '⭐⭐⭐⭐⭐ 4,9/5 op basis van duizenden verblijven sinds 2015',
  },

  sections: {
    ourLead: 'Onze',
    homesHighlight: 'Huizen',
    homeHighlight: 'Huis',
    villasHighlight: "Villa's",
    exploreOtherStays: 'Ontdek andere unieke verblijven in Puerto Viejo & Playa Chiquita.',
    villasWithPool: "Luxe villa's met privézwembad in Playa Chiquita, Puerto Viejo.",
    privateRetreat: 'Privéretreat in Playa Chiquita, Puerto Viejo',
    otherBlogsHeading: 'Bekijk onze andere blogs!',
    otherListingsHeading: 'Bekijk onze andere opties!',
    readBlog: (title: string) => `Blog lezen: ${title}`,
    weOfferEquipped: 'Wij bieden volledig uitgeruste huizen:',
    ourPhotosHeading: "Foto's",
  },

  contact: {
    headingMain: 'Neem',
    headingHighlight: 'Contact op',
    askUsAnything: 'Vraag ons gerust alles',
    replyTime: 'We reageren meestal binnen een uur via WhatsApp.',
    phoneLabel: 'Telefoon, WhatsApp:',
    chatOnWhatsApp: 'chat via WhatsApp',
    emailLabel: 'E-mail:',
  },

  reviews: {
    headingMain: 'Wat onze gasten',
    headingHighlight: 'zeggen',
    heading: 'Wat onze gasten zeggen',
    closeReview: 'Beoordeling sluiten',
    closeReviews: 'Beoordelingen sluiten',
  },

  price: {
    tooltip: 'Laagste beschikbare tarief in de komende 30 dagen. Tarieven variëren per seizoen en per gekozen data.',
    fromPerNight: (price: string) => `Vanaf ${price} per nacht`,
    discountLead: 'Kies het',
    discountBold: 'niet-restitueerbare tarief',
    discountTail: 'voor 10% extra korting',
  },

  tips: {
    instantConfirmation: (propertyName: string) =>
      `✔ Directe bevestiging gegarandeerd voor ${propertyName}. Boek nu en verzeker je van je verblijf!`,
    nonRefundableDiscount:
      'Selecteer het niet-restitueerbare tarief in de boekingstool om 10% korting te krijgen.',
    mobileScroll:
      'Scroll na het selecteren van je data en het klikken op zoeken naar beneden om de prijs te zien en te boeken.',
  },

  blog: {
    weatherVariabilityNote: 'Het weer in Puerto Viejo verandert snel, soms meerdere keren per dag. Gebruik dit als richtlijn voor een gewoon jaar, niet als garantie.',
    bookYourStay: 'Boek je verblijf',
    bookingPrompt: {
      weatherTitle: 'Weet je je data al?',
      weatherMonthTitle: 'Kom je in {month}?',
      busTitle: 'Met de bus naar Puerto Viejo?',
      bestTimeTitle: 'Je seizoen gekozen?',
      tripTitle: 'Plan je een reis naar Puerto Viejo?',
      subtitle: 'Kies je data en zie welke van onze huizen vrij zijn en wat ze kosten. Direct boeken geeft je onze beste prijs.',
      busSubtitle: 'Regel meteen ook je verblijf: kies je data en zie welke van onze huizen vrij zijn.',
    },
    /** Used by the floating WhatsApp icon on pages that offer the transfer. */
    transferCta: {
      places: {
        puerto_viejo: 'Puerto Viejo',
        san_jose: 'San José',
        limon_airport: 'Luchthaven Limón',
      },
      floatLabel: 'Boek een privétransfer via WhatsApp',
      prefillGeneric: 'Hoi! Ik wil graag een privétransfer naar Puerto Viejo boeken.',
    },
    /** The compact offers block (PartnerOffers): each row opens the reservations WhatsApp, where the bot sells it. */
    partnerOffers: {
      heading: "Wij regelen het voor je via WhatsApp",
      ask: "Vragen",
      quote: "Prijs opvragen",
      rental: { title: "Quads, scooters en buggy's", subtitle: "Vanaf $30 per dag, bezorgd bij je huis", prefill: "Hallo! Ik wil graag een scooter of quad huren." },
      tour: { title: "Begeleide quad- en buggytours", subtitle: "Watervallen, cacao, de kust. Vanaf $85 per persoon", prefill: "Hallo! Ik wil graag een quad- of buggytour boeken." },
      transfer: { title: "Privétransfer", subtitle: "San José, luchthaven Limón of elders, van deur tot deur", prefill: "Hallo! Ik wil graag een prijsopgave voor een privétransfer.", prefillRoute: "Hallo! Ik wil graag een prijsopgave voor een privétransfer: {from} → {to}." },
    },
    indexTitle: 'Reisgidsen Puerto Viejo | Reservas Kalawala',
    indexDescription:
      'Tien lokale gidsen over Puerto Viejo de Talamanca: hoe je er komt, hoe je je verplaatst en wat je hier kunt doen.',
    indexHeading: 'Reisgidsen Puerto Viejo',
  },

  home: {
    pageTitle: 'Reservas Kalawala | Huisverhuur in Puerto Viejo',
    pageDescription:
      "Ontdek onze huizen, goedkoper dan op elk ander platform! Welkom bij Kalawala, wij bieden volledig uitgeruste vakantiehuizen in het hart van Puerto Viejo de Talamanca, Costa Rica. Onze huizen bieden ruimte voor maximaal 6 personen, airco, een volledig uitgeruste eigen badkamer en keuken, en gratis wifi-internetverbinding.",
    helpMeChooseTitle: 'Vind je',
    helpMeChooseTitleHighlight: 'ideale verblijf',
    optionCouples: 'Ideaal voor stellen',
    optionFamilies: 'Perfect voor gezinnen',
    optionPetFriendly: 'Huisdiervriendelijk',
    optionBestValue: 'Beste prijs-kwaliteitverhouding',
  },

  property: {
    capacityAriaLabel: 'Capaciteit van de woning',
    viewListing: (name: string) => `Advertentie bekijken: ${name}`,
    checkInLabel: 'Check-in:',
    checkOutLabel: 'Check-out:',
    stickyCta: 'Beschikbaarheid controleren',
    stayOfferTitle: 'Je verblijf',
    stayOfferNights: (n: number) => n === 1 ? '1 nacht' : `${n} nachten`,
    stayOfferGuests: (n: number) => n === 1 ? '1 gast' : `${n} gasten`,
    stayOfferTotal: 'Totaal voor je verblijf',
    stayOfferNonRefundable: 'Niet-restitueerbaar tarief',
    stayOfferPriceAtCheckout: 'Je ziet het exacte totaal voordat je betaalt.',
    stayOfferBook: 'Boeken',
    stayOfferChangeDates: 'Data wijzigen',
    stayOfferOtherHomes: 'Andere huizen voor deze data bekijken',
    whyGuestsChoose: (propertyName: string) => `Waarom gasten kiezen voor ${propertyName}`,
    bedrooms: (count: number) => `${count} ${count === 1 ? 'slaapkamer' : 'slaapkamers'}`,
    bathrooms: (count: number) => `${count} ${count === 1 ? 'badkamer' : 'badkamers'}`,
    upToGuests: (count: number) => `Tot ${count} ${count === 1 ? 'gast' : 'gasten'}`,
    viewHomeCta: 'Huis bekijken →',
    notBookableTitle: 'Op dit moment niet te boeken',
    notBookableBody: (name: string) => `${name} neemt op dit moment geen boekingen aan. Deze huizen wel:`,
    notBookableSearchAll: 'Bekijk de beschikbaarheid van al onze huizen',
  },

  // Site-owned chat button shown before the visitor has consented to the
  // coastal-bot widget (src/components/ChatLauncher).
  chatLauncher: {
    open: 'Chat met ons',
    consent: 'Om met onze assistent te chatten, accepteer je analytische cookies. Je berichten worden verwerkt door onze chatprovider, coastal-bot.',
    accept: 'Accepteren en chatten',
    decline: 'Niet nu',
  },

  cookieBanner: {
    title: '🍪 Cookies',
    description: 'We gebruiken cookies om je ervaring te verbeteren en het verkeer te analyseren.',
    acceptAll: 'Accepteren',
    rejectAll: 'Weigeren',
    customize: 'Opties',
    essential: 'Essentieel',
    analytics: 'Analytisch',
    marketing: 'Marketing',
    required: '(Verpl.)',
    essentialDesc: 'Noodzakelijk voor de werking van de site.',
    analyticsDesc: 'Helpt ons het gebruik van de site te begrijpen.',
    marketingDesc: 'Om relevante advertenties te tonen.',
    savePreferences: 'Opslaan',
    cancel: 'Annuleren',
  },

  notFound: {
    title: 'Pagina niet gevonden | Reservas Kalawala',
    heading: 'We konden deze pagina niet vinden',
    body: 'De link werkt mogelijk niet meer, of de pagina is verplaatst.',
    cta: 'Terug naar home',
  },

  whyStayWithUs: {
    title: 'Waarom bij ons boeken?',
    benefits: [
      'Strategische locaties',
      'Volledig uitgeruste huizen',
      'Direct boeken en lokale ondersteuning',
      'Geen platformcommissies',
    ],
    ctaText: 'Bekijk al onze woningen',
  },

  imagesModal: {
    close: 'Sluiten',
    photos: "foto's",
    previous: 'Vorige',
    next: 'Volgende',
    empty: 'Geen afbeeldingen beschikbaar',
  },

  reviewTags: {
    'Stayed a few nights': 'Verbleef een paar nachten',
    'Stayed one night': 'Verbleef één nacht',
    'Stayed with kids': 'Verbleef met kinderen',
    'Stayed with a pet': 'Verbleef met een huisdier',
    'Stayed about a week': 'Verbleef ongeveer een week',
  },
};
