import { useEffect, useMemo, useRef, useState } from "react"
import { Calendar, ArrowLeft, Clock, Share2, ChevronLeft, ChevronRight } from "lucide-react"
import { Link, useLocation } from "react-router-dom"
import { usePosts, type Post } from "../lib/content"
import { cleanHtml, formatDate, readingMinutes } from "../lib/html"
import { postPath, useStrings, type Lang } from "../lib/strings"

const es = {
  draft: "Borrador: solo tú lo ves",
  breadcrumbs: "Migas de pan",
  minutes: "min de lectura",
  copied: "Enlace copiado al portapapeles",
  share: "Compartir",
  author: "Fundadora y Directora de Allison Silva Taxes & Accounting. Asesoría en contabilidad, cumplimiento tributario y finanzas.",
  help: "¿Necesitas ayuda con este tema?",
  helpText: "Agenda una consulta y obtén asesoría personalizada.",
  contact: "Contactar",
  prev: "Artículo anterior",
  next: "Siguiente artículo",
  related: "Artículos relacionados",
  contents: "Contenido",
  noSections: "Este artículo no tiene secciones",
}
const COPY: Record<Lang, typeof es> = {
  es,
  en: {
    draft: "Draft: only you can see it",
    breadcrumbs: "Breadcrumbs",
    minutes: "min read",
    copied: "Link copied to clipboard",
    share: "Share",
    author: "Founder and Director of Allison Silva Taxes & Accounting. Advisory in accounting, tax compliance and finance.",
    help: "Need help with this topic?",
    helpText: "Book a consultation and get personalized advice.",
    contact: "Contact us",
    prev: "Previous article",
    next: "Next article",
    related: "Related articles",
    contents: "Contents",
    noSections: "This article has no sections",
  },
}

type HeadingItem = { id: string; text: string; level: number }

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
}

const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
const secondaryBtn = `inline-flex min-h-12 items-center justify-center rounded-full border border-navy/25 px-5 py-3 font-semibold text-navy transition hover:border-navy hover:bg-navy hover:text-white ${ring}`
const primaryBtn = `inline-flex min-h-12 items-center justify-center rounded-full bg-navy px-7 py-3 font-semibold text-white transition hover:bg-navy-deep ${ring}`
const cardLink = `group block rounded-2xl border border-navy/10 bg-white p-5 transition hover:-translate-y-px hover:border-taupe/60 ${ring}`

export default function BlogPostContent({ post }: { post: Post }) {
  const { lang, t, to } = useStrings()
  const copy = COPY[lang]
  const title = post.title
  const contentHtml = useMemo(() => cleanHtml(post.content_html), [post.content_html])
  const excerpt = post.excerpt ?? ""
  const readMin = readingMinutes(contentHtml)
  const { data: all } = usePosts(lang)

  const containerRef = useRef<HTMLDivElement>(null)
  const [headings, setHeadings] = useState<HeadingItem[]>([])
  const location = useLocation()

  // Genera IDs en h2/h3 y construye TOC
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const hs = Array.from(el.querySelectorAll<HTMLElement>("h2, h3"))
    const seen = new Map<string, number>()
    const collected: HeadingItem[] = []

    hs.forEach((h) => {
      const base = slugify(h.textContent || "")
      const count = seen.get(base) || 0
      const id = count ? `${base}-${count}` : base
      seen.set(base, count + 1)
      h.id = id
      collected.push({ id, text: h.textContent || "", level: h.tagName === "H2" ? 2 : 3 })
    })
    setHeadings(collected)
  }, [contentHtml])

  // Scroll to top on mount or location change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])
  // Ordena posts por fecha para prev/next
  const { prev, next, related } = useMemo(() => {
    const list = all ?? []
    const idx = list.findIndex((p) => p.slug === post.slug)
    const prev = idx > 0 ? list[idx - 1] : undefined
    const next = idx >= 0 && idx < list.length - 1 ? list[idx + 1] : undefined
    const related = list.filter((p) => p.slug !== post.slug).slice(0, 2)
    return { prev, next, related }
  }, [all, post.slug])

  const shareUrl = typeof window !== "undefined" ? window.location.href : `https://example.com${location.pathname}`
  const shareText = `${title} — ${excerpt}`

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, text: shareText, url: shareUrl })
      } catch {
        // Ignorar si el usuario cancela
      }
    } else {
      // Fallback: copiar enlace
      try {
        await navigator.clipboard.writeText(shareUrl)
        alert(copy.copied)
      } catch {
        window.open(shareUrl, "_blank")
      }
    }
  }

  return (
    <main>
      <article>
        {/* Cabecera */}
        <header className="bg-ivory px-4 py-16 sm:px-6 lg:py-24">
          <div className="hero-in mx-auto max-w-3xl space-y-6 text-center">
            {!post.published && (
              <p className="mx-auto w-fit rounded-full bg-amber-100 px-4 py-1.5 text-sm font-semibold text-amber-900">
                {copy.draft}
              </p>
            )}
            <nav aria-label={copy.breadcrumbs} className="text-sm text-navy/75">
              <Link to={to.inicio} className={`rounded hover:text-navy ${ring}`}>{t.navInicio}</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <Link to={to.blog} className={`rounded hover:text-navy ${ring}`}>Blog</Link>
            </nav>
            <span aria-hidden="true" className="mx-auto block h-px w-16 bg-taupe" />
            <h1 className="text-3xl font-medium leading-tight text-navy sm:text-4xl lg:text-5xl">{title}</h1>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-navy/70">
              <span className="inline-flex items-center gap-2">
                <Calendar className="h-4 w-4 text-taupe" aria-hidden="true" />
                <time dateTime={post.published_at}>{formatDate(post.published_at, lang)}</time>
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-taupe" aria-hidden="true" />
                {`${readMin} ${copy.minutes}`}
              </span>
            </div>
            {post.tags && post.tags.length > 0 && (
              <ul className="flex flex-wrap justify-center gap-2">
                {post.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-navy/15 px-3 py-1.5 text-sm text-navy/80">{tag}</li>
                ))}
              </ul>
            )}
          </div>
        </header>

        {/* Contenido + índice */}
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-16 lg:px-8 lg:py-20">
          <div className="mx-auto w-full max-w-3xl">
            {post.cover_url && (
              <img
                src={post.cover_url}
                width={1200}
                height={675}
                alt={post.cover_alt || title}
                fetchPriority="high"
                decoding="async"
                className="mb-10 aspect-video h-auto w-full rounded-2xl border border-navy/10 object-cover"
              />
            )}

            <div className="mb-8 flex items-center justify-between gap-4">
              <Link to={to.blog} className={`inline-flex min-h-11 items-center rounded font-semibold text-navy underline decoration-taupe underline-offset-4 hover:decoration-navy ${ring}`}>
                <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
                {t.volverBlog}
              </Link>
              <button type="button" onClick={handleShare} className={secondaryBtn}>
                <Share2 className="mr-2 h-4 w-4" aria-hidden="true" />
                {copy.share}
              </button>
            </div>

            {/* Cuerpo del artículo */}
            <div ref={containerRef} className="article-content" dangerouslySetInnerHTML={{ __html: contentHtml }} />

            {/* Autora */}
            <div className="mt-12 flex items-center gap-4 border-y border-navy/10 py-6 sm:gap-6">
              <img
                src="/img/allison-480.webp"
                alt="Allison Silva, CPA"
                width={64}
                height={64}
                className="h-14 w-14 flex-shrink-0 rounded-full object-cover sm:h-16 sm:w-16"
                loading="lazy"
                decoding="async"
              />
              <div>
                <p className="font-serif text-lg text-navy">Allison Silva, CPA</p>
                <p className="text-sm text-navy/70">
                  {copy.author}
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-12 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-2xl font-medium text-navy">{copy.help}</h2>
                <p className="mt-1 text-navy/70">{copy.helpText}</p>
              </div>
              <Link to={to.contacto} className={primaryBtn}>
                {copy.contact}
              </Link>
            </div>

            {/* Prev / Next */}
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {prev ? (
                <Link to={postPath(prev.slug, lang)} className={cardLink}>
                  <div className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-taupe-deep">
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    {copy.prev}
                  </div>
                  <div className="line-clamp-2 font-serif text-lg text-navy">{prev.title}</div>
                </Link>
              ) : <div className="hidden sm:block" />}
              {next && (
                <Link to={postPath(next.slug, lang)} className={`${cardLink} text-right`}>
                  <div className="mb-1 flex items-center justify-end gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-taupe-deep">
                    {copy.next}
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="line-clamp-2 font-serif text-lg text-navy">{next.title}</div>
                </Link>
              )}
            </div>

            {/* Relacionados */}
            {related.length > 0 && (
              <>
                <h2 className="mb-5 mt-14 text-2xl font-medium text-navy">{copy.related}</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {related.map((r) => (
                    <Link key={r.slug} to={postPath(r.slug, lang)} className={cardLink}>
                      <div className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-taupe-deep">
                        {formatDate(r.published_at, lang)}
                      </div>
                      <div className="line-clamp-2 font-serif text-lg text-navy">{r.title}</div>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Índice */}
          <aside>
            <div className="border-t border-navy/10 pt-6 lg:sticky lg:top-24 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-taupe-deep">{copy.contents}</p>
              {headings.length === 0 ? (
                <p className="text-sm text-navy/75">{copy.noSections}</p>
              ) : (
                <ul className="space-y-1 text-sm">
                  {headings.map((h) => (
                    <li key={h.id} className={h.level === 3 ? "ml-3" : ""}>
                      <a href={`#${h.id}`} className={`inline-flex min-h-9 items-center rounded text-navy/75 hover:text-navy ${ring}`}>
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </aside>
        </div>
      </article>
    </main>
  )
}
