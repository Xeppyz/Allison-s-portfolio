export type FieldKind =
  | 'text' | 'textarea' | 'bool' | 'date' | 'select'
  | 'list' | 'pairs' | 'tags' | 'image' | 'number'

export type Field = {
  name: string
  label: string
  kind: FieldKind
  options?: string[]
  help?: string
}

export type TableDef = {
  label: string
  titleField: string
  fields: Field[]
  single?: boolean
}

const EN_HELP = 'Se usa en las páginas en inglés. Vacío = se muestra el texto en español'

const sort: Field = { name: 'sort', label: 'Orden', kind: 'number', help: 'Número menor aparece primero' }
const active: Field = { name: 'active', label: 'Activo', kind: 'bool', help: 'Si se desmarca, no se muestra en el sitio' }

export const tables: Record<string, TableDef> = {
  site_settings: {
    label: 'Datos del sitio',
    titleField: 'email',
    single: true,
    fields: [
      { name: 'whatsapp_number', label: 'Número de WhatsApp', kind: 'text', help: 'Con código de país. Si se deja vacío, el sitio no muestra botones de WhatsApp' },
      { name: 'phone', label: 'Teléfono', kind: 'text' },
      { name: 'email', label: 'Correo', kind: 'text' },
      { name: 'hours', label: 'Horario', kind: 'text' },
      { name: 'address', label: 'Dirección', kind: 'text' },
      { name: 'gbp_url', label: 'Enlace de Google Business', kind: 'text' },
      { name: 'gtm_id', label: 'ID de Google Tag Manager', kind: 'text', help: 'Formato GTM-XXXXXXX. Vacío = sin seguimiento' },
      { name: 'credentials', label: 'Credenciales', kind: 'list' },
      { name: 'hours_en', label: 'Horario (inglés)', kind: 'text', help: EN_HELP },
      { name: 'address_en', label: 'Dirección (inglés)', kind: 'text', help: EN_HELP },
      { name: 'credentials_en', label: 'Credenciales (inglés)', kind: 'list', help: EN_HELP },
    ],
  },
  pages: {
    label: 'Páginas',
    titleField: 'slug',
    fields: [
      { name: 'slug', label: 'Dirección (slug)', kind: 'text' },
      { name: 'kind', label: 'Tipo de página', kind: 'select', options: ['home', 'service', 'legal'] },
      { name: 'active', label: 'Publicada', kind: 'bool', help: 'Si se desmarca queda como borrador: solo la ves tú con la sesión iniciada' },
      { name: 'lang', label: 'Idioma', kind: 'select', options: ['es', 'en'], help: 'Las páginas en inglés se publican en /en/dirección' },
      { name: 'alt_slug', label: 'Misma página en el otro idioma', kind: 'text', help: 'Dirección (slug) de la versión en el otro idioma. El botón Español / English lleva a esa página' },
      { name: 'focus_keyword', label: 'Palabra clave principal', kind: 'text', help: 'La búsqueda por la que quieres aparecer. Se usa para el puntaje SEO' },
      { name: 'meta_title', label: 'Título para Google', kind: 'text' },
      { name: 'meta_description', label: 'Descripción para Google', kind: 'textarea' },
      { name: 'h1', label: 'Título principal', kind: 'text' },
      { name: 'subheadline', label: 'Subtítulo', kind: 'textarea' },
      { name: 'benefits', label: 'Beneficios', kind: 'pairs' },
      { name: 'bonus_text', label: 'Texto del bono', kind: 'text' },
      { name: 'bonus_deadline', label: 'Fecha límite del bono', kind: 'date' },
      { name: 'guarantee', label: 'Garantía', kind: 'textarea' },
      { name: 'wa_message', label: 'Mensaje de WhatsApp', kind: 'textarea' },
      { name: 'legal_note', label: 'Aviso legal', kind: 'textarea', help: 'Se muestra al final de la página, en letra pequeña' },
      { name: 'og_image_url', label: 'Imagen al compartir', kind: 'image', help: '1200 × 630 px. Si se deja vacía se usa la imagen general del sitio' },
      { name: 'noindex', label: 'Ocultar de Google', kind: 'bool' },
      { name: 'body', label: 'Texto de la página', kind: 'textarea', help: 'Solo para páginas legales. Deja una línea en blanco entre párrafos; una línea que empieza con ## es un título' },
    ],
  },
  services: {
    label: 'Servicios',
    titleField: 'title',
    fields: [
      { name: 'title', label: 'Título', kind: 'text' },
      { name: 'description', label: 'Descripción', kind: 'textarea' },
      { name: 'details', label: 'Detalles', kind: 'list' },
      { name: 'link', label: 'Enlace', kind: 'text', help: 'Ruta interna, por ejemplo /contabilidad-mensual' },
      { name: 'title_en', label: 'Título (inglés)', kind: 'text', help: EN_HELP },
      { name: 'description_en', label: 'Descripción (inglés)', kind: 'textarea', help: EN_HELP },
      { name: 'details_en', label: 'Detalles (inglés)', kind: 'list', help: EN_HELP },
      { name: 'link_en', label: 'Enlace (inglés)', kind: 'text', help: 'Ruta interna, por ejemplo /en/monthly-bookkeeping' },
      sort,
      active,
    ],
  },
  plans: {
    label: 'Planes',
    titleField: 'name',
    fields: [
      { name: 'slug', label: 'Identificador (slug)', kind: 'text' },
      { name: 'name', label: 'Nombre', kind: 'text' },
      { name: 'price_text', label: 'Precio', kind: 'text', help: 'Tal como se verá, por ejemplo: Desde US$199 al mes' },
      { name: 'description', label: 'Descripción', kind: 'textarea' },
      { name: 'name_en', label: 'Nombre (inglés)', kind: 'text', help: 'Solo se usa en páginas en inglés' },
      { name: 'price_text_en', label: 'Precio (inglés)', kind: 'text', help: 'Solo se usa en páginas en inglés' },
      { name: 'description_en', label: 'Descripción (inglés)', kind: 'textarea', help: 'Solo se usa en páginas en inglés' },
      { name: 'features', label: 'Qué incluye', kind: 'list' },
      { name: 'features_en', label: 'Qué incluye (inglés)', kind: 'list', help: EN_HELP },
      { name: 'group', label: 'Grupo', kind: 'select', options: ['empresa', 'llc', 'personal', 'certificacion', 'addon'] },
      { name: 'cta', label: 'Botón', kind: 'select', options: ['planes', 'whatsapp'] },
      { name: 'page_slugs', label: 'Páginas donde aparece', kind: 'tags', help: 'Por ejemplo: inicio, planes, contabilidad-mensual. La versión en inglés de cada página muestra los mismos planes' },
      sort,
      active,
    ],
  },
  testimonials: {
    label: 'Testimonios',
    titleField: 'name',
    fields: [
      { name: 'name', label: 'Nombre', kind: 'text' },
      { name: 'position', label: 'Cargo', kind: 'text' },
      { name: 'company', label: 'Empresa', kind: 'text' },
      { name: 'quote', label: 'Testimonio', kind: 'textarea' },
      { name: 'problem', label: 'Problema', kind: 'textarea' },
      { name: 'benefit', label: 'Beneficio', kind: 'textarea' },
      { name: 'satisfaction', label: 'Satisfacción', kind: 'textarea' },
      { name: 'name_en', label: 'Nombre (inglés)', kind: 'text', help: 'Solo si cambia, por ejemplo: Anónimo / Anonymous' },
      { name: 'position_en', label: 'Cargo (inglés)', kind: 'text', help: EN_HELP },
      { name: 'company_en', label: 'Empresa (inglés)', kind: 'text', help: 'Solo si cambia' },
      { name: 'quote_en', label: 'Testimonio (inglés)', kind: 'textarea', help: EN_HELP },
      { name: 'problem_en', label: 'Problema (inglés)', kind: 'textarea', help: EN_HELP },
      { name: 'benefit_en', label: 'Beneficio (inglés)', kind: 'textarea', help: EN_HELP },
      { name: 'satisfaction_en', label: 'Satisfacción (inglés)', kind: 'textarea', help: EN_HELP },
      { name: 'photo_url', label: 'Foto', kind: 'image' },
      { name: 'logo_url', label: 'Logo', kind: 'image' },
      { name: 'authorized', label: 'Autorizado', kind: 'bool', help: 'Marcar solo con permiso escrito del cliente' },
      sort,
      active,
    ],
  },
  faqs: {
    label: 'Preguntas frecuentes',
    titleField: 'question',
    fields: [
      { name: 'page_slug', label: 'Página', kind: 'text', help: 'Página donde aparece, por ejemplo: inicio. En inglés: home' },
      { name: 'question', label: 'Pregunta', kind: 'text' },
      { name: 'answer', label: 'Respuesta', kind: 'textarea' },
      sort,
      active,
    ],
  },
}
