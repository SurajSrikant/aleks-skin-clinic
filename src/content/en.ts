import type { SiteContent } from './types'

/**
 * English. PLACEHOLDER copy throughout until the clinic supplies its own text.
 * Prescription medicines must not be named (no brand names such as Botox).
 */
export const en: SiteContent = {
  meta: {
    title: 'Skin Collective — Aesthetic medicine in Oslo',
    description:
      'Injection, laser, skin and PRP treatments in Oslo. See prices and book a consultation online.',
  },

  nav: {
    home: 'Home',
    treatments: 'Treatments',
    about: 'About us',
    contact: 'Contact',
    book: 'Book appointment',
    menu: 'Menu',
    close: 'Close',
    language: 'Language',
    skip: 'Skip to content',
  },

  common: {
    book: 'Book',
    bookTreatment: (name) => `Book ${name}`,
    from: 'from',
    duration: 'Duration',
    price: 'Price',
    minutes: (minutes) =>
      typeof minutes === 'number' ? `${minutes} min` : `${minutes[0]}–${minutes[1]} min`,
    readMore: 'Read more',
    readLess: 'Show less',
    opensInNewTab: 'opens in a new tab',
  },

  home: {
    heroAlt: '',
    title: 'Aesthetic medicine',
    bookConsultation: 'Book a consultation',
    treatmentsHeading: 'Our treatments',
    teamHeading: 'Meet our team',
    teamPhotoAlt: 'The Skin Collective team',
    team: [
      {
        name: 'Name Surname',
        role: 'Doctor',
        bio: 'A short introduction: background, experience and what they enjoy about the work.',
      },
      {
        name: 'Name Surname',
        role: 'Nurse',
        bio: 'A short introduction: background, experience and what they enjoy about the work.',
      },
      {
        name: 'Name Surname',
        role: 'Skin therapist',
        bio: 'A short introduction: background, experience and what they enjoy about the work.',
      },
    ],
  },

  treatmentsPage: {
    title: 'Treatments',
    intro: 'Tap a category to see its treatments. Prices include the treatment and a follow-up check.',
  },

  about: {
    title: 'About us',
    lead: 'Skin Collective is a small aesthetic clinic in Oslo, focused on natural results and honest advice.',
    body: [
      'We started the clinic to offer the kind of treatment we would want ourselves: unhurried, carefully assessed and never more than you need. Every treatment is carried out by authorised health personnel, and we always tell you honestly if we think a treatment is not right for you.',
    ],
    facts: [
      { value: '10+ yrs', label: 'Experience' },
      { value: '2', label: 'Practitioners' },
      { value: '1,000+', label: 'Happy clients' },
    ],
    seeTreatments: 'See treatments and prices',
    approachHeading: 'How we work',
    approach: [
      {
        title: 'Assessment first',
        body: 'First-time clients start with a consultation, so we can agree on a plan together.',
      },
      {
        title: 'Natural results',
        body: 'We would rather do a little less and build up than do too much at once.',
      },
      {
        title: 'Follow-up',
        body: 'We check in after your treatment and are available if you have questions.',
      },
    ],
  },

  contact: {
    title: 'Contact',
    address: 'Address',
    hours: 'Opening hours',
    phoneEmail: 'Phone and email',
    gettingHere: 'Getting here',
    travel: 'Tram 13 to Skovveien, a three-minute walk. Street parking nearby.',
    openMap: 'Open in maps',
    map: {
      title: 'Map showing the clinic',
      show: 'Show map',
      note: 'The map is loaded from Google Maps when you tap the button.',
    },
    bookingHeading: 'Booking',
    bookingBody:
      'Appointments are booked online. The form below is for general questions and is not suitable for medical information.',
    form: {
      heading: 'Send us a question',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      send: 'Send message',
      sent: 'Thank you. We have your message and will reply within two working days.',
    },
  },

  hours: ['Monday–Thursday 10–18', 'Friday 10–16', 'Saturday–Sunday closed'],

  openStatus: {
    openUntil: (time) => `Open now, until ${time}`,
    opensToday: (time) => `Closed now, opens today at ${time}`,
    opensTomorrow: (time) => `Closed now, opens tomorrow at ${time}`,
    opensOn: (day, time) => `Closed now, opens ${day} at ${time}`,
    closed: 'Closed now',
    dayNames: ['', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  },

  footer: { visit: 'Visit', contact: 'Contact', orgNo: 'Org. no.', privacy: 'Privacy' },

  notFound: {
    title: 'Page not found',
    body: 'The page may have moved. Our treatments and booking are a tap away.',
    home: 'Go to the home page',
  },

  categories: {
    consultations: { name: 'Consultations' },
    'injection-treatments': { name: 'Injection treatments' },
    'laser-treatments': { name: 'Laser treatments' },
    'skin-treatments': { name: 'Skin treatments' },
    prp: { name: 'PRP' },
    'medical-treatments': { name: 'Medical treatments' },
  },

  treatments: {
    consultation: {
      name: 'Consultation',
      description:
        'A conversation about what you want to achieve and an assessment of what suits you. Required before your first medical wrinkle treatment.',
    },
    'skin-analysis': {
      name: 'Skin analysis',
      description: 'A detailed look at your skin, with advice on treatments and skincare.',
    },
    'wrinkles-1': {
      name: 'Wrinkle treatment, 1 area',
      description: 'Softens lines on the forehead, between the brows or around the eyes. Choose one area.',
    },
    'wrinkles-3': {
      name: 'Wrinkle treatment, 3 areas',
      description: 'Forehead, frown lines and crow’s feet treated together for a balanced result.',
    },
    'lip-filler': {
      name: 'Lip filler',
      description: 'Volume, shape and hydration for the lips, with a natural result.',
    },
    'facial-filler': {
      name: 'Facial filler',
      description: 'Contour and balance for the cheeks, chin, jawline or under the eyes.',
    },
    'skin-booster': {
      name: 'Skin booster',
      description: 'Deep hydration for firmer, more radiant skin.',
    },
    'laser-pigment': {
      name: 'Pigmentation',
      description: 'Laser treatment that fades sun spots and uneven pigmentation.',
    },
    'laser-vessels': {
      name: 'Redness and visible vessels',
      description: 'Reduces redness, rosacea and small visible blood vessels.',
    },
    'laser-resurfacing': {
      name: 'Laser skin renewal',
      description: 'Improves texture, fine lines and pores with minimal downtime.',
    },
    'chemical-peel': {
      name: 'Chemical peel',
      description: 'Evens out skin tone and texture. The type of peel is chosen for your skin.',
    },
    microneedling: {
      name: 'Microneedling',
      description: 'Stimulates collagen to improve texture, fine lines, pores and scarring.',
    },
    'acne-scars': {
      name: 'Acne scars',
      description: 'A course of treatment to smooth acne scarring and improve skin texture.',
    },
    combination: {
      name: 'Combination treatments',
      description: 'Microneedling, peel and skin booster combined for a complete skin renewal.',
    },
    'prp-face': {
      name: 'PRP face',
      description: 'Uses your own blood plasma to stimulate renewal and give the skin a fresh glow.',
    },
    'prp-under-eyes': {
      name: 'PRP under the eyes',
      description: 'Brightens dark circles and fine lines under the eyes.',
    },
    'prp-hair': {
      name: 'PRP hair',
      description: 'Stimulates hair growth and strengthens thinning hair.',
    },
    sweating: {
      name: 'Excessive sweating',
      description: 'Reduces sweating in the underarms, hands or feet.',
    },
    masseter: {
      name: 'Jaw tension (masseter)',
      description: 'Relieves teeth grinding and jaw tension, and can slim the jawline.',
    },
  },
}
