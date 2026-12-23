import Seo from '../components/Seo'
import LeadForm from '../components/LeadForm'
import WhatsAppButton from '../components/WhatsAppButton'
import { useSettings } from '../lib/content'
import { track } from '../lib/track'
import { useAlternate } from '../lib/alternate'
import { localized, useStrings } from '../lib/strings'

const FALLBACK_EMAIL = 'info@allisonsilvacorp.com'
const FALLBACK_PHONE = '+505 8767-3463'

// Título y descripción: los mismos que CONTACT_META en seo-head.ts (servidor).
const COPY = {
  es: {
    description: 'Escríbenos por WhatsApp, correo o formulario. Diagnóstico financiero gratis de 30 minutos.',
    intro: 'Cuéntanos qué necesitas y te respondemos en menos de un día hábil.',
  },
  en: {
    description: 'Reach us by WhatsApp, email or contact form. Free 30-minute financial assessment.',
    intro: 'Tell us what you need and we will reply within one business day.',
  },
}

const linkClass =
  'break-all rounded font-semibold text-navy underline decoration-taupe underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2'

export default function ContactPage() {
  const { data: settings } = useSettings()
  const { lang, t } = useStrings()
  const { alternates } = useAlternate()
  const copy = COPY[lang]
  const email = settings?.email || FALLBACK_EMAIL
  const phone = settings?.phone || FALLBACK_PHONE
  const phoneHref = 'tel:' + phone.replace(/[^\d+]/g, '')
  const hours = settings && localized(settings, 'hours', lang)
  const address = settings && localized(settings, 'address', lang)
  const gbpUrl = settings?.gbp_url

  return (
    <main>
      <Seo
        title={`${t.navContacto} | Allison Silva Taxes & Accounting`}
        description={copy.description}
        alternates={alternates}
      />
      <section className="bg-ivory px-4 py-20 text-center sm:px-6 lg:py-24">
        <div className="hero-in mx-auto max-w-3xl space-y-6">
          <span aria-hidden="true" className="mx-auto block h-px w-16 bg-taupe" />
          <h1 className="text-4xl font-medium leading-tight text-navy lg:text-6xl">{t.navContacto}</h1>
          <p className="text-lg text-navy/70 lg:text-xl">
            {copy.intro}
          </p>
        </div>
      </section>

      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div className="rounded-2xl border border-navy/10 bg-white p-6 sm:p-10">
            <LeadForm />
          </div>
          <div className="space-y-8 text-navy">
            <ul className="divide-y divide-navy/10 border-y border-navy/10">
              <li className="py-4">
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-taupe-deep">{t.correo}</span>
                <span className="sr-only">: </span>
                <a href={`mailto:${email}`} className={`mt-1 inline-block min-h-6 ${linkClass}`}>{email}</a>
              </li>
              <li className="py-4">
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-taupe-deep">{t.telefono}</span>
                <span className="sr-only">: </span>
                <a href={phoneHref} onClick={() => track('phone_click')} className={`mt-1 inline-block min-h-6 ${linkClass}`}>{phone}</a>
              </li>
              {hours && (
                <li className="py-4">
                  <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-taupe-deep">{t.horario}</span>
                  <span className="sr-only">: </span>
                  <span className="mt-1 block text-navy/80">{hours}</span>
                </li>
              )}
              {address && (
                <li className="py-4">
                  <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-taupe-deep">{t.direccion}</span>
                  <span className="sr-only">: </span>
                  <span className="mt-1 block text-navy/80">{address}</span>
                </li>
              )}
            </ul>
            <WhatsAppButton label={t.escribirWa} />
            {gbpUrl && (
              <p>
                <a href={gbpUrl} target="_blank" rel="noopener" className={linkClass}>
                  {t.footerGoogle}
                </a>
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
