import { BookingButton } from '../components/BookingButton'
import { ImageSlot } from '../components/ImageSlot'
import { SectionHeading } from '../components/SectionHeading'
import { TreatmentAccordion } from '../components/TreatmentAccordion'
import { CATEGORY_MEDIBOOK_IDS } from '../data/catalogue'
import { bookingUrl } from '../data/clinic'
import { useLanguage } from '../i18n/language'

/**
 * Follows the client's reference: a full-width photograph, the title and the
 * consultation button, the treatment menu, then the team.
 */
export function Home() {
  const { t } = useLanguage()

  return (
    <>
      {/* PLACEHOLDER stock photograph until the clinic sends its own. */}
      <ImageSlot
        image="portrait-glow"
        alt={t.home.heroAlt}
        priority
        sizes="100vw"
        position="50% 35%"
        className="h-[clamp(200px,40vw,560px)]"
      />

      <section className="flex flex-col items-center px-gutter pt-[clamp(28px,4vw,56px)] pb-[clamp(48px,6vw,88px)] text-center">
        <h1 className="font-display text-display font-medium">{t.home.title}</h1>
        <BookingButton href={bookingUrl({ category: CATEGORY_MEDIBOOK_IDS.consultations })} className="mt-6 min-w-[min(100%,280px)] px-8">
          {t.home.bookConsultation}
        </BookingButton>
      </section>

      <section aria-labelledby="treatments-heading" className="px-gutter pb-section">
        <div className="mx-auto max-w-3xl">
          <SectionHeading id="treatments-heading">{t.home.treatmentsHeading}</SectionHeading>
          <div className="mt-[clamp(20px,3vw,40px)]">
            <TreatmentAccordion level="h3" />
          </div>
        </div>
      </section>

      <section aria-labelledby="team-heading" className="pb-section">
        <div className="mx-auto max-w-3xl px-gutter">
          <SectionHeading id="team-heading">{t.home.teamHeading}</SectionHeading>
        </div>

        {/* PLACEHOLDER: an empty tile holds the shape until the group photograph arrives. */}
        <div className="mx-auto mt-[clamp(20px,3vw,40px)] max-w-6xl sm:px-gutter">
          <ImageSlot alt={t.home.teamPhotoAlt} sizes="(max-width: 1200px) 100vw, 1152px" className="aspect-[3/2]" />
        </div>

        <ul className="mx-auto mt-10 grid max-w-6xl gap-x-8 gap-y-10 px-gutter text-center sm:grid-cols-3">
          {t.home.team.map((person, index) => (
            <li key={index}>
              <h3 className="font-display text-statement font-semibold">{person.name}</h3>
              <p className="text-small font-medium text-brown-soft">{person.role}</p>
              <p className="mx-auto mt-3 max-w-[36ch] text-body">{person.bio}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
