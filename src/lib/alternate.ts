// La misma página en el otro idioma: la usan el botón ES/EN y las etiquetas hreflang.
import { useLocation } from 'react-router-dom'
import { usePage, usePost } from './content'
import { HOME_SLUG, PATHS, langFromPath, otherLang, pagePath, postPath, slugFromPath } from './strings'

export interface Alternate {
  /** Adónde lleva el botón de idioma. null = el otro idioma aún no está publicado. */
  path: string | null
  /** Rutas para hreflang; solo si existe la traducción exacta de esta página. */
  alternates?: { es: string; en: string }
}

export function useAlternate(): Alternate {
  const path = useLocation().pathname.replace(/\/+$/, '') || '/'
  const lang = langFromPath(path)
  const other = otherLang(lang)
  const section = slugFromPath(path)
  const postSlug = path.startsWith(PATHS[lang].blog + '/') ? path.slice(PATHS[lang].blog.length + 1) : ''
  const fixed = path === PATHS[lang].blog ? PATHS[other].blog : path === PATHS[lang].contacto ? PATHS[other].contacto : null

  // Si el inicio del otro idioma no se puede leer, ese idioma no está publicado.
  const home = usePage(HOME_SLUG[other]).data
  const page = usePage(postSlug || fixed ? '' : section).data
  const altPage = usePage(page?.alt_slug ?? '').data
  const post = usePost(postSlug).data
  const altPost = usePost(post?.alt_slug ?? '').data

  if (!home) return { path: null }

  let exact: string | null = fixed
  if (altPage && altPage.lang === other && !altPage.noindex) exact = pagePath(altPage.slug, other)
  if (altPost && altPost.lang === other) exact = postPath(altPost.slug, other)
  if (!exact) return { path: PATHS[other].inicio }
  return {
    path: exact,
    alternates: lang === 'es' ? { es: path, en: exact } : { es: exact, en: path },
  }
}
