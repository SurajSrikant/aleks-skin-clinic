import { HTML_LANG, useLanguage } from '../i18n/language'
import type { Lang } from '../i18n/language'

const OPTIONS: { lang: Lang; label: string; name: string }[] = [
  { lang: 'nb', label: 'NO', name: 'Norsk' },
  { lang: 'en', label: 'EN', name: 'English' },
]

/**
 * A segmented pill, NO | EN: one outline with 4px corners like the buttons,
 * the current language filled in brown and marked as pressed. Each segment is
 * a 44px tap target.
 */
export function LanguageSwitch({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      data-ui className={`flex rounded-[4px] border border-brown p-[3px] text-small ${className}`}
    >
      {OPTIONS.map((option) => {
        const active = option.lang === lang
        return (
          <button
            key={option.lang}
            type="button"
            lang={HTML_LANG[option.lang]}
            aria-label={option.name}
            aria-pressed={active}
            onClick={() => setLang(option.lang)}
            className={`min-h-9 min-w-11 cursor-pointer rounded-[2px] px-2 font-medium transition-colors ${
              active ? 'bg-brown text-ivory' : 'text-brown-soft hover:text-brown'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
