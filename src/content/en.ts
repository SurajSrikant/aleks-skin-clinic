import type { SiteContent } from './types'

/**
 * English. PLACEHOLDER copy throughout until the clinic supplies its own text.
 * Prescription medicines must not be named (no brand names such as Botox).
 */
export const en: SiteContent = {
  meta: {
    title: 'Skin Collective — Aesthetic medicine in Oslo',
    description:
      'Fillers, wrinkle treatment, skin treatments and PRP in Oslo. See prices and book a consultation online.',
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
    free: 'Free',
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
      'Choose a treatment and time below, then confirm with Medibook. The form further down is for general questions and is not suitable for medical information.',
    openBooking: 'Open booking in a new tab',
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
    fillers: { name: 'Filler treatments' },
    'wrinkle-treatment': { name: 'Wrinkle treatment' },
    'medical-injections': { name: 'Medical injections' },
    biostimulators: { name: 'Biostimulating treatments' },
    mesotherapy: { name: 'Mesotherapy' },
    microneedling: { name: 'Microneedling' },
    peels: { name: 'Peels' },
    prp: { name: 'PRP' },
    'acne-scars': { name: 'Acne scar treatment' },
  },

  // Translated from the clinic's Norwegian treatment menu. A treatment can be
  // given a `description`; its row then shows "Read more".
  treatments: {
    'consultation-hair-loss': { name: 'Hair loss consultation' },
    'consultation-menopause': { name: 'Menopause consultation' },
    'consultation-primary': { name: 'Initial consultation' },
    'consultation-skincare': { name: 'Skincare consultation' },
    'consultation-weight-loss': { name: 'Weight loss consultation' },
    'check-up-injectables': { name: 'Check-up: wrinkle treatment/fillers' },
    'follow-up-weight-hair-hormones': { name: 'Follow-up: weight/hair loss/hormones' },

    'facial-filler-1ml': { name: 'Facial filler 1 ml' },
    'facial-filler-2ml': { name: 'Facial filler 2 ml' },
    'facial-filler-3ml': { name: 'Facial filler 3 ml' },
    'lip-filler-05ml': { name: 'Lip filler 0.5 ml' },
    'lip-filler-07ml': { name: 'Lip filler 0.7 ml' },
    'lip-filler-1ml': { name: 'Lip filler 1 ml' },

    'wrinkles-1-area': { name: '1 area' },
    'wrinkles-2-areas': { name: '2 areas' },
    'wrinkles-3-areas': { name: '3 areas' },
    'fox-eyes': { name: 'Fox eyes' },
    'full-face': { name: 'Full face' },
    'mini-areas': { name: 'Mini areas' },
    'nefertiti-lift': { name: 'Nefertiti lift' },

    'sweating-underarms': { name: 'Excessive sweating: underarms' },
    'sweating-feet': { name: 'Excessive sweating: feet' },
    masseter: { name: 'Masseter/teeth grinding' },
    migraine: { name: 'Migraine treatment' },
    'trap-tox': { name: 'Trap tox' },
    'sweating-hands': { name: 'Excessive sweating: hands' },

    'jalupro-super-hydro': { name: 'Jalupro Super Hydro' },
    juvelook: { name: 'Juvelook' },
    'profhilo-structura': { name: 'Profhilo Structura' },
    radiesse: { name: 'Radiesse' },
    sculptra: { name: 'Sculptra' },

    'jalupro-classic': { name: 'Jalupro Classic' },
    'jalupro-hmw': { name: 'Jalupro HMW' },
    'nctf-135-ha-face': { name: 'NCTF 135 HA face' },
    'pdrn-face': { name: 'PDRN (Vitaran) face' },
    'pdrn-eyes': { name: 'PDRN (Vitaran) eyes' },
    'rrs-ha-eyes': { name: 'RRS HA Eyes' },
    'suisselle-skinbooster': { name: 'Suisselle skin booster' },

    'microneedling-add-on': { name: 'Add-on: microneedling' },
    'microneedling-biorepeel-face-neck': { name: 'Microneedling + BioRePeel face and neck' },
    'microneedling-profhilo': { name: 'Microneedling + Profhilo' },
    'microneedling-prp-face': { name: 'Microneedling + PRP face' },
    'microneedling-prp-face-neck': { name: 'Microneedling + PRP face and neck' },
    'microneedling-skinbooster': { name: 'Microneedling with skin booster' },

    'biorepeel-face': { name: 'BioRePeel face' },
    'biorepeel-face-neck': { name: 'BioRePeel face + neck' },
    'retinol-peel-face': { name: 'Retinol peel face' },
    'retinol-peel-face-neck': { name: 'Retinol peel face + neck' },

    'prp-hair-loss-1': { name: 'PRP for hair loss, 1 session' },
    'prp-face': { name: 'PRP face' },
    'prp-eye-area': { name: 'PRP eye area' },
    'prp-hair-loss-3': { name: 'PRP for hair loss, 3 sessions' },

    'acne-scars-microneedling-biorepeel': { name: 'Microneedling + BioRePeel face' },
    subcision: { name: 'Subcision' },
  },
}
