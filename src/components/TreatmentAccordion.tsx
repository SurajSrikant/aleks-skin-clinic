import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { BookingButton } from './BookingButton'
import { CATEGORY_IDS, treatmentsIn } from '../data/catalogue'
import type { CategoryId, Treatment } from '../data/catalogue'
import { bookingUrl } from '../data/clinic'
import { formatPrice, useLanguage } from '../i18n/language'

/** Heading level for the category names; treatment names sit one below. */
type Level = 'h2' | 'h3'

function isCategory(value: string): value is CategoryId {
  return (CATEGORY_IDS as readonly string[]).includes(value)
}

function PlusMinus({ open }: { open: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" fill="none" strokeWidth="1.5" className="size-5 shrink-0 stroke-current">
      <path d="M3 10h14" />
      {!open && <path d="M10 3v14" />}
    </svg>
  )
}

/**
 * One bookable row: the name, duration and price, and Book on the right. A
 * treatment with a description also gets "Read more", which opens it in the row.
 */
function TreatmentRow({ treatment, level }: { treatment: Treatment; level: Level }) {
  const { lang, t } = useLanguage()
  const [expanded, setExpanded] = useState(false)
  const text = t.treatments[treatment.id]
  const price =
    treatment.price === 0
      ? t.common.free
      : `${treatment.priceFrom ? `${t.common.from} ` : ''}${formatPrice(lang, treatment.price)}`
  const descriptionId = `about-${treatment.id}`
  const Name = level === 'h2' ? 'h3' : 'h4'
  // Some names only make sense under their category ("1 område"), so the
  // Book button names both.
  const fullName = `${t.categories[treatment.category].name} – ${text.name}`

  return (
    <li
      data-ui className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 border-t border-nude-deep py-4 first:border-t-0"
    >
      <div>
        <Name className="font-display text-statement leading-tight font-semibold">{text.name}</Name>
        {/* A gap rather than a dot between the two, so a wrap leaves nothing dangling. */}
        <p className="mt-1 flex flex-wrap gap-x-4 text-small text-brown-soft">
          <span className="whitespace-nowrap">
            {t.common.duration}: {t.common.minutes(treatment.minutes)}
          </span>
          <span className="whitespace-nowrap">
            {t.common.price}: {price}
          </span>
        </p>
        {text.description && (
          <>
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              aria-expanded={expanded}
              aria-controls={descriptionId}
              className="link tap mt-2 cursor-pointer text-small font-medium [--tap:8px] sm:mt-1"
            >
              {expanded ? t.common.readLess : t.common.readMore}
            </button>
            <p id={descriptionId} hidden={!expanded} className="mt-2 max-w-[56ch] text-small">
              {text.description}
            </p>
          </>
        )}
      </div>

      <BookingButton
        href={bookingUrl({ service: treatment.medibookId })}
        ariaLabel={t.common.bookTreatment(fullName)}
        className="px-4 sm:px-5"
      >
        {t.common.book}
      </BookingButton>
    </li>
  )
}

/**
 * Every treatment, grouped by category. Tapping a category opens it in place
 * on a lighter ground; several can be open at once. A link to
 * `/treatments#<category>` arrives with that category already open.
 */
export function TreatmentAccordion({ level = 'h2' }: { level?: Level }) {
  const { t } = useLanguage()
  const { hash } = useLocation()
  const target = decodeURIComponent(hash.slice(1))
  const Heading = level

  const [open, setOpen] = useState<Set<CategoryId>>(
    () => new Set(isCategory(target) ? [target] : []),
  )

  // A category link while already on the page: open that category too.
  const [seenTarget, setSeenTarget] = useState(target)
  if (target !== seenTarget) {
    setSeenTarget(target)
    if (isCategory(target)) setOpen((current) => new Set(current).add(target))
  }

  // Bring the linked category into view once it is open.
  useEffect(() => {
    if (isCategory(target)) document.getElementById(target)?.scrollIntoView({ block: 'start' })
  }, [target])

  const toggle = (id: CategoryId) =>
    setOpen((current) => {
      const next = new Set(current)
      if (!next.delete(id)) next.add(id)
      return next
    })

  return (
    <ul data-ui className="border-b border-nude-deep">
      {CATEGORY_IDS.map((id) => {
        const isOpen = open.has(id)

        return (
          <li
            key={id}
            id={id}
            data-ui
            className={`border-t border-nude-deep px-3 sm:px-5 ${isOpen ? 'bg-blush' : ''}`}
          >
            <Heading>
              <button
                type="button"
                onClick={() => toggle(id)}
                aria-expanded={isOpen}
                aria-controls={`panel-${id}`}
                className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-6 py-3 text-left font-display text-statement font-semibold"
              >
                {t.categories[id].name}
                <PlusMinus open={isOpen} />
              </button>
            </Heading>

            <ul id={`panel-${id}`} hidden={!isOpen} className="pb-3">
              {treatmentsIn(id).map((treatment) => (
                <TreatmentRow key={treatment.id} treatment={treatment} level={level} />
              ))}
            </ul>
          </li>
        )
      })}
    </ul>
  )
}
