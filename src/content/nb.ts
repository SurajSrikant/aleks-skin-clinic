import type { SiteContent } from './types'

/**
 * Norsk bokmål — the site's default language. PLACEHOLDER copy throughout
 * until the clinic supplies its own text. Reseptbelagte legemidler skal ikke
 * nevnes ved navn (ingen merkenavn som Botox).
 */
export const nb: SiteContent = {
  meta: {
    title: 'Skin Collective — Estetisk medisin i Oslo',
    description:
      'Filler, rynkebehandling, hudbehandlinger og PRP i Oslo. Se priser og bestill konsultasjon på nett.',
  },

  nav: {
    home: 'Hjem',
    treatments: 'Behandlinger',
    about: 'Om oss',
    contact: 'Kontakt',
    book: 'Bestill time',
    menu: 'Meny',
    close: 'Lukk',
    language: 'Språk',
    skip: 'Gå til innholdet',
  },

  common: {
    book: 'Bestill',
    bookTreatment: (name) => `Bestill ${name}`,
    from: 'fra',
    free: 'Gratis',
    duration: 'Varighet',
    price: 'Pris',
    minutes: (minutes) =>
      typeof minutes === 'number' ? `${minutes} min` : `${minutes[0]}–${minutes[1]} min`,
    readMore: 'Les mer',
    readLess: 'Vis mindre',
    opensInNewTab: 'åpnes i ny fane',
  },

  home: {
    heroAlt: '',
    title: 'Estetisk medisin',
    bookConsultation: 'Bestill konsultasjon',
    treatmentsHeading: 'Våre behandlinger',
    teamHeading: 'Møt vårt team',
    teamPhotoAlt: 'Teamet hos Skin Collective',
    team: [
      {
        name: 'Fornavn Etternavn',
        role: 'Lege',
        bio: 'En kort presentasjon: bakgrunn, erfaring og hva hen liker med jobben.',
      },
      {
        name: 'Fornavn Etternavn',
        role: 'Sykepleier',
        bio: 'En kort presentasjon: bakgrunn, erfaring og hva hen liker med jobben.',
      },
      {
        name: 'Fornavn Etternavn',
        role: 'Hudterapeut',
        bio: 'En kort presentasjon: bakgrunn, erfaring og hva hen liker med jobben.',
      },
    ],
  },

  treatmentsPage: {
    title: 'Behandlinger',
    intro: 'Trykk på en kategori for å se behandlingene. Prisene inkluderer behandling og kontroll.',
  },

  about: {
    title: 'Om oss',
    lead: 'Skin Collective er en liten estetisk klinikk i Oslo, med fokus på naturlige resultater og ærlige råd.',
    body: [
      'Vi startet klinikken for å tilby den behandlingen vi selv ville ønsket: uten hastverk, grundig vurdert og aldri mer enn du trenger. Alle behandlinger utføres av autorisert helsepersonell, og vi sier alltid ærlig ifra dersom vi mener en behandling ikke passer for deg.',
    ],
    facts: [
      { value: '10+ år', label: 'Erfaring' },
      { value: '2', label: 'Behandlere' },
      { value: '1 000+', label: 'Fornøyde kunder' },
    ],
    seeTreatments: 'Se behandlinger og priser',
    approachHeading: 'Slik jobber vi',
    approach: [
      {
        title: 'Vurdering først',
        body: 'Nye kunder starter med en konsultasjon, slik at vi kan bli enige om en plan sammen.',
      },
      {
        title: 'Naturlige resultater',
        body: 'Vi gjør heller litt mindre og bygger opp, enn for mye på én gang.',
      },
      {
        title: 'Oppfølging',
        body: 'Vi følger deg opp etter behandlingen og er tilgjengelige hvis du har spørsmål.',
      },
    ],
  },

  contact: {
    title: 'Kontakt',
    address: 'Adresse',
    hours: 'Åpningstider',
    phoneEmail: 'Telefon og e-post',
    gettingHere: 'Slik finner du oss',
    travel: 'Trikk 13 til Skovveien, tre minutters gange. Gateparkering i nærheten.',
    openMap: 'Åpne i kart',
    map: {
      title: 'Kart som viser klinikken',
      show: 'Vis kart',
      note: 'Kartet hentes fra Google Maps når du trykker på knappen.',
    },
    bookingHeading: 'Timebestilling',
    bookingBody:
      'Velg behandling og tidspunkt under, og fullfør bestillingen hos Medibook. Skjemaet nederst er for generelle spørsmål og passer ikke for medisinske opplysninger.',
    openBooking: 'Åpne timebestillingen i ny fane',
    form: {
      heading: 'Send oss et spørsmål',
      name: 'Navn',
      email: 'E-post',
      message: 'Melding',
      send: 'Send melding',
      sent: 'Takk! Vi har mottatt meldingen din og svarer innen to virkedager.',
    },
  },

  hours: ['Mandag–torsdag 10–18', 'Fredag 10–16', 'Lørdag–søndag stengt'],

  openStatus: {
    openUntil: (time) => `Åpent nå, til kl. ${time}`,
    opensToday: (time) => `Stengt nå, åpner i dag kl. ${time}`,
    opensTomorrow: (time) => `Stengt nå, åpner i morgen kl. ${time}`,
    opensOn: (day, time) => `Stengt nå, åpner ${day} kl. ${time}`,
    closed: 'Stengt nå',
    dayNames: ['', 'mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag', 'lørdag', 'søndag'],
  },

  footer: { visit: 'Besøk', contact: 'Kontakt', orgNo: 'Org.nr.', privacy: 'Personvern' },

  notFound: {
    title: 'Fant ikke siden',
    body: 'Siden kan ha blitt flyttet. Behandlinger og timebestilling er bare et trykk unna.',
    home: 'Gå til forsiden',
  },

  categories: {
    consultations: { name: 'Konsultasjoner' },
    fillers: { name: 'Fillerbehandling' },
    'wrinkle-treatment': { name: 'Rynkebehandling' },
    'medical-injections': { name: 'Medisinske injeksjoner' },
    biostimulators: { name: 'Biostimulerende behandlinger' },
    mesotherapy: { name: 'Mesoterapi' },
    microneedling: { name: 'Microneedling' },
    peels: { name: 'Peeling' },
    prp: { name: 'PRP' },
    'acne-scars': { name: 'Behandling av aknearr' },
  },

  // Navn som i klinikkens behandlingsmeny. Beskrivelser kan legges til per
  // behandling (`description`); da vises «Les mer» i raden.
  treatments: {
    'consultation-hair-loss': { name: 'Konsultasjon hårtap' },
    'consultation-menopause': { name: 'Konsultasjon overgangsalder' },
    'consultation-primary': { name: 'Konsultasjon primær' },
    'consultation-skincare': { name: 'Konsultasjon hudpleie' },
    'consultation-weight-loss': { name: 'Konsultasjon vektnedgang' },
    // Klinikken skrev «Kontroll botox/fillere»; reseptbelagte legemidler kan ikke nevnes ved navn.
    'check-up-injectables': { name: 'Kontroll rynkebehandling/fillere' },
    'follow-up-weight-hair-hormones': { name: 'Oppfølging vekt/hårtap/hormoner' },

    'facial-filler-1ml': { name: 'Filler ansikt 1 ml' },
    'facial-filler-2ml': { name: 'Filler ansikt 2 ml' },
    'facial-filler-3ml': { name: 'Filler ansikt 3 ml' },
    'lip-filler-05ml': { name: 'Leppefiller 0,5 ml' },
    'lip-filler-07ml': { name: 'Leppefiller 0,7 ml' },
    'lip-filler-1ml': { name: 'Leppefiller 1 ml' },

    'wrinkles-1-area': { name: '1 område' },
    'wrinkles-2-areas': { name: '2 områder' },
    'wrinkles-3-areas': { name: '3 områder' },
    'fox-eyes': { name: 'Fox eyes' },
    'full-face': { name: 'Full face' },
    'mini-areas': { name: 'Miniområder' },
    'nefertiti-lift': { name: 'Nefertiti-løft' },

    'sweating-underarms': { name: 'Svettebehandling armhuler' },
    'sweating-feet': { name: 'Svettebehandling føtter' },
    masseter: { name: 'Masseter/tanngnissing' },
    migraine: { name: 'Migrenebehandling' },
    'trap-tox': { name: 'Trap tox' },
    'sweating-hands': { name: 'Svettebehandling hender' },

    'jalupro-super-hydro': { name: 'Jalupro Super Hydro' },
    juvelook: { name: 'Juvelook' },
    'profhilo-structura': { name: 'Profhilo Structura' },
    radiesse: { name: 'Radiesse' },
    sculptra: { name: 'Sculptra' },

    'jalupro-classic': { name: 'Jalupro Classic' },
    'jalupro-hmw': { name: 'Jalupro HMW' },
    'nctf-135-ha-face': { name: 'NCTF 135 HA ansikt' },
    'pdrn-face': { name: 'PDRN (Vitaran) ansikt' },
    'pdrn-eyes': { name: 'PDRN (Vitaran) eyes' },
    'rrs-ha-eyes': { name: 'RRS HA Eyes' },
    'suisselle-skinbooster': { name: 'Suisselle skinbooster' },

    'microneedling-add-on': { name: 'Tillegg – microneedling' },
    'microneedling-biorepeel-face-neck': { name: 'Microneedling + BioRePeel ansikt og hals' },
    'microneedling-profhilo': { name: 'Microneedling + Profhilo' },
    'microneedling-prp-face': { name: 'Microneedling + PRP ansikt' },
    'microneedling-prp-face-neck': { name: 'Microneedling + PRP ansikt og hals' },
    'microneedling-skinbooster': { name: 'Microneedling med skinbooster' },

    'biorepeel-face': { name: 'BioRePeel ansikt' },
    'biorepeel-face-neck': { name: 'BioRePeel ansikt + hals' },
    'retinol-peel-face': { name: 'Retinol peel ansikt' },
    'retinol-peel-face-neck': { name: 'Retinol peel ansikt + hals' },

    'prp-hair-loss-1': { name: 'PRP mot hårtap, 1 behandling' },
    'prp-face': { name: 'PRP ansikt' },
    'prp-eye-area': { name: 'PRP øyeområde' },
    'prp-hair-loss-3': { name: 'PRP mot hårtap, 3 behandlinger' },

    'acne-scars-microneedling-biorepeel': { name: 'Microneedling + BioRePeel ansikt' },
    subcision: { name: 'Subcision' },
  },
}
