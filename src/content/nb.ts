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
      'Injeksjons-, laser-, hud- og PRP-behandlinger i Oslo. Se priser og bestill konsultasjon på nett.',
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
    book: 'Bestill time',
    bookTreatment: (name) => `Bestill ${name}`,
    from: 'fra',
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
      'Timer bestilles på nett. Skjemaet under er for generelle spørsmål og passer ikke for medisinske opplysninger.',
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
    'injection-treatments': { name: 'Injeksjonsbehandlinger' },
    'laser-treatments': { name: 'Laserbehandlinger' },
    'skin-treatments': { name: 'Hudbehandlinger' },
    prp: { name: 'PRP' },
    'medical-treatments': { name: 'Medisinske behandlinger' },
  },

  treatments: {
    consultation: {
      name: 'Konsultasjon',
      description:
        'En samtale om hva du ønsker å oppnå og en vurdering av hva som passer for deg. Påkrevd før første medisinske rynkebehandling.',
    },
    'skin-analysis': {
      name: 'Hudanalyse',
      description: 'En grundig gjennomgang av huden din, med råd om behandling og hudpleie.',
    },
    'wrinkles-1': {
      name: 'Rynkebehandling, 1 område',
      description: 'Myker opp linjer i pannen, mellom brynene eller rundt øynene. Velg ett område.',
    },
    'wrinkles-3': {
      name: 'Rynkebehandling, 3 områder',
      description: 'Panne, sinnarynke og smilerynker behandlet samlet for et balansert resultat.',
    },
    'lip-filler': {
      name: 'Leppefiller',
      description: 'Volum, form og fukt for leppene, med et naturlig resultat.',
    },
    'facial-filler': {
      name: 'Ansiktsfiller',
      description: 'Kontur og balanse for kinn, hake, kjevelinje eller under øynene.',
    },
    'skin-booster': {
      name: 'Skinbooster',
      description: 'Dyp fuktighet for fastere og mer strålende hud.',
    },
    'laser-pigment': {
      name: 'Pigmentflekker',
      description: 'Laserbehandling som bleker solskader og ujevn pigmentering.',
    },
    'laser-vessels': {
      name: 'Rødhet og synlige blodkar',
      description: 'Reduserer rødhet, rosacea og små synlige blodkar.',
    },
    'laser-resurfacing': {
      name: 'Laser hudfornyelse',
      description: 'Forbedrer tekstur, fine linjer og porer med minimal nedetid.',
    },
    'chemical-peel': {
      name: 'Kjemisk peeling',
      description: 'Jevner ut hudtone og tekstur. Typen peeling velges ut fra huden din.',
    },
    microneedling: {
      name: 'Microneedling',
      description: 'Stimulerer kollagen for bedre tekstur, færre fine linjer, porer og arr.',
    },
    'acne-scars': {
      name: 'Aknearr',
      description: 'En behandlingskur som glatter ut aknearr og forbedrer hudens tekstur.',
    },
    combination: {
      name: 'Kombinasjonsbehandlinger',
      description: 'Microneedling, peeling og skinbooster kombinert for en helhetlig hudfornyelse.',
    },
    'prp-face': {
      name: 'PRP ansikt',
      description: 'Bruker ditt eget blodplasma til å stimulere fornyelse og gi huden en frisk glød.',
    },
    'prp-under-eyes': {
      name: 'PRP under øynene',
      description: 'Lysner mørke ringer og fine linjer under øynene.',
    },
    'prp-hair': {
      name: 'PRP hår',
      description: 'Stimulerer hårvekst og styrker tynt hår.',
    },
    sweating: {
      name: 'Svettebehandling',
      description: 'Reduserer svette i armhuler, hender eller føtter.',
    },
    masseter: {
      name: 'Tanngnissing (masseter)',
      description: 'Demper tanngnissing og kjevespenning, og kan gi en slankere kjevelinje.',
    },
  },
}
