import type { Messages } from './en';

/**
 * Hindi UI strings.
 *
 * Formal register (आप, not तुम), matching a hospitality booking site's tone.
 * "बाथरूम" (bathroom) and "मेहमान" (guest) are invariant under pluralisation
 * in Hindi — the count itself carries the plural sense — so those two
 * counting functions do not branch on `count` the way "कमरा"/"कमरे"
 * (room/rooms) correctly does.
 */
export const hi: Messages = {
  common: {
    checkAvailability: 'उपलब्धता जांचें',
    readyToBook: 'बुक करने के लिए तैयार हैं?',
    instantConfirmation: 'तुरंत पुष्टि',
  },

  nav: {
    home: 'होम',
    blog: 'ब्लॉग',
    myBooking: 'मेरी बुकिंग',
    bookNow: 'अभी बुक करें',
  },

  footer: {
    ourHomes: 'हमारे घर',
    travelGuides: 'यात्रा गाइड',
    contact: 'संपर्क करें',
    chatOnWhatsApp: 'व्हाट्सएप पर चैट करें',
    copyrightNotice: 'सर्वाधिकार सुरक्षित। लिखित अनुमति के बिना टेक्स्ट और फ़ोटो की नकल या पुन: उपयोग नहीं किया जा सकता।',
    privacyPolicy: 'गोपनीयता नीति',
    siteBy: 'साइट CoastalCode द्वारा',
  },

  callToAction: {
    exploreAvailability:
      'पुएर्तो वियेहो और प्लाया चिकिटा में हमारी सभी संपत्तियों की उपलब्धता और कीमतें देखें।',
    nonRefundableLead: 'बुकिंग टूल में',
    nonRefundableBold: 'नॉन-रिफंडेबल दर',
    nonRefundableTail: 'चुनकर 10% की छूट पाएं।',
    availabilityDisclaimer:
      '*पुएर्तो वियेहो क्षेत्र की सभी उपलब्ध संपत्तियों की उपलब्धता दिखाई जा रही है, जिनमें अन्य पेजों पर विज्ञापित संपत्तियां भी शामिल हैं — बुकिंग से पहले घर का नाम और उसकी फोटो जरूर जांच लें!',
    bankTransferLead: 'बैंक ट्रांसफर या SINPE से भुगतान करना पसंद करते हैं? हमारे साथ सुरक्षित रूप से बुक करें और अपनी डिपॉज़िट पुष्टि यहां भेजें',
    bankTransferMid: 'या व्हाट्सएप पर यहां भेजें',
    bankTransferTail: 'अपनी बुकिंग के 6 घंटे के भीतर।',
  },

  hero: {
    tagline: 'पुएर्तो वियेहो और प्लाया चिकिटा के दिल में पूरी तरह सुसज्जित छुट्टियों के घर।',
    trust: '✓ तुरंत पुष्टि · ✓ सुरक्षित बुकिंग · ✓ कोई प्लेटफ़ॉर्म शुल्क नहीं',
    rating: '⭐⭐⭐⭐⭐ 2015 से हज़ारों ठहरावों पर 4.9/5',
  },

  sections: {
    ourLead: 'हमारे',
    homesHighlight: 'घर',
    homeHighlight: 'घर',
    villasHighlight: 'विला',
    exploreOtherStays: 'पुएर्तो वियेहो और प्लाया चिकिटा में अन्य अनोखे ठहराव देखें।',
    villasWithPool: 'प्लाया चिकिटा, पुएर्तो वियेहो में निजी पूल वाली लक्ज़री विला।',
    privateRetreat: 'प्लाया चिकिटा, पुएर्तो वियेहो में एक निजी रिट्रीट',
    otherBlogsHeading: 'हमारे अन्य ब्लॉग भी देखें!',
    otherListingsHeading: 'हमारे अन्य विकल्प देखें!',
    readBlog: (title: string) => `ब्लॉग पढ़ें: ${title}`,
    weOfferEquipped: 'हम पूरी तरह सुसज्जित घर उपलब्ध कराते हैं:',
    ourPhotosHeading: 'तस्वीरें',
  },

  contact: {
    headingMain: 'हमसे',
    headingHighlight: 'संपर्क करें',
    askUsAnything: 'हमसे कुछ भी पूछें',
    replyTime: 'हम आमतौर पर व्हाट्सएप पर एक घंटे के भीतर जवाब देते हैं।',
    phoneLabel: 'फ़ोन, व्हाट्सएप:',
    chatOnWhatsApp: 'व्हाट्सएप पर चैट करें',
    emailLabel: 'ईमेल:',
  },

  reviews: {
    headingMain: 'हमारे मेहमान',
    headingHighlight: 'क्या कहते हैं',
    heading: 'हमारे मेहमान क्या कहते हैं',
    closeReview: 'समीक्षा बंद करें',
    closeReviews: 'समीक्षाएं बंद करें',
  },

  price: {
    tooltip: 'अगले 30 दिनों की सबसे कम उपलब्ध दर। कीमतें मौसम और चुनी गई तारीखों के अनुसार बदलती हैं।',
    fromPerNight: (price: string) => `${price} प्रति रात से शुरू`,
    discountLead: 'चुनें',
    discountBold: 'गैर-वापसी योग्य दर',
    discountTail: 'अतिरिक्त 10% छूट के लिए',
  },

  tips: {
    instantConfirmation: (propertyName: string) =>
      `✔ ${propertyName} के लिए तुरंत पुष्टि की गारंटी। अभी बुक करें और अपना ठहराव सुनिश्चित करें!`,
    nonRefundableDiscount:
      'बुकिंग टूल में नॉन-रिफंडेबल दर चुनकर 10% की छूट पाएं।',
    mobileScroll:
      'तारीखें चुनने और खोजने के बाद, कीमत देखने और बुक करने के लिए नीचे स्क्रॉल करें।',
  },

  blog: {
    weatherVariabilityNote: 'प्वेर्तो विएखो का मौसम जल्दी बदलता है, कभी-कभी एक ही दिन में कई बार। इसे एक आम साल की गाइड मानें, गारंटी नहीं।',
    bookYourStay: 'अपना ठहराव बुक करें',
    bookingPrompt: {
      weatherTitle: 'क्या आपकी तारीखें तय हैं?',
      weatherMonthTitle: 'क्या आप {month} में आ रहे हैं?',
      busTitle: 'बस से प्वेर्तो विएखो आ रहे हैं?',
      bestTimeTitle: 'मौसम चुन लिया?',
      tripTitle: 'प्वेर्तो विएखो की यात्रा की योजना बना रहे हैं?',
      subtitle: 'अपनी तारीखें चुनें और देखें कि हमारे कौन से घर खाली हैं और उनकी कीमत क्या है। सीधे बुक करने पर आपको हमारी सबसे अच्छी कीमत मिलती है।',
      busSubtitle: 'रहने की जगह भी तय कर लें: अपनी तारीखें चुनें और देखें कि हमारे कौन से घर खाली हैं।',
    },
    /** Used by the floating WhatsApp icon on pages that offer the transfer. */
    transferCta: {
      places: {
        puerto_viejo: 'प्वेर्तो विएखो',
        san_jose: 'सान होज़े',
        limon_airport: 'लिमोन एयरपोर्ट',
      },
      floatLabel: 'WhatsApp पर निजी ट्रांसफर बुक करें',
      prefillGeneric: 'नमस्ते! मुझे प्वेर्तो विएखो तक निजी ट्रांसफर बुक करना है।',
    },
    /** The compact offers block (PartnerOffers): each row opens the reservations WhatsApp, where the bot sells it. */
    partnerOffers: {
      heading: "हम WhatsApp पर आपके लिए इंतज़ाम कर देंगे",
      ask: "पूछें",
      quote: "कोटेशन लें",
      rental: { title: "क्वाड, स्कूटर और बग्गी", subtitle: "$30 प्रति दिन से, आपके घर तक डिलीवरी", prefill: "नमस्ते! मुझे एक स्कूटर या क्वाड किराए पर चाहिए।" },
      tour: { title: "क्वाड और बग्गी के गाइडेड टूर", subtitle: "झरने, कोको, समुद्र तट। $85 प्रति व्यक्ति से", prefill: "नमस्ते! मुझे क्वाड या बग्गी टूर बुक करना है।" },
      transfer: { title: "निजी ट्रांसफर", subtitle: "सान होसे, लिमोन एयरपोर्ट या कहीं भी, घर से घर तक", prefill: "नमस्ते! मुझे निजी ट्रांसफर का कोटेशन चाहिए।", prefillRoute: "नमस्ते! मुझे निजी ट्रांसफर का कोटेशन चाहिए: {from} → {to}।" },
    },
    indexTitle: 'पुएर्तो वियेहो यात्रा गाइड | Reservas Kalawala',
    indexDescription:
      'पुएर्तो वियेहो दे तालामांका के बारे में दस स्थानीय गाइड: वहां कैसे पहुंचें, वहां कैसे घूमें, और पहुंचने के बाद क्या करें।',
    indexHeading: 'पुएर्तो वियेहो यात्रा गाइड',
  },

  home: {
    pageTitle: 'Reservas Kalawala | पुएर्तो वियेहो में घर किराए पर',
    pageDescription:
      'हमारे घर देखें, किसी भी अन्य प्लेटफ़ॉर्म से सस्ते! कलावाला में आपका स्वागत है — हम कोस्टा रिका के पुएर्तो वियेहो दे तालामांका के दिल में पूरी तरह सुसज्जित छुट्टियों के घर उपलब्ध कराते हैं। हमारे घरों में 6 लोगों तक की जगह, एसी, पूरी तरह सुसज्जित निजी बाथरूम और रसोई, तथा मुफ़्त वाई-फाई इंटरनेट कनेक्शन है।',
    helpMeChooseTitle: 'अपना',
    helpMeChooseTitleHighlight: 'आदर्श ठहराव खोजें',
    optionCouples: 'जोड़ों के लिए आदर्श',
    optionFamilies: 'परिवारों के लिए बिल्कुल सही',
    optionPetFriendly: 'पेट-फ्रेंडली',
    optionBestValue: 'सबसे अच्छा मूल्य',
  },

  property: {
    capacityAriaLabel: 'संपत्ति की क्षमता',
    viewListing: (name: string) => `लिस्टिंग देखें: ${name}`,
    checkInLabel: 'चेक-इन:',
    checkOutLabel: 'चेक-आउट:',
    stickyCta: 'उपलब्धता जांचें',
    stayOfferTitle: 'आपका प्रवास',
    stayOfferNights: (n: number) => n === 1 ? '1 रात' : `${n} रातें`,
    stayOfferGuests: (n: number) => n === 1 ? '1 मेहमान' : `${n} मेहमान`,
    stayOfferTotal: 'आपके प्रवास का कुल',
    stayOfferNonRefundable: 'नॉन-रिफ़ंडेबल रेट',
    stayOfferPriceAtCheckout: 'भुगतान से पहले आप सटीक कुल राशि देखेंगे।',
    stayOfferBook: 'बुक करें',
    stayOfferChangeDates: 'तारीखें बदलें',
    stayOfferOtherHomes: 'इन तारीखों के लिए दूसरे घर देखें',
    whyGuestsChoose: (propertyName: string) => `मेहमान ${propertyName} को क्यों चुनते हैं`,
    bedrooms: (count: number) => `${count} ${count === 1 ? 'कमरा' : 'कमरे'}`,
    bathrooms: (count: number) => `${count} बाथरूम`,
    upToGuests: (count: number) => `${count} तक मेहमान`,
    viewHomeCta: 'घर देखें →',
    notBookableTitle: 'अभी बुकिंग के लिए उपलब्ध नहीं',
    notBookableBody: (name: string) => `${name} अभी बुकिंग नहीं ले रहा है। ये घर ले रहे हैं:`,
    notBookableSearchAll: 'हमारे सभी घरों में उपलब्धता देखें',
  },
  // Site-owned chat button shown before the visitor has consented to the
  // coastal-bot widget (src/components/ChatLauncher).
  chatLauncher: {
    open: 'हमसे चैट करें',
    consent: 'हमारे सहायक से चैट करने के लिए कृपया एनालिटिक्स कुकीज़ स्वीकार करें। आपके संदेश हमारे चैट प्रदाता, coastal-bot द्वारा संभाले जाते हैं।',
    accept: 'स्वीकार करें और चैट करें',
    decline: 'अभी नहीं',
  },

  cookieBanner: {
    title: '🍪 कुकीज़',
    description: 'हम आपके अनुभव को बेहतर बनाने और ट्रैफ़िक का विश्लेषण करने के लिए कुकीज़ का उपयोग करते हैं।',
    acceptAll: 'स्वीकार करें',
    rejectAll: 'अस्वीकार करें',
    customize: 'विकल्प',
    essential: 'आवश्यक',
    analytics: 'विश्लेषण',
    marketing: 'मार्केटिंग',
    required: '(आवश्यक)',
    essentialDesc: 'साइट के कार्य करने के लिए आवश्यक।',
    analyticsDesc: 'हमें साइट के उपयोग को समझने में मदद करता है।',
    marketingDesc: 'प्रासंगिक विज्ञापन दिखाने के लिए।',
    savePreferences: 'सहेजें',
    cancel: 'रद्द करें',
  },

  notFound: {
    title: 'पेज नहीं मिला | Reservas Kalawala',
    heading: 'हमें वह पेज नहीं मिला',
    body: 'हो सकता है लिंक टूटा हो, या पेज हटा दिया गया हो।',
    cta: 'होम पर वापस जाएं',
  },

  whyStayWithUs: {
    title: 'हमारे साथ बुकिंग क्यों करें?',
    benefits: [
      'रणनीतिक स्थान',
      'पूरी तरह से सुसज्जित घर',
      'सीधी बुकिंग और स्थानीय सहायता',
      'कोई प्लेटफ़ॉर्म कमीशन नहीं',
    ],
    ctaText: 'हमारी सभी संपत्तियां देखें',
  },

  imagesModal: {
    close: 'बंद करें',
    photos: 'तस्वीरें',
    previous: 'पिछला',
    next: 'अगला',
    empty: 'कोई तस्वीर उपलब्ध नहीं है',
  },

  reviewTags: {
    'Stayed a few nights': 'कुछ रातें ठहरे',
    'Stayed one night': 'एक रात ठहरे',
    'Stayed with kids': 'बच्चों के साथ ठहरे',
    'Stayed with a pet': 'पालतू जानवर के साथ ठहरे',
    'Stayed about a week': 'लगभग एक हफ्ते ठहरे',
  },

};
