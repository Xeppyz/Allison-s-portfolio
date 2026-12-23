import { Link } from 'react-router-dom'
import { ArrowRight, Building2, Flag, Wallet, type LucideIcon } from 'lucide-react'
import { Hero } from '../components/hero'
import { About } from '../components/about'
import { Services } from '../components/services'
import { Benefits } from '../components/benefits'
import { Testimonials } from '../components/testimonials'
import { Blog } from '../components/blog'
import PlanCards from '../components/PlanCards'
import FaqList from '../components/FaqList'
import WhatsAppButton from '../components/WhatsAppButton'
import Seo, { DEFAULT_TITLE } from '../components/Seo'
import { usePage, useSettings } from '../lib/content'
import { useAlternate } from '../lib/alternate'
import { HOME_SLUG, localized, pagePath, useStrings, type Lang } from '../lib/strings'

type Entry = { slug: string; title: string; text: string; Icon: LucideIcon }

// Textos de respaldo (si la base no responde) y tarjetas de entrada, por idioma.
const COPY: Record<Lang, { h1: string; sub: string; credentials: string[]; entries: Entry[]; ready: string }> = {
  es: {
    h1: 'Sabe cuánto gana tu negocio, cada mes, sin multas ni sorpresas.',
    sub: 'CPA con 11 años de experiencia en Nicaragua y EE. UU., contabilidad mensual, QuickBooks y cumplimiento fiscal con respuesta rápida por WhatsApp.',
    credentials: ['CPA (CCPN, Nicaragua)', 'QuickBooks ProAdvisor', 'Máster en Finanzas', '11 años de experiencia'],
    entries: [
      { slug: 'contabilidad-mensual', title: 'Tengo una empresa en Nicaragua', text: 'Contabilidad mensual y cumplimiento fiscal al día.', Icon: Building2 },
      { slug: 'llc-usa', title: 'Tengo una LLC en EE. UU.', text: 'Orden contable y obligaciones fiscales de tu LLC.', Icon: Flag },
      { slug: 'finanzas-personales', title: 'Quiero ordenar mis finanzas personales', text: 'Claridad sobre tus ingresos, gastos y obligaciones.', Icon: Wallet },
    ],
    ready: '¿Listo para ordenar tus finanzas?',
  },
  en: {
    h1: 'Know what your business earns, every month, with no fines or surprises.',
    sub: 'CPA with 11 years of experience in Nicaragua and the U.S.: monthly bookkeeping, QuickBooks and tax compliance, with fast replies on WhatsApp.',
    credentials: ['CPA (CCPN, Nicaragua)', 'QuickBooks ProAdvisor', 'Master’s in Finance', '11 years of experience'],
    entries: [
      { slug: 'monthly-bookkeeping', title: 'I have a company in Nicaragua', text: 'Monthly bookkeeping and up-to-date tax compliance.', Icon: Building2 },
      { slug: 'llc-bookkeeping', title: 'I have a U.S. LLC', text: 'Organized books and tax obligations for your LLC.', Icon: Flag },
      { slug: 'personal-finance', title: 'I want to organize my personal finances', text: 'Clarity on your income, expenses and obligations.', Icon: Wallet },
    ],
    ready: 'Ready to get your finances in order?',
  },
}

// Enlaza a la landing solo si esa página se puede leer (publicada); si no, a contacto.
function EntryCard({ slug, title, text, Icon }: Entry) {
  const { lang, to: paths } = useStrings()
  const to = usePage(slug).data ? pagePath(slug, lang) : paths.contacto
  return (
    <Link
      to={to}
      className="group flex items-start gap-4 rounded-2xl border border-navy/10 bg-white p-6 shadow-[0_12px_40px_-18px_rgba(30,58,95,0.35)] transition hover:-translate-y-1 hover:border-taupe/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
    >
      <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-taupe/40 text-taupe">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="flex-1">
        <span className="block text-lg font-semibold text-navy">{title}</span>
        <span className="mt-1 block text-sm text-navy/70">{text}</span>
      </span>
      <ArrowRight className="mt-1 h-5 w-5 flex-shrink-0 text-navy/70 transition group-hover:translate-x-1 group-hover:text-taupe" aria-hidden="true" />
    </Link>
  )
}

function EntryCards() {
  const { lang } = useStrings()
  return (
    <section className="relative z-10 -mt-16 pb-20">
      <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
        {COPY[lang].entries.map((e) => (
          <EntryCard key={e.slug} {...e} />
        ))}
      </div>
    </section>
  )
}

function FinalBlock() {
  const { lang, t, to } = useStrings()
  return (
    <section className="bg-ivory py-24">
      <div className="mx-auto max-w-3xl space-y-7 px-4 text-center sm:px-6 lg:px-8">
        <span aria-hidden="true" className="mx-auto block h-px w-16 bg-taupe" />
        <h2 className="text-3xl font-medium text-navy lg:text-5xl">{COPY[lang].ready}</h2>
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <WhatsAppButton label={t.diagnosticoWa} />
          <Link
            to={to.contacto}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-navy px-7 py-3 font-semibold text-white transition hover:bg-navy-deep"
          >
            {t.contactanos}
          </Link>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const { lang, t } = useStrings()
  const copy = COPY[lang]
  const page = usePage(HOME_SLUG[lang]).data
  const { alternates } = useAlternate()
  const settings = useSettings().data
  const fromSettings = ((settings && localized(settings, 'credentials', lang)) ?? []).filter((c): c is string => typeof c === 'string' && c !== '')
  const credentials = fromSettings.length > 0 ? fromSettings : copy.credentials

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AccountingService',
    name: 'Allison Silva Taxes & Accounting',
    url: 'https://www.allisonsilvacorp.com/',
    logo: 'https://www.allisonsilvacorp.com/qb-icon.svg',
    email: settings?.email || 'info@allisonsilvacorp.com',
    ...(settings?.phone ? { telephone: settings.phone } : {}),
    areaServed: ['NI', 'US'],
    founder: { '@type': 'Person', name: 'Allison Silva' },
  }

  return (
    <>
      <Seo
        title={page?.meta_title || DEFAULT_TITLE}
        description={page?.meta_description || t.descripcionSitio}
        alternates={alternates}
        jsonLd={jsonLd}
      />
      <main>
      <Hero h1={page?.h1 || copy.h1} subheadline={page?.subheadline || copy.sub} credentials={credentials} />
      <EntryCards />
      <About />
      <Services />
      {/* Los planes se asignan a la página en español; la versión en inglés muestra los mismos. */}
      <PlanCards pageSlug="inicio" />
      <Testimonials />
      <Benefits />
      <Blog limit={3} />
      <FaqList pageSlug={HOME_SLUG[lang]} />
      <FinalBlock />
      </main>
    </>
  )
}
