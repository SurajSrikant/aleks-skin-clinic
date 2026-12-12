# Skin Collective

Website for an aesthetic clinic in Oslo. Booking happens in Medibook; this
site lists the treatments and links every Book button there.

Vite · React 19 · TypeScript · Tailwind v4 · React Router 7

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + production bundle to dist/
npm run lint
```

## Routes

| Path | Screen |
| --- | --- |
| `/` | Home: hero photo, consultation button, treatment menu, team |
| `/treatments` | Every treatment, in categories that expand in place |
| `/treatments#<category>` | Same page, with that category open |
| `/about` | About the clinic and team |
| `/contact` | Contact details, booking and a question form |
| `/treatments/*` | Old category and treatment URLs, redirected to `/treatments` |

Any host serving `dist/` must fall back to `index.html` for these paths.

## Language

The site defaults to Norwegian (bokmål), with a NO / EN switch for British
English: on the bar from 640px wide, in the menu on a phone. A visitor's
choice is remembered in their browser.

- `src/content/nb.ts` and `src/content/en.ts` hold every word on the site.
  Both must satisfy `SiteContent` in `src/content/types.ts`, so a missing
  translation fails the build.
- `src/i18n/` holds the language context (`useLanguage()` returns `t`, the
  current language's content) and price formatting.
- `DEFAULT_LANG` in `src/i18n/language.ts` sets the default.

## Content

- **Treatments**: `src/data/catalogue.ts` holds what does not change with
  language: category, price (whole NOK), whether it is a "from" price,
  duration in minutes (or a `[30, 40]` range) and an optional Medibook
  `medibookId`. A price of 0 shows as "Gratis" / "Free". The list is the
  clinic's December 2026 menu. The same menu (`TreatmentAccordion`) is used
  on Home and the Treatments page. Names live in the content files, keyed by
  the same id; a treatment given a `description` there gets "Read more" in
  its row.
- **Clinic details**: address, phone, hours and the Medibook link are in
  `src/data/clinic.ts`.
- **Wording**: prescription medicines must not be named on the site (no brand
  names such as Botox). Use "medisinsk rynkebehandling" / "wrinkle treatment".

## Booking

`src/data/clinic.ts` holds the clinic's Medibook key. `BOOKING_URL` is its
public booking page, and every Book button opens it in a new tab. When
Medibook ids are known, set `medibookId` on a treatment (or an entry in
`CATEGORY_MEDIBOOK_IDS` in `catalogue.ts`) and its button opens Medibook on
that treatment or category; the consultation button on Home uses the
`consultations` category.

The Contact page embeds Medibook's booking steps (`MedibookEmbed`, which
loads `https://medibook.no/embed/booking.js`). They are in Norwegian
whatever the site's language, and show Medibook's own "temporarily closed"
card while the clinic has online booking paused.

## Styling

Tokens are in the `@theme` block of `src/index.css`: ivory `#FAF4F0`
(background), nude `#F0E6DC` (sections), blush `#F9F0EA` (open treatment
menu), brown `#3D251B` (text and buttons), plus `nude-deep` for dividers and `brown-soft` for secondary text. There is no
motion library and no scroll animation, by the client's request. Headings
are Cormorant Garamond, body text Karla.

## Placeholders still to replace

- Treatment descriptions (optional) and Medibook treatment/category ids
- All copy, in both languages (team introductions, About text and figures)
- Address, phone, email, org. no., opening hours, Instagram
- Logo (the bar shows a text wordmark) and favicon
- Photography: the hero and About photos are sample stock; the
  team group photo is an empty tile
- Privacy policy link in the footer
- The contact form does not submit anywhere yet (`handleSubmit` in
  `src/pages/Contact.tsx`)
