/**
 * The treatment catalogue: everything about a treatment that does not depend
 * on language. Names live in `src/content/{nb,en}.ts`, keyed by the ids below,
 * so a price or duration is only ever changed in one place.
 *
 * The list, prices and durations are the clinic's own treatment menu
 * (December 2026), in the clinic's order.
 */

/** Categories in the order they are listed on the site. */
export const CATEGORY_IDS = [
  'consultations',
  'fillers',
  'wrinkle-treatment',
  'medical-injections',
  'biostimulators',
  'mesotherapy',
  'microneedling',
  'peels',
  'prp',
  'acne-scars',
] as const

export type CategoryId = (typeof CATEGORY_IDS)[number]

/**
 * Medibook category ids (`data-kategori`), where known. A category with one
 * opens Medibook on that category; see `bookingUrl()` in `clinic.ts`.
 *
 * TODO: fill in from Medibook once the clinic's online booking is live.
 */
export const CATEGORY_MEDIBOOK_IDS: Partial<Record<CategoryId, number>> = {}

export interface TreatmentData {
  id: string
  category: CategoryId
  /** Price in whole NOK. 0 is shown as free. */
  price: number
  /** The price is a starting point, shown as "from …". */
  priceFrom?: boolean
  /** Minutes, or a [shortest, longest] range such as 30–40 min. */
  minutes: number | readonly [number, number]
  /**
   * The treatment's Medibook id (`data-behandling`), if known. With it the
   * Book button opens Medibook on this treatment; without it, on the start.
   *
   * TODO: fill in from Medibook once the clinic's online booking is live.
   */
  medibookId?: number
}

export const TREATMENTS = [
  // 1. Konsultasjoner
  { id: 'consultation-hair-loss', category: 'consultations', price: 1700, minutes: 40 },
  { id: 'consultation-menopause', category: 'consultations', price: 1700, minutes: 40 },
  { id: 'consultation-primary', category: 'consultations', price: 200, minutes: 15 },
  { id: 'consultation-skincare', category: 'consultations', price: 750, minutes: 20 },
  { id: 'consultation-weight-loss', category: 'consultations', price: 1700, minutes: 40 },
  { id: 'check-up-injectables', category: 'consultations', price: 0, minutes: 15 },
  { id: 'follow-up-weight-hair-hormones', category: 'consultations', price: 750, minutes: 20 },

  // 2. Fillerbehandling
  { id: 'facial-filler-1ml', category: 'fillers', price: 2996, minutes: 30 },
  { id: 'facial-filler-2ml', category: 'fillers', price: 5000, minutes: 30 },
  { id: 'facial-filler-3ml', category: 'fillers', price: 8000, minutes: 40 },
  { id: 'lip-filler-05ml', category: 'fillers', price: 2200, minutes: 30 },
  { id: 'lip-filler-07ml', category: 'fillers', price: 2800, minutes: 30 },
  { id: 'lip-filler-1ml', category: 'fillers', price: 3800, minutes: 30 },

  // 3. Rynkebehandling
  { id: 'wrinkles-1-area', category: 'wrinkle-treatment', price: 2300, minutes: 20 },
  { id: 'wrinkles-2-areas', category: 'wrinkle-treatment', price: 3900, minutes: 20 },
  { id: 'wrinkles-3-areas', category: 'wrinkle-treatment', price: 4900, minutes: 20 },
  { id: 'fox-eyes', category: 'wrinkle-treatment', price: 4000, minutes: 20 },
  { id: 'full-face', category: 'wrinkle-treatment', price: 7000, minutes: 40 },
  { id: 'mini-areas', category: 'wrinkle-treatment', price: 1200, minutes: 20 },
  { id: 'nefertiti-lift', category: 'wrinkle-treatment', price: 4500, minutes: 30 },

  // 4. Medisinske injeksjoner
  { id: 'sweating-underarms', category: 'medical-injections', price: 4000, minutes: 30 },
  { id: 'sweating-feet', category: 'medical-injections', price: 4500, minutes: 30 },
  { id: 'masseter', category: 'medical-injections', price: 3500, minutes: 20 },
  { id: 'migraine', category: 'medical-injections', price: 5000, minutes: 30 },
  { id: 'trap-tox', category: 'medical-injections', price: 4000, minutes: 20 },
  { id: 'sweating-hands', category: 'medical-injections', price: 4500, minutes: 30 },

  // 5. Biostimulerende behandlinger
  { id: 'jalupro-super-hydro', category: 'biostimulators', price: 3500, minutes: 30 },
  { id: 'juvelook', category: 'biostimulators', price: 6000, minutes: 30 },
  { id: 'profhilo-structura', category: 'biostimulators', price: 4500, minutes: 30 },
  { id: 'radiesse', category: 'biostimulators', price: 4500, minutes: 30 },
  { id: 'sculptra', category: 'biostimulators', price: 4500, minutes: 30 },

  // 6. Mesoterapi
  { id: 'jalupro-classic', category: 'mesotherapy', price: 2500, minutes: 30 },
  { id: 'jalupro-hmw', category: 'mesotherapy', price: 2500, minutes: 30 },
  { id: 'nctf-135-ha-face', category: 'mesotherapy', price: 3000, minutes: 30 },
  { id: 'pdrn-face', category: 'mesotherapy', price: 3500, minutes: 30 },
  { id: 'pdrn-eyes', category: 'mesotherapy', price: 2500, minutes: 30 },
  { id: 'rrs-ha-eyes', category: 'mesotherapy', price: 2500, minutes: 30 },
  { id: 'suisselle-skinbooster', category: 'mesotherapy', price: 2500, minutes: 30 },

  // 7. Microneedling
  { id: 'microneedling-add-on', category: 'microneedling', price: 1000, minutes: 15 },
  { id: 'microneedling-biorepeel-face-neck', category: 'microneedling', price: 4500, minutes: 40 },
  { id: 'microneedling-profhilo', category: 'microneedling', price: 4500, minutes: 30 },
  { id: 'microneedling-prp-face', category: 'microneedling', price: 4500, minutes: 40 },
  { id: 'microneedling-prp-face-neck', category: 'microneedling', price: 5000, minutes: 40 },
  { id: 'microneedling-skinbooster', category: 'microneedling', price: 3500, minutes: 20 },

  // 8. Peeling
  { id: 'biorepeel-face', category: 'peels', price: 2500, minutes: 30 },
  { id: 'biorepeel-face-neck', category: 'peels', price: 3000, minutes: 30 },
  { id: 'retinol-peel-face', category: 'peels', price: 1500, minutes: 20 },
  { id: 'retinol-peel-face-neck', category: 'peels', price: 2000, minutes: 30 },

  // 9. PRP
  { id: 'prp-hair-loss-1', category: 'prp', price: 3500, minutes: 30 },
  { id: 'prp-face', category: 'prp', price: 3500, minutes: 30 },
  { id: 'prp-eye-area', category: 'prp', price: 3500, minutes: 30 },
  { id: 'prp-hair-loss-3', category: 'prp', price: 9000, minutes: 30 },

  // 10. Behandling av aknearr
  { id: 'acne-scars-microneedling-biorepeel', category: 'acne-scars', price: 3500, minutes: 30 },
  { id: 'subcision', category: 'acne-scars', price: 3000, minutes: 30 },
] as const satisfies readonly TreatmentData[]

export type TreatmentId = (typeof TREATMENTS)[number]['id']
export type Treatment = TreatmentData & { id: TreatmentId }

export function treatmentsIn(category: CategoryId): Treatment[] {
  return TREATMENTS.filter((treatment) => treatment.category === category)
}
