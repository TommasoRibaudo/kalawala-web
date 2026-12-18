import type { Messages } from './en';

/**
 * Portuguese UI strings.
 *
 * European Portuguese (see the plan's locked decision: bare `pt`, not split
 * into `pt-BR`/`pt-PT`) — vocabulary and phrasing lean European where the two
 * diverge (e.g. "reserva", not "booking"-anglicised Brazilian usage).
 */
export const pt: Messages = {
  common: {
    checkAvailability: 'Verificar disponibilidade',
    readyToBook: 'Pronto para reservar?',
    instantConfirmation: 'Confirmação instantânea',
  },

  nav: {
    home: 'Início',
    blog: 'Blog',
    myBooking: 'A minha reserva',
    bookNow: 'Reservar agora',
  },

  footer: {
    ourHomes: 'As nossas casas',
    travelGuides: 'Guias de viagem',
    contact: 'Contacto',
    chatOnWhatsApp: 'Conversar no WhatsApp',
    copyrightNotice: 'Todos os direitos reservados. Textos e fotos não podem ser copiados ou reutilizados sem autorização por escrito.',
    privacyPolicy: 'Política de Privacidade',
    siteBy: 'Site por CoastalCode',
  },

  callToAction: {
    exploreAvailability:
      'Explore a disponibilidade e os preços de todas as nossas propriedades em Puerto Viejo e Playa Chiquita.',
    nonRefundableLead: 'Selecione a',
    nonRefundableBold: 'tarifa não reembolsável',
    nonRefundableTail: 'no motor de reservas para usufruir de 10% de desconto.',
    availabilityDisclaimer:
      '*Mostra a disponibilidade de todas as propriedades disponíveis na zona de Puerto Viejo, incluindo propriedades anunciadas noutras páginas — confirme sempre o nome da casa e a respetiva fotografia antes de reservar!',
    bankTransferLead: 'Prefere pagar por transferência bancária ou SINPE? Reserve com segurança connosco e envie a confirmação do seu depósito para',
    bankTransferMid: 'ou via WhatsApp para',
    bankTransferTail: 'no prazo de 6 horas após a sua reserva.',
  },

  hero: {
    tagline: 'Casas de férias totalmente equipadas no coração de Puerto Viejo e Playa Chiquita.',
    trust: '✓ Confirmação instantânea · ✓ Reserva segura · ✓ Sem taxas de plataforma',
    rating: '⭐⭐⭐⭐⭐ 4,9/5 em milhares de estadias desde 2015',
  },

  sections: {
    ourLead: 'As nossas',
    homesHighlight: 'Casas',
    homeHighlight: 'Casa',
    villasHighlight: 'Vivendas',
    exploreOtherStays: 'Explore outras estadias únicas em Puerto Viejo e Playa Chiquita.',
    villasWithPool: 'Vivendas de luxo com piscina privada em Playa Chiquita, Puerto Viejo.',
    privateRetreat: 'Retiro privado em Playa Chiquita, Puerto Viejo',
    otherBlogsHeading: 'Veja os nossos outros artigos do blog!',
    otherListingsHeading: 'Veja as nossas outras opções!',
    readBlog: (title: string) => `Ler artigo: ${title}`,
    weOfferEquipped: 'Oferecemos casas totalmente equipadas:',
    ourPhotosHeading: 'Fotos',
  },

  contact: {
    headingMain: 'Entre em',
    headingHighlight: 'Contacto',
    askUsAnything: 'Pergunte-nos o que quiser',
    replyTime: 'Normalmente respondemos em menos de uma hora no WhatsApp.',
    phoneLabel: 'Telefone, WhatsApp:',
    chatOnWhatsApp: 'conversar no WhatsApp',
    emailLabel: 'E-mail:',
  },

  reviews: {
    headingMain: 'O que dizem',
    headingHighlight: 'os nossos hóspedes',
    heading: 'O que dizem os nossos hóspedes',
    closeReview: 'Fechar avaliação',
    closeReviews: 'Fechar avaliações',
  },

  price: {
    tooltip: 'Tarifa mais baixa disponível nos próximos 30 dias. Os preços variam consoante a época e as datas escolhidas.',
    fromPerNight: (price: string) => `A partir de ${price} por noite`,
    discountLead: 'Escolha a',
    discountBold: 'tarifa não reembolsável',
    discountTail: 'para um desconto adicional de 10%',
  },

  tips: {
    instantConfirmation: (propertyName: string) =>
      `✔ Confirmação instantânea garantida para ${propertyName}. Reserve agora e garanta a sua estadia!`,
    nonRefundableDiscount:
      'Selecione a tarifa não reembolsável no motor de reservas para usufruir de 10% de desconto.',
    mobileScroll:
      'Depois de selecionar as datas e pesquisar, deslize para baixo para ver o preço e reservar.',
  },

  blog: {
    weatherVariabilityNote: 'O tempo em Puerto Viejo muda depressa, às vezes várias vezes no mesmo dia. Use isto como guia de um ano típico, não como garantia.',
    bookYourStay: 'Reserve a sua estadia',
    bookingPrompt: {
      weatherTitle: 'Já tem datas?',
      weatherMonthTitle: 'Vem em {month}?',
      busTitle: 'Vai de autocarro para Puerto Viejo?',
      bestTimeTitle: 'Já escolheu a época?',
      tripTitle: 'Está a planear uma viagem a Puerto Viejo?',
      subtitle: 'Escolha as suas datas e veja quais das nossas casas estão livres e quanto custam. Reservando direto tem o nosso melhor preço.',
      busSubtitle: 'Resolva também onde ficar: escolha as suas datas e veja quais das nossas casas estão livres.',
    },
    transferCta: {
      title: 'Precisa de um transfer privado?',
      subtitle: 'Transfers privados entre Puerto Viejo, San José (aeroporto incluído) e o aeroporto de Limón, porta a porta. Escolha o trajeto e a data: enviamos o preço pelo WhatsApp e pode reservar ali mesmo no chat.',
      fromLabel: 'De',
      toLabel: 'Para',
      swapLabel: 'Trocar origem e destino',
      dateLabel: 'Data',
      returnTrip: 'Ida e volta',
      returnDateLabel: 'Data de regresso',
      passengersLabel: 'Passageiros',
      choosePassengers: 'Escolha',
      submit: 'Pedir orçamento pelo WhatsApp',
      pickDate: 'Escolha uma data para receber o orçamento.',
      pickReturnDate: 'Escolha também a data de regresso.',
      pickPassengers: 'Indique quantas pessoas vão viajar.',
      places: {
        puerto_viejo: 'Puerto Viejo',
        san_jose: 'San José',
        limon_airport: 'Aeroporto de Limón',
      },
      message: {
        intro: 'Olá! Gostaria de um orçamento para um transfer privado.',
        from: 'De',
        to: 'Para',
        date: 'Data',
        passengers: 'Passageiros',
        returnDate: 'Regresso',
        oneWay: 'Só ida',
      },
      floatLabel: 'Reserve um transfer privado pelo WhatsApp',
      prefillGeneric: 'Olá! Gostaria de reservar um transfer privado para Puerto Viejo.',
    },
    indexTitle: 'Guias de viagem de Puerto Viejo | Reservas Kalawala',
    indexDescription:
      'Dez guias locais sobre Puerto Viejo de Talamanca: como chegar, como circular e o que fazer depois de lá estar.',
    indexHeading: 'Guias de viagem de Puerto Viejo',
  },

  home: {
    pageTitle: 'Reservas Kalawala | Aluguer de casas em Puerto Viejo',
    pageDescription:
      'Descubra as nossas casas, mais económicas do que em qualquer outra plataforma! Bem-vindo à Kalawala — oferecemos casas de férias totalmente equipadas no coração de Puerto Viejo de Talamanca, Costa Rica. As nossas casas têm capacidade para até 6 pessoas, ar condicionado, casa de banho e cozinha privativas totalmente equipadas e ligação Wi-Fi gratuita.',
    helpMeChooseTitle: 'Encontre a sua',
    helpMeChooseTitleHighlight: 'estadia ideal',
    optionCouples: 'Ideal para casais',
    optionFamilies: 'Perfeito para famílias',
    optionPetFriendly: 'Aceita animais de estimação',
    optionBestValue: 'Melhor relação qualidade-preço',
  },

  property: {
    capacityAriaLabel: 'Capacidade da propriedade',
    viewListing: (name: string) => `Ver anúncio: ${name}`,
    checkInLabel: 'Check-in:',
    checkOutLabel: 'Check-out:',
    stickyCta: 'Verificar disponibilidade',
    whyGuestsChoose: (propertyName: string) => `Porque é que os hóspedes escolhem ${propertyName}`,
    bedrooms: (count: number) => `${count} ${count === 1 ? 'quarto' : 'quartos'}`,
    bathrooms: (count: number) => `${count} ${count === 1 ? 'casa de banho' : 'casas de banho'}`,
    upToGuests: (count: number) => `Até ${count} ${count === 1 ? 'hóspede' : 'hóspedes'}`,
    viewHomeCta: 'Ver casa →',
    notBookableTitle: 'Indisponível para reserva no momento',
    notBookableBody: (name: string) => `${name} não está aceitando reservas no momento. Estas casas estão:`,
    notBookableSearchAll: 'Ver disponibilidade em todas as nossas casas',
  },
  // Site-owned chat button shown before the visitor has consented to the
  // coastal-bot widget (src/components/ChatLauncher).
  chatLauncher: {
    open: 'Converse connosco',
    consent: 'Para conversar com o nosso assistente, aceite os cookies de análise. As suas mensagens são tratadas pelo nosso fornecedor de chat, coastal-bot.',
    accept: 'Aceitar e conversar',
    decline: 'Agora não',
  },

  cookieBanner: {
    title: '🍪 Cookies',
    description: 'Utilizamos cookies para melhorar a sua experiência e analisar o tráfego.',
    acceptAll: 'Aceitar',
    rejectAll: 'Rejeitar',
    customize: 'Opções',
    essential: 'Essenciais',
    analytics: 'Análise',
    marketing: 'Marketing',
    required: '(Obrig.)',
    essentialDesc: 'Necessários para o funcionamento do site.',
    analyticsDesc: 'Ajudam-nos a compreender a utilização do site.',
    marketingDesc: 'Para mostrar anúncios relevantes.',
    savePreferences: 'Guardar',
    cancel: 'Cancelar',
  },

  notFound: {
    title: 'Página não encontrada | Reservas Kalawala',
    heading: 'Não conseguimos encontrar essa página',
    body: 'A ligação pode estar quebrada ou a página pode ter sido movida.',
    cta: 'Voltar ao início',
  },

  whyStayWithUs: {
    title: 'Porquê reservar connosco?',
    benefits: [
      'Localizações estratégicas',
      'Casas totalmente equipadas',
      'Reserva direta e apoio local',
      'Sem comissões de plataformas',
    ],
    ctaText: 'Ver todas as nossas propriedades',
  },

  imagesModal: {
    close: 'Fechar',
    photos: 'fotos',
    previous: 'Anterior',
    next: 'Seguinte',
    empty: 'Não há imagens disponíveis',
  },

  reviewTags: {
    'Stayed a few nights': 'Estadia de algumas noites',
    'Stayed one night': 'Estadia de uma noite',
    'Stayed with kids': 'Estadia com crianças',
    'Stayed with a pet': 'Estadia com animal de estimação',
    'Stayed about a week': 'Estadia de cerca de uma semana',
  },

};
