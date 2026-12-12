import { useEffect, useRef } from 'react'
import { MEDIBOOK_CLINIC_KEY, MEDIBOOK_EMBED_SRC } from '../data/clinic'

/**
 * Medibook's own booking steps, embedded in the page. Medibook's script draws
 * them in an iframe (in its own Shadow DOM, so the site's CSS does not reach
 * it) right after the script tag, and opens Medibook in the full window once a
 * time is chosen. The widget is in Norwegian whatever the site's language.
 */
export function MedibookEmbed({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = ref.current
    // Medibook's script finds its place through `document.currentScript`, so
    // it has to be a real script element. Add it once: in development React
    // runs this effect twice, and the div goes when the page unmounts.
    if (!host || host.querySelector('script')) return
    const script = document.createElement('script')
    script.src = MEDIBOOK_EMBED_SRC
    script.dataset.klinikk = MEDIBOOK_CLINIC_KEY
    host.append(script)
  }, [])

  return <div ref={ref} className={className} />
}
