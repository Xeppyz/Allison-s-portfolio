import { Link } from 'react-router-dom'
import { Globe } from 'lucide-react'
import { useAlternate } from '../lib/alternate'
import { otherLang, useStrings } from '../lib/strings'

const NAMES = { es: 'Español', en: 'English' }
const LABELS = { es: 'Cambiar a español', en: 'Switch to English' }

interface Props {
  className?: string
  /** Solo la sigla (EN / ES), para el menú de escritorio. */
  compact?: boolean
  onNavigate?: () => void
}

/** Lleva a la misma página en el otro idioma (o a su inicio si no está traducida). */
export default function LanguageSwitch({ className = '', compact = false, onNavigate }: Props) {
  const other = otherLang(useStrings().lang)
  const { path } = useAlternate()
  if (!path) return null
  return (
    <Link
      to={path}
      lang={other}
      hrefLang={other}
      title={LABELS[other]}
      aria-label={compact ? LABELS[other] : undefined}
      onClick={onNavigate}
      className={`min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-navy/25 px-3 text-sm font-semibold text-navy transition hover:border-navy hover:bg-navy hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 ${className}`}
    >
      <Globe className="h-4 w-4" aria-hidden="true" />
      {compact ? other.toUpperCase() : NAMES[other]}
    </Link>
  )
}
