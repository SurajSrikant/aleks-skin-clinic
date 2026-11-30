import type { MediaKey } from './media'

/**
 * The treatment catalogue: everything about a treatment that does not depend
 * on language. Names and descriptions live in `src/content/{nb,en}.ts`, keyed
 * by the ids below, so a price or duration is only ever changed in one place.
 *
 * PLACEHOLDER: the treatments, prices, durations and photographs are
 * stand-ins until the clinic sends its own list. The skin treatments follow
 * the client's reference image.
 */

/** Categories in the order they are listed on the site. */
export const CATEGORY_IDS = [
  'consultations',
  'injection-treatments',
  'laser-treatments',
  'skin-treatments',
  'prp',
  'medical-treatments',
] as const

export type CategoryId = (typeof CATEGORY_IDS)[number]

export interface TreatmentData {
  id: string
  category: CategoryId
  /** Price in whole NOK. */
  price: number
  /** The price is a starting point, shown as "from …". */
  priceFrom?: boolean
  /** Minutes, or a [shortest, longest] range such as 30–40 min. */
  minutes: number | readonly [number, number]
  /** Thumbnail in the treatment list; without one a plain tile holds the space. */
  image?: MediaKey
  /**
   * A Medibook link straight to this treatment, if Medibook offers one.
   * Without it the Book button opens the general booking page.
   */
  bookingUrl?: string
}

export const TREATMENTS = [
  // Konsultasjoner
  { id: 'consultation', category: 'consultations', price: 500, minutes: 30, image: 'consultation-hands' },
  { id: 'skin-analysis', category: 'consultations', price: 300, minutes: 30, image: 'cream-swatch' },

  // Injeksjonsbehandlinger
  { id: 'wrinkles-1', category: 'injection-treatments', price: 2400, priceFrom: true, minutes: 30, image: 'injection-forehead' },
  { id: 'wrinkles-3', category: 'injection-treatments', price: 4200, priceFrom: true, minutes: 45, image: 'injection-forehead' },
  { id: 'lip-filler', category: 'injection-treatments', price: 3900, priceFrom: true, minutes: 45, image: 'injection-lips' },
  { id: 'facial-filler', category: 'injection-treatments', price: 4500, priceFrom: true, minutes: 45, image: 'portrait-glow' },
  { id: 'skin-booster', category: 'injection-treatments', price: 3200, priceFrom: true, minutes: 45, image: 'skin-dewy' },

  // Laserbehandlinger
  { id: 'laser-pigment', category: 'laser-treatments', price: 2500, priceFrom: true, minutes: 30, image: 'peel-application' },
  { id: 'laser-vessels', category: 'laser-treatments', price: 2500, priceFrom: true, minutes: 30, image: 'skin-dewy' },
  { id: 'laser-resurfacing', category: 'laser-treatments', price: 3500, priceFrom: true, minutes: [45, 60], image: 'portrait-calm' },

  // Hudbehandlinger — as in the client's reference image
  { id: 'chemical-peel', category: 'skin-treatments', price: 2500, priceFrom: true, minutes: 30, image: 'peel-application' },
  { id: 'microneedling', category: 'skin-treatments', price: 3500, priceFrom: true, minutes: 30, image: 'microneedling' },
  { id: 'acne-scars', category: 'skin-treatments', price: 3000, priceFrom: true, minutes: 30, image: 'skin-dewy' },
  { id: 'combination', category: 'skin-treatments', price: 4500, priceFrom: true, minutes: [30, 40], image: 'portrait-calm' },

  // PRP
  { id: 'prp-face', category: 'prp', price: 3500, priceFrom: true, minutes: 60, image: 'portrait-glow' },
  { id: 'prp-under-eyes', category: 'prp', price: 3000, priceFrom: true, minutes: 45, image: 'portrait-calm' },
  { id: 'prp-hair', category: 'prp', price: 3500, priceFrom: true, minutes: 60, image: 'consultation-hands' },

  // Medisinske behandlinger
  { id: 'sweating', category: 'medical-treatments', price: 5000, priceFrom: true, minutes: 45, image: 'body-device' },
  { id: 'masseter', category: 'medical-treatments', price: 4000, priceFrom: true, minutes: 30, image: 'injection-forehead' },
] as const satisfies readonly TreatmentData[]

export type TreatmentId = (typeof TREATMENTS)[number]['id']
export type Treatment = TreatmentData & { id: TreatmentId }

export function treatmentsIn(category: CategoryId): Treatment[] {
  return TREATMENTS.filter((treatment) => treatment.category === category)
}

/** The consultation, which the home page's main button books. */
export const CONSULTATION: Treatment = TREATMENTS[0]
