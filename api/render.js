// GENERADO por scripts/build-api.mjs desde server/render.ts. No editar.
// src/lib/html.ts
var ALLOWED = /* @__PURE__ */ new Set([
  "p",
  "h2",
  "h3",
  "h4",
  "ul",
  "ol",
  "li",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "a",
  "img",
  "blockquote",
  "hr",
  "br",
  "figure",
  "figcaption",
  "code",
  "pre",
  "table",
  "thead",
  "tbody",
  "tr",
  "th",
  "td"
]);
var VOID = /* @__PURE__ */ new Set(["img", "hr", "br"]);
var ATTRS = { a: ["href"], img: ["src", "alt"] };
var DROP_WITH_CONTENT = /* @__PURE__ */ new Set(["script", "style", "iframe", "object", "embed", "noscript", "template", "textarea", "title", "svg", "math", "select"]);
var NAMED = { nbsp: " ", amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", colon: ":", tab: "	", newline: "\n" };
function decodeEntities(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);?/gi, (m, e) => {
    if (e[0] === "#") {
      const n = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(n) && n > 0 && n < 1114112 ? String.fromCodePoint(n) : "";
    }
    return NAMED[e.toLowerCase()] ?? m;
  });
}
var escAttr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function safeUrl(raw) {
  const v = decodeEntities(raw).replace(/[\u0000- \u007f-\u009f]/g, "");
  if (/^(https?:|mailto:|tel:)/i.test(v) || v.startsWith("#") || v.startsWith("/") && !v.startsWith("//")) return v;
  if (v && /^[^:/?#]+(?:[/?#]|$)/.test(v) && !v.includes(":")) return v;
  return null;
}
function cleanHtml(html) {
  const src = String(html ?? "");
  const token = /<!--[\s\S]*?(?:-->|$)|<(\/?)([a-zA-Z][a-zA-Z0-9-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>|<|[^<]+/g;
  let out = "";
  let skip = null;
  for (const m of src.matchAll(token)) {
    const [whole, close, rawName, attrs] = m;
    const name = rawName?.toLowerCase();
    if (skip) {
      if (close && name === skip) skip = null;
      continue;
    }
    if (whole.startsWith("<!--")) continue;
    if (whole === "<") {
      out += "&lt;";
      continue;
    }
    if (!name) {
      out += whole.replace(/>/g, "&gt;");
      continue;
    }
    if (DROP_WITH_CONTENT.has(name)) {
      if (!close && !/\/\s*$/.test(attrs)) skip = name;
      continue;
    }
    if (!ALLOWED.has(name)) continue;
    if (close) {
      if (!VOID.has(name)) out += `</${name}>`;
      continue;
    }
    let kept = "";
    for (const a of attrs.matchAll(/([^\s"'=<>/]+)\s*=\s*("([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g)) {
      const attr = a[1].toLowerCase();
      if (!ATTRS[name]?.includes(attr)) continue;
      const value = a[3] ?? a[4] ?? a[5] ?? "";
      if (attr === "href" || attr === "src") {
        const url = safeUrl(value);
        if (url !== null) kept += ` ${attr}="${escAttr(url)}"`;
      } else kept += ` ${attr}="${escAttr(decodeEntities(value))}"`;
    }
    out += `<${name}${kept}>`;
  }
  return out;
}
function formatDate(d, lang = "es") {
  const t = /* @__PURE__ */ new Date(String(d).slice(0, 10) + "T12:00:00Z");
  return Number.isNaN(t.getTime()) ? "" : t.toLocaleDateString(lang === "en" ? "en-US" : "es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

// src/lib/seo-head.ts
var ORIGIN = "https://www.allisonsilvacorp.com";
var ORG_ID = `${ORIGIN}/#organizacion`;
var ORG_NAME = "Allison Silva Taxes & Accounting";
var DEFAULT_TITLE = ORG_NAME;
var DEFAULT_DESCRIPTION = "Servicios profesionales de contabilidad, impuestos, reportes financieros y consultor\xEDa estrat\xE9gica para emprendedores, pymes y corporaciones en Latinoam\xE9rica y EE.UU.";
var DEFAULT_DESCRIPTION_EN = "Professional accounting, tax and financial reporting services for entrepreneurs, small businesses and corporations in Nicaragua and the U.S.";
var DEFAULT_IMAGE = `${ORIGIN}/og-image.jpg`;
var HERO_IMAGE = {
  href: "/img/allison-800.webp",
  srcset: "/img/allison-480.webp 480w, /img/allison-800.webp 800w",
  sizes: "(min-width: 1024px) 424px, (min-width: 640px) 360px, calc(100vw - 56px)"
};
var seed = (key, data) => `<script type="application/json" id="__seed">${serializeJsonLd({ key, data })}</script>`;
var POST_TITLE_SUFFIX = " | Allison Silva";
function absoluteImage(url) {
  if (!url) return DEFAULT_IMAGE;
  return url.startsWith("/") ? ORIGIN + url : url;
}
function pagePath(slug, lang) {
  if (slug === "inicio") return "/";
  if (slug === "home" && lang === "en") return "/en";
  return lang === "en" ? `/en/${slug}` : `/${slug}`;
}
var FIXED_PATHS = {
  contact: { es: "/contacto", en: "/en/contact" },
  blog: { es: "/blog", en: "/en/blog" }
};
var postPath = (slug, lang) => `${FIXED_PATHS.blog[lang === "en" ? "en" : "es"]}/${slug}`;
function absoluteUrl(path) {
  return path === "/" ? `${ORIGIN}/` : ORIGIN + path;
}
function normalizePath(pathname) {
  if (typeof pathname !== "string" || !pathname.startsWith("/")) return null;
  const clean = pathname.split(/[?#]/)[0].replace(/\/+$/, "");
  return clean === "" ? "/" : clean;
}
function routeForPath(pathname) {
  const path = normalizePath(pathname);
  if (path === null) return null;
  if (path === "/") return { type: "page", slug: "inicio", lang: "es" };
  const parts = path.split("/").filter(Boolean);
  if (parts[0] === "admin") return { type: "admin" };
  const lang = parts[0] === "en" ? "en" : "es";
  if (path === FIXED_PATHS.contact[lang]) return { type: "contact", lang };
  if (path === FIXED_PATHS.blog[lang]) return { type: "blog", lang };
  if (lang === "en") parts.shift();
  if (parts.length === 0) return { type: "page", slug: "home", lang };
  if (parts[0] === "blog") return parts.length === 2 ? { type: "post", slug: parts[1], lang } : null;
  return parts.length === 1 ? { type: "page", slug: parts[0], lang } : null;
}
function escapeHtml(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
var JSON_LD_SSR = /<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*\bdata-ssr\b[^>]*>[\s\S]*?<\/script\s*>\s*/gi;
var HEAD_CLOSE = /<\/head\s*>/i;
function insertBeforeHeadEnd(html, tag) {
  const m = HEAD_CLOSE.exec(html);
  if (!m) return html;
  return html.slice(0, m.index) + "  " + tag + "\n" + html.slice(m.index);
}
function upsert(html, re, tag) {
  const g = new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g");
  let seen = false;
  let found = false;
  const out = html.replace(g, () => {
    found = true;
    if (seen) return "";
    seen = true;
    return tag;
  });
  return found ? out : insertBeforeHeadEnd(html, tag);
}
function metaRe(attr, key) {
  const k = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`<meta\\b[^>]*?\\b${attr}\\s*=\\s*["']${k}["'][^>]*>`, "i");
}
function setMeta(html, attr, key, content) {
  return upsert(html, metaRe(attr, key), `<meta ${attr}="${key}" content="${escapeHtml(content)}" />`);
}
function removeMeta(html, attr, key) {
  const re = metaRe(attr, key);
  return html.replace(new RegExp(re.source, "gi"), "");
}
var LOCALES = { es: "es_NI", en: "en_US" };
function renderHead(html, meta) {
  let out = html;
  if (/<html\b[^>]*?\blang\s*=/i.test(out)) {
    out = out.replace(/(<html\b[^>]*?\blang\s*=\s*)(["'])[^"']*\2/i, (_m, pre) => `${pre}"${meta.lang}"`);
  } else {
    out = out.replace(/<html\b/i, `<html lang="${meta.lang}"`);
  }
  out = upsert(out, /<title\b[^>]*>[\s\S]*?<\/title\s*>/i, `<title>${escapeHtml(meta.title)}</title>`);
  out = setMeta(out, "name", "description", meta.description);
  out = setMeta(out, "name", "robots", meta.noindex ? "noindex,nofollow" : "index,follow");
  out = upsert(
    out,
    /<link\b[^>]*?\brel\s*=\s*["']canonical["'][^>]*>/i,
    `<link rel="canonical" href="${escapeHtml(meta.canonical)}" />`
  );
  out = setMeta(out, "property", "og:type", meta.type ?? "website");
  out = setMeta(out, "property", "og:locale", LOCALES[meta.lang]);
  out = setMeta(out, "property", "og:title", meta.title);
  out = setMeta(out, "property", "og:description", meta.description);
  out = setMeta(out, "property", "og:url", meta.canonical);
  out = setMeta(out, "property", "og:image", meta.image);
  out = setMeta(out, "property", "og:image:alt", meta.title);
  if (meta.image !== DEFAULT_IMAGE) {
    for (const k of ["og:image:width", "og:image:height", "og:image:type"]) out = removeMeta(out, "property", k);
  }
  out = setMeta(out, "name", "twitter:title", meta.title);
  out = setMeta(out, "name", "twitter:description", meta.description);
  out = setMeta(out, "name", "twitter:image", meta.image);
  out = out.replace(/<link\b[^>]*?\bhreflang\s*=[^>]*>\s*/gi, "");
  const alts = meta.alternates;
  if (alts && Object.values(alts).filter(Boolean).length >= 2) {
    for (const l of ["es", "en"]) {
      const href = alts[l];
      if (href) out = insertBeforeHeadEnd(out, `<link rel="alternate" hreflang="${l}" href="${escapeHtml(href)}" />`);
    }
    const def = alts.es ?? alts.en;
    out = insertBeforeHeadEnd(out, `<link rel="alternate" hreflang="x-default" href="${escapeHtml(def)}" />`);
  }
  out = out.replace(/<link\b[^>]*?\brel\s*=\s*["']preload["'][^>]*?\bas\s*=\s*["']image["'][^>]*>\s*/gi, "");
  if (meta.preloadImage) {
    const p = meta.preloadImage;
    out = insertBeforeHeadEnd(
      out,
      `<link rel="preload" as="image" href="${escapeHtml(p.href)}" imagesrcset="${escapeHtml(p.srcset)}" imagesizes="${escapeHtml(p.sizes)}" fetchpriority="high" />`
    );
  }
  out = out.replace(/<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*\bdata-ssr\b[^>]*>[\s\S]*?<\/script\s*>\s*/gi, "");
  for (const block of meta.jsonLd ?? []) {
    out = insertBeforeHeadEnd(out, `<script type="application/ld+json" data-ssr="1">${serializeJsonLd(block)}</script>`);
  }
  return out;
}
function renderBody(html, inner) {
  return html.replace(/<div id="root">\s*<\/div>/, () => `<div id="root">${inner}</div>`);
}
function postBody(post) {
  const lang = post.lang === "en" ? "en" : "es";
  const cover = post.cover_url ? `<img src="${escapeHtml(post.cover_url)}" alt="${escapeHtml(post.cover_alt || post.title)}" width="1200" height="675">` : "";
  return `<main class="mx-auto max-w-3xl px-4 py-16"><article>` + (lang === "en" ? `<nav aria-label="Breadcrumbs"><a href="/en">Home</a> / <a href="/en/blog">Blog</a></nav>` : `<nav aria-label="Migas de pan"><a href="/">Inicio</a> / <a href="/blog">Blog</a></nav>`) + `<h1>${escapeHtml(post.title)}</h1><p><time datetime="${escapeHtml(post.published_at)}">${formatDate(post.published_at, lang)}</time> \xB7 Allison Silva, CPA</p>` + cover + `<div class="article-content">${cleanHtml(post.content_html ?? "")}</div></article></main>` + seed(`post:${post.slug}`, { ...post, content_html: cleanHtml(post.content_html ?? "") });
}
function blogIndexBody(posts, lang = "es") {
  const items = posts.map(
    (p) => `<li><a href="${escapeHtml(postPath(p.slug, lang))}">${escapeHtml(p.title)}</a>` + (p.excerpt ? `<p>${escapeHtml(p.excerpt)}</p>` : "") + `</li>`
  ).join("");
  const h1 = lang === "en" ? "Blog: accounting, taxes and QuickBooks" : "Blog: contabilidad, impuestos y QuickBooks";
  return `<main class="mx-auto max-w-3xl px-4 py-16"><h1>${h1}</h1><ul>${items}</ul></main>` + seed(`posts:${lang}`, posts);
}
function stripIdentity(html) {
  return removeMeta(html, "property", "og:url").replace(/<link\b[^>]*?\brel\s*=\s*["']canonical["'][^>]*>\s*/gi, "").replace(JSON_LD_SSR, "");
}
var other = (l) => l === "es" ? "en" : "es";
function organization(settings, image = DEFAULT_IMAGE) {
  const org = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "@id": ORG_ID,
    name: ORG_NAME,
    url: `${ORIGIN}/`,
    logo: `${ORIGIN}/qb-icon.svg`,
    image,
    areaServed: ["NI", "US"],
    founder: { "@type": "Person", name: "Allison Silva", jobTitle: "CPA" },
    priceRange: "$$"
  };
  if (settings?.email) org.email = settings.email;
  if (settings?.phone) org.telephone = settings.phone;
  return org;
}
function faqBlock(faqs, slug) {
  const list = (faqs ?? []).filter((f) => f.active !== false && (!f.page_slug || f.page_slug === slug)).sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0));
  if (list.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: list.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer }
    }))
  };
}
var CONTACT_META = {
  es: { title: "Contacto", description: "Escr\xEDbenos por WhatsApp, correo o formulario. Diagn\xF3stico financiero gratis de 30 minutos." },
  en: { title: "Contact", description: "Reach us by WhatsApp, email or contact form. Free 30-minute financial assessment." }
};
var BLOG_META = {
  es: { title: "Blog", description: "Art\xEDculos sobre contabilidad, impuestos y QuickBooks para empresas en Nicaragua y EE. UU." },
  en: { title: "Blog", description: "Articles on accounting, taxes and QuickBooks for businesses in Nicaragua and the U.S." }
};
function metaForPath(pathname, data = {}) {
  const route = routeForPath(pathname);
  if (!route) return null;
  const path = normalizePath(pathname);
  if (route.type === "admin") {
    return {
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
      canonical: absoluteUrl(path),
      lang: "es",
      image: DEFAULT_IMAGE,
      noindex: true
    };
  }
  if (route.type === "contact" || route.type === "blog") {
    const paths = FIXED_PATHS[route.type];
    const { title: title2, description: description2 } = (route.type === "contact" ? CONTACT_META : BLOG_META)[route.lang];
    return {
      title: `${title2} | ${ORG_NAME}`,
      description: description2,
      canonical: absoluteUrl(paths[route.lang]),
      lang: route.lang,
      image: DEFAULT_IMAGE,
      alternates: { es: absoluteUrl(paths.es), en: absoluteUrl(paths.en) }
    };
  }
  if (route.type === "post") {
    const post = data.post;
    if (!post || post.slug !== route.slug) return null;
    const lang = post.lang === "en" ? "en" : "es";
    if (lang !== route.lang) return null;
    const canonical2 = absoluteUrl(postPath(post.slug, lang));
    const image2 = absoluteImage(post.cover_url);
    const description2 = post.excerpt || (lang === "en" ? DEFAULT_DESCRIPTION_EN : DEFAULT_DESCRIPTION);
    const posting = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: description2,
      datePublished: post.published_at,
      dateModified: post.updated_at || post.published_at,
      image: image2,
      inLanguage: lang,
      mainEntityOfPage: canonical2,
      author: { "@type": "Person", name: "Allison Silva", jobTitle: "CPA", url: `${ORIGIN}/` },
      publisher: { "@id": ORG_ID }
    };
    if (post.tags?.length) posting.keywords = post.tags.join(", ");
    const alt2 = data.alt;
    const linked = !!alt2 && alt2.slug === post.alt_slug && (alt2.lang === "en" ? "en" : "es") === other(lang);
    return {
      title: (post.seo_title || post.title) + POST_TITLE_SUFFIX,
      description: description2,
      canonical: canonical2,
      lang,
      image: image2,
      alternates: linked ? { [lang]: canonical2, [other(lang)]: absoluteUrl(postPath(alt2.slug, other(lang))) } : void 0,
      type: "article",
      jsonLd: [
        posting,
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: lang === "en" ? "Home" : "Inicio", item: absoluteUrl(lang === "en" ? "/en" : "/") },
            { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl(FIXED_PATHS.blog[lang]) },
            { "@type": "ListItem", position: 3, name: post.title, item: canonical2 }
          ]
        }
      ]
    };
  }
  const page = data.page;
  if (!page || page.active === false || page.slug !== route.slug) return null;
  const pageLang = page.lang === "en" ? "en" : "es";
  if (pageLang !== route.lang) return null;
  const expectedKind = path === "/" || path === "/en" ? "home" : path === "/privacidad" || path === "/terminos" ? "legal" : "service";
  if (page.kind !== expectedKind) return null;
  if (expectedKind === "legal" && pageLang !== "es") return null;
  const canonicalPath = pagePath(page.slug, pageLang);
  const canonical = absoluteUrl(canonicalPath);
  const image = page.og_image_url || DEFAULT_IMAGE;
  const title = page.meta_title || page.h1 || DEFAULT_TITLE;
  const description = page.meta_description || page.subheadline || (pageLang === "en" ? DEFAULT_DESCRIPTION_EN : DEFAULT_DESCRIPTION);
  const jsonLd = [];
  if (page.kind === "home") jsonLd.push(organization(data.settings, image));
  if (page.kind === "service") {
    const name = page.h1 || title;
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "Service",
      name,
      description,
      provider: { "@id": ORG_ID },
      areaServed: ["NI", "US"],
      url: canonical
    });
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: pageLang === "en" ? "Home" : "Inicio", item: absoluteUrl(pageLang === "en" ? "/en" : "/") },
        { "@type": "ListItem", position: 2, name, item: canonical }
      ]
    });
  }
  const faq = faqBlock(data.faqs, page.slug);
  if (faq) jsonLd.push(faq);
  const meta = { title, description, canonical, lang: pageLang, image, noindex: !!page.noindex, jsonLd };
  if (page.kind === "home") meta.preloadImage = HERO_IMAGE;
  const alt = data.alt;
  const altLang = alt ? alt.lang === "en" ? "en" : "es" : null;
  if (page.alt_slug && alt && alt.slug === page.alt_slug && !alt.noindex && altLang !== pageLang) {
    meta.alternates = {
      [pageLang]: canonical,
      [other(pageLang)]: absoluteUrl(pagePath(page.alt_slug, other(pageLang)))
    };
  }
  return meta;
}

// server/render.ts
export const config = { runtime: "edge" };
var SHELL_TTL_MS = 6e4;
var TIMEOUT_MS = 3e3;
var REST_TIMEOUT_MS = 1500;
var DATA_TTL_MS = 6e4;
var shellCache = null;
var dataCache = /* @__PURE__ */ new Map();
var blogCache = /* @__PURE__ */ new Map();
var POST_COLS = "id,lang,alt_slug,published,focus_keyword,slug,title,seo_title,excerpt,published_at,updated_at,cover_url,cover_alt,tags,content_html";
async function blogData(base, key, slug, lang) {
  const cacheKey = `${lang}:${slug}`;
  const cached = blogCache.get(cacheKey);
  if (cached && Date.now() - cached.at < DATA_TTL_MS) return cached.data;
  const data = slug ? (await rest(base, key, `posts?slug=eq.${encodeURIComponent(slug)}&published=eq.true&select=${POST_COLS}&limit=1`))[0] ?? null : await rest(base, key, `posts?published=eq.true&lang=eq.${lang}&select=id,slug,title,excerpt,published_at,cover_url,cover_alt&order=published_at.desc&limit=100`);
  if (data !== null) {
    if (blogCache.size > 200) blogCache.clear();
    blogCache.set(cacheKey, { data, at: Date.now() });
  }
  return data;
}
var HTML_HEADERS = { "content-type": "text/html; charset=utf-8" };
async function getShell(req) {
  if (shellCache && Date.now() - shellCache.at < SHELL_TTL_MS) return shellCache.text;
  try {
    const cookie = req.headers.get("cookie");
    const res = await fetch(new URL("/index.html", req.url), {
      headers: cookie ? { cookie } : void 0,
      signal: AbortSignal.timeout(TIMEOUT_MS)
    });
    if (!res.ok) throw new Error(`shell ${res.status}`);
    const text = await res.text();
    shellCache = { text, at: Date.now() };
    return text;
  } catch {
    return shellCache?.text ?? null;
  }
}
function validPath(p) {
  return !!p && p.startsWith("/") && p.length <= 200 && !p.includes("//") && !p.includes("..");
}
async function rest(base, key, query) {
  const res = await fetch(`${base}/rest/v1/${query}`, {
    headers: { apikey: key, authorization: `Bearer ${key}`, accept: "application/json" },
    signal: AbortSignal.timeout(REST_TIMEOUT_MS)
  });
  if (!res.ok) throw new Error(`supabase ${res.status}`);
  return await res.json();
}
var PAGE_COLS = "slug,lang,kind,meta_title,meta_description,h1,subheadline,active,noindex,og_image_url,alt_slug";
function noindexShell(shell) {
  const tag = '<meta name="robots" content="noindex,nofollow" />';
  const re = /<meta\b[^>]*?\bname\s*=\s*["']robots["'][^>]*>/i;
  return re.test(shell) ? shell.replace(re, () => tag) : shell.replace(/<\/head\s*>/i, () => `${tag}</head>`);
}
async function handler(req) {
  const shell = await getShell(req);
  if (shell === null) {
    return new Response("Servicio no disponible", {
      status: 503,
      headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" }
    });
  }
  const notFound = () => new Response(noindexShell(shell), {
    status: 404,
    headers: { ...HTML_HEADERS, "cache-control": "public, s-maxage=60" }
  });
  const unmodified = () => new Response(stripIdentity(shell), { status: 200, headers: { ...HTML_HEADERS, "cache-control": "no-store" } });
  const params = new URL(req.url).searchParams;
  if (params.getAll("__p").length !== 1) return unmodified();
  const path = params.get("__p");
  if (!validPath(path)) return notFound();
  const route = routeForPath(path);
  if (!route) return notFound();
  let page = null;
  let faqs = [];
  let settings = null;
  let alt = null;
  let degraded = false;
  if (route.type === "page") {
    const base = process.env.VITE_SUPABASE_URL;
    const key = process.env.VITE_SUPABASE_ANON_KEY;
    if (!base || !key) return unmodified();
    const cached = dataCache.get(route.slug);
    if (cached && Date.now() - cached.at < DATA_TTL_MS) {
      ;
      ({ page, faqs, settings, alt } = cached.data);
    } else {
      const slug = encodeURIComponent(route.slug);
      const [p, f, s] = await Promise.allSettled([
        rest(base, key, `pages?slug=eq.${slug}&select=${PAGE_COLS}&limit=1`),
        rest(
          base,
          key,
          `faqs?page_slug=eq.${slug}&active=eq.true&select=page_slug,question,answer,active,sort&order=sort.asc`
        ),
        rest(base, key, "site_settings?select=phone,email,address,hours&limit=1")
      ]);
      if (p.status === "rejected") return unmodified();
      page = p.value[0] ?? null;
      if (f.status === "fulfilled") faqs = f.value;
      else degraded = true;
      if (s.status === "fulfilled") settings = s.value[0] ?? null;
      else degraded = true;
      if (page?.alt_slug) {
        try {
          alt = (await rest(
            base,
            key,
            `pages?slug=eq.${encodeURIComponent(page.alt_slug)}&select=slug,lang,noindex&limit=1`
          ))[0] ?? null;
        } catch {
          degraded = true;
        }
      }
      if (!degraded) dataCache.set(route.slug, { data: { page, faqs, settings, alt }, at: Date.now() });
    }
  }
  let post = null;
  let body = "";
  if (route.type === "post" || route.type === "blog") {
    const base = process.env.VITE_SUPABASE_URL;
    const key = process.env.VITE_SUPABASE_ANON_KEY;
    if (!base || !key) return unmodified();
    try {
      const data = await blogData(base, key, route.type === "post" ? route.slug : "", route.lang);
      if (route.type === "post") {
        post = data;
        if (post) body = postBody(post);
      } else body = blogIndexBody(data ?? [], route.lang);
    } catch {
      if (route.type === "post") return unmodified();
      degraded = true;
    }
    if (post?.alt_slug) {
      try {
        const other2 = await blogData(base, key, post.alt_slug, route.lang === "en" ? "es" : "en");
        if (other2) alt = { slug: other2.slug, lang: other2.lang ?? "es", noindex: null };
      } catch {
        degraded = true;
      }
    }
  }
  const meta = metaForPath(path, { page, faqs, settings, post, alt });
  if (!meta) {
    if (route.type === "post") return new Response(noindexShell(shell), { status: 404, headers: { ...HTML_HEADERS, "cache-control": "no-store" } });
    return notFound();
  }
  const head = renderHead(shell, meta);
  return new Response(body ? renderBody(head, body) : head, {
    status: 200,
    headers: {
      ...HTML_HEADERS,
      // Si faltó algo secundario (FAQ/ajustes) no se cachea una cabecera incompleta.
      "cache-control": degraded ? "no-store" : body ? "public, s-maxage=60, stale-while-revalidate=300" : "public, s-maxage=300, stale-while-revalidate=86400"
    }
  });
}
export {
  handler as default
};
