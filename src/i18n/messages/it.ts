import type { Messages } from './en';

/**
 * Italian UI strings.
 *
 * Formal register ("Lei"-adjacent, i.e. impersonal/plural "voi"-free phrasing
 * typical of Italian hospitality copy), matching a booking site's tone.
 */
export const it: Messages = {
  common: {
    checkAvailability: 'Verifica disponibilità',
    readyToBook: 'Pronti a prenotare?',
    instantConfirmation: 'Conferma immediata',
  },

  nav: {
    home: 'Home',
    blog: 'Blog',
    myBooking: 'La mia prenotazione',
    bookNow: 'Prenota ora',
  },

  footer: {
    ourHomes: 'Le nostre case',
    travelGuides: 'Guide di viaggio',
    contact: 'Contatti',
    chatOnWhatsApp: 'Scrivici su WhatsApp',
    copyrightNotice: 'Tutti i diritti riservati. Testi e foto non possono essere copiati o riutilizzati senza autorizzazione scritta.',
    privacyPolicy: 'Informativa sulla privacy',
    siteBy: 'Sito di CoastalCode',
  },

  callToAction: {
    exploreAvailability:
      'Scopri disponibilità e prezzi di tutte le nostre proprietà a Puerto Viejo e Playa Chiquita.',
    nonRefundableLead: 'Seleziona la',
    nonRefundableBold: 'tariffa non rimborsabile',
    nonRefundableTail: 'nel motore di prenotazione per ottenere il 10% di sconto.',
    availabilityDisclaimer:
      '*Mostra la disponibilità di tutte le proprietà disponibili nella zona di Puerto Viejo, incluse quelle pubblicizzate su altre pagine: controlla sempre il nome della casa e la sua foto prima di prenotare!',
    bankTransferLead: 'Preferisci pagare con bonifico bancario o SINPE? Prenota in sicurezza con noi e invia la conferma del tuo acconto a',
    bankTransferMid: 'oppure via WhatsApp al',
    bankTransferTail: 'entro 6 ore dalla tua prenotazione.',
  },

  hero: {
    tagline: 'Case vacanza completamente attrezzate nel cuore di Puerto Viejo e Playa Chiquita.',
    trust: '✓ Conferma immediata · ✓ Prenotazione sicura · ✓ Nessuna commissione di piattaforma',
    rating: '⭐⭐⭐⭐⭐ 4,9/5 su migliaia di soggiorni dal 2015',
  },

  sections: {
    ourLead: 'Le nostre',
    homesHighlight: 'Case',
    homeHighlight: 'Casa',
    villasHighlight: 'Ville',
    exploreOtherStays: 'Scopri altri soggiorni unici a Puerto Viejo e Playa Chiquita.',
    villasWithPool: 'Ville di lusso con piscina privata a Playa Chiquita, Puerto Viejo.',
    privateRetreat: 'Rifugio privato a Playa Chiquita, Puerto Viejo',
    otherBlogsHeading: 'Dai un’occhiata ai nostri altri articoli!',
    otherListingsHeading: 'Scopri le nostre altre proposte!',
    readBlog: (title: string) => `Leggi l’articolo: ${title}`,
    weOfferEquipped: 'Offriamo case completamente attrezzate:',
    ourPhotosHeading: 'Foto',
  },

  contact: {
    headingMain: 'Mettiti in',
    headingHighlight: 'Contatto',
    askUsAnything: 'Chiedici pure quello che vuoi',
    replyTime: 'Di solito rispondiamo entro un’ora su WhatsApp.',
    phoneLabel: 'Telefono, WhatsApp:',
    chatOnWhatsApp: 'scrivici su WhatsApp',
    emailLabel: 'Email:',
  },

  reviews: {
    headingMain: 'Cosa dicono',
    headingHighlight: 'i nostri ospiti',
    heading: 'Cosa dicono i nostri ospiti',
    closeReview: 'Chiudi recensione',
    closeReviews: 'Chiudi recensioni',
  },

  price: {
    tooltip: 'Tariffa più bassa disponibile nei prossimi 30 giorni. I prezzi variano in base alla stagione e alle date scelte.',
    fromPerNight: (price: string) => `A partire da ${price} a notte`,
    discountLead: 'Scegli la',
    discountBold: 'tariffa non rimborsabile',
    discountTail: 'per uno sconto extra del 10%',
  },

  tips: {
    instantConfirmation: (propertyName: string) =>
      `✔ Conferma immediata garantita per ${propertyName}. Prenota ora e assicurati il soggiorno!`,
    nonRefundableDiscount:
      'Seleziona la tariffa non rimborsabile nel motore di prenotazione per ottenere il 10% di sconto.',
    mobileScroll:
      'Dopo aver selezionato le date e avviato la ricerca, scorri verso il basso per vedere il prezzo e prenotare.',
  },

  blog: {
    weatherVariabilityNote: 'Il meteo a Puerto Viejo cambia in fretta, a volte più volte nello stesso giorno. Usa queste informazioni come guida a un anno tipico, non come garanzia.',
    bookYourStay: 'Prenota il tuo soggiorno',
    bookingPrompt: {
      weatherTitle: 'Hai già le date?',
      weatherMonthTitle: 'Vieni a {month}?',
      busTitle: 'Arrivi in autobus a Puerto Viejo?',
      bestTimeTitle: 'Hai scelto la stagione?',
      tripTitle: 'Stai organizzando un viaggio a Puerto Viejo?',
      subtitle: 'Scegli le date e scopri quali delle nostre case sono libere e quanto costano. Prenotando direttamente hai il nostro prezzo migliore.',
      busSubtitle: 'Sistema anche l\'alloggio: scegli le date e scopri quali delle nostre case sono libere.',
    },
    /** Used by the floating WhatsApp icon on pages that offer the transfer. */
    transferCta: {
      places: {
        puerto_viejo: 'Puerto Viejo',
        san_jose: 'San José',
        limon_airport: 'Aeroporto di Limón',
      },
      floatLabel: 'Prenota un transfer privato su WhatsApp',
      prefillGeneric: 'Ciao! Vorrei prenotare un transfer privato per Puerto Viejo.',
    },
    /** The compact offers block (PartnerOffers): each row opens the reservations WhatsApp, where the bot sells it. */
    partnerOffers: {
      heading: "Te lo organizziamo noi su WhatsApp",
      ask: "Chiedi",
      quote: "Chiedi un preventivo",
      rental: { title: "Quad, scooter e buggy", subtitle: "Da 30 $ al giorno, consegnati a casa tua", prefill: "Ciao! Vorrei noleggiare uno scooter o un quad." },
      tour: { title: "Tour guidati in quad e buggy", subtitle: "Cascate, cacao, la costa. Da 85 $ a persona", prefill: "Ciao! Vorrei prenotare un tour in quad o buggy." },
      transfer: { title: "Transfer privato", subtitle: "San José, aeroporto di Limón o dove vuoi, porta a porta", prefill: "Ciao! Vorrei un preventivo per un transfer privato.", prefillRoute: "Ciao! Vorrei un preventivo per un transfer privato: {from} → {to}." },
    },
    indexTitle: 'Guide di viaggio a Puerto Viejo | Reservas Kalawala',
    indexDescription:
      'Dieci guide locali su Puerto Viejo de Talamanca: come arrivare, come muoversi e cosa fare una volta lì.',
    indexHeading: 'Guide di viaggio a Puerto Viejo',
  },

  home: {
    pageTitle: 'Reservas Kalawala | Affitto case vacanza a Puerto Viejo',
    pageDescription:
      'Scopri le nostre case, più economiche di qualsiasi altra piattaforma! Benvenuti a Kalawala: offriamo case vacanza completamente attrezzate nel cuore di Puerto Viejo de Talamanca, Costa Rica. Le nostre case ospitano fino a 6 persone, con aria condizionata, bagno e cucina privati completamente attrezzati e connessione Wi-Fi gratuita.',
    helpMeChooseTitle: 'Trova il tuo',
    helpMeChooseTitleHighlight: 'soggiorno ideale',
    optionCouples: 'Ideale per coppie',
    optionFamilies: 'Perfetto per famiglie',
    // Unlike es.ts, there's no evidence this was a deliberate loanword choice
    // for Italian — it was byte-identical to en/es, flagged as unconfirmed in
    // Phase 11 P1. Translated to match how fr/de/pt/he all handled this key
    // (none of them kept the English term); still worth a native-speaker
    // read, since "pet friendly" does also see some use as an adopted term
    // in Italian rental listings.
    optionPetFriendly: 'Ammessi animali domestici',
    optionBestValue: 'Miglior rapporto qualità-prezzo',
  },

  property: {
    capacityAriaLabel: 'Capacità della struttura',
    viewListing: (name: string) => `Vedi l’annuncio: ${name}`,
    checkInLabel: 'Check-in:',
    checkOutLabel: 'Check-out:',
    stickyCta: 'Verifica disponibilità',
    stayOfferTitle: 'Il tuo soggiorno',
    stayOfferNights: (n: number) => n === 1 ? '1 notte' : `${n} notti`,
    stayOfferGuests: (n: number) => n === 1 ? '1 ospite' : `${n} ospiti`,
    stayOfferTotal: 'Totale del soggiorno',
    stayOfferNonRefundable: 'Tariffa non rimborsabile',
    stayOfferPriceAtCheckout: 'Vedi il totale esatto prima di pagare.',
    stayOfferBook: 'Prenota',
    stayOfferChangeDates: 'Cambia date',
    stayOfferOtherHomes: 'Vedi le altre case per queste date',
    whyGuestsChoose: (propertyName: string) => `Perché gli ospiti scelgono ${propertyName}`,
    bedrooms: (count: number) => `${count} ${count === 1 ? 'camera da letto' : 'camere da letto'}`,
    bathrooms: (count: number) => `${count} ${count === 1 ? 'bagno' : 'bagni'}`,
    upToGuests: (count: number) => `Fino a ${count} ${count === 1 ? 'ospite' : 'ospiti'}`,
    viewHomeCta: 'Vedi la casa →',
    notBookableTitle: 'Al momento non prenotabile',
    notBookableBody: (name: string) => `${name} al momento non accetta prenotazioni. Queste case sì:`,
    notBookableSearchAll: 'Verifica la disponibilità di tutte le nostre case',
  },
  // Site-owned chat button shown before the visitor has consented to the
  // coastal-bot widget (src/components/ChatLauncher).
  chatLauncher: {
    open: 'Chatta con noi',
    consent: 'Per chattare con il nostro assistente, accetta i cookie di analisi. I tuoi messaggi sono gestiti dal nostro fornitore di chat, coastal-bot.',
    accept: 'Accetta e chatta',
    decline: 'Non ora',
  },

  cookieBanner: {
    title: '🍪 Cookies',
    description: 'Utilizziamo i cookie per migliorare la tua esperienza e analizzare il traffico.',
    acceptAll: 'Accetta',
    rejectAll: 'Rifiuta',
    customize: 'Opzioni',
    essential: 'Essenziali',
    analytics: 'Analisi',
    marketing: 'Marketing',
    required: '(Nec.)',
    essentialDesc: 'Necessari per il funzionamento del sito.',
    analyticsDesc: 'Ci aiutano a capire l\'utilizzo del sito.',
    marketingDesc: 'Per mostrare annunci pertinenti.',
    savePreferences: 'Salva',
    cancel: 'Annulla',
  },

  notFound: {
    title: 'Pagina non trovata | Reservas Kalawala',
    heading: 'Non siamo riusciti a trovare questa pagina',
    body: 'Il link potrebbe essere danneggiato oppure la pagina potrebbe essere stata spostata.',
    cta: 'Torna alla home',
  },

  whyStayWithUs: {
    title: 'Perché prenotare con noi?',
    benefits: [
      'Posizioni strategiche',
      'Case completamente attrezzate',
      'Prenotazione diretta e supporto locale',
      'Nessuna commissione di piattaforma',
    ],
    ctaText: 'Vedi tutte le nostre proprietà',
  },

  imagesModal: {
    close: 'Chiudi',
    photos: 'foto',
    previous: 'Precedente',
    next: 'Successivo',
    empty: 'Nessuna immagine disponibile',
  },

  reviewTags: {
    'Stayed a few nights': 'Soggiorno di alcune notti',
    'Stayed one night': 'Soggiorno di una notte',
    'Stayed with kids': 'Soggiorno con bambini',
    'Stayed with a pet': 'Soggiorno con animale domestico',
    'Stayed about a week': 'Soggiorno di circa una settimana',
  },

};
