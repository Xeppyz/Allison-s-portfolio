import { useStrings, type Lang } from "../lib/strings"

interface Copy {
  title: string
  subtitle: string
  bio: string
  education: string
  growth: string
  certifications: string[]
  milestones: { title: string; year: string; description: string }[]
}

const COPY: Record<Lang, Copy> = {
  es: {
    title: "Acerca de Nosotros",
    subtitle: "Nuestra Historia",
    bio: "Allison Silva es Contadora Pública Autorizada (CPA), graduada de la Universidad Centroamericana (UCA) y Máster en Finanzas. Cuenta con más de 10 años de experiencia en contabilidad, tributación y consultoría financiera, además de posgrados especializados en tributación en Estados Unidos, Panamá, Costa Rica y Nicaragua. Su sólida formación y visión estratégica le han permitido asesorar a empresas de diferentes sectores en la optimización fiscal, implementación de sistemas contables y elaboración de reportes financieros de alto valor para la toma de decisiones.",
    education: "Educación y Certificaciones",
    growth: "Nuestro Crecimiento",
    certifications: [
      "CPA (Certified Public Accountant)",
      "QuickBooks ProAdvisor",
      "Maestría en Finanzas",
      "Diplomado en Tributación en Panamá y Costa Rica",
    ],
    milestones: [
      {
        title: "Fundación de la Empresa",
        year: "2024",
        description:
          "Motivada por ofrecer un servicio cercano y de excelencia, en el año 2024 Allison fundó Allison Silva Taxes & Accounting. La empresa nació con el propósito de brindar a emprendedores, pymes y corporaciones un acompañamiento integral en contabilidad, cumplimiento tributario y control financiero, con la premisa de que la gestión contable no debe ser vista como un gasto, sino como una inversión en crecimiento y sostenibilidad.",
      },
      {
        title: "Expansión del Equipo",
        year: "2025",
        description:
          "Con el tiempo el  proyecto evolucionó a un equipo multidisciplinario de profesionales comprometidos en apoyar a clientes en Nicaragua, Panamá y otros países de la región. Este crecimiento ha permitido integrar servicios adicionales como migración de sistemas contables a QuickBooks, diseño de procesos internos, manuales contables, consultoría estratégica y reportes financieros personalizados.",
      },
      {
        title: "Crecimiento Sostenido",
        year: "2025",
        description:
          "La misión de Allison Silva Taxes & Accounting es transformar la contabilidad de un gasto a una inversión estratégica, ayudando a sus clientes a crecer con datos financieros confiables y planificación inteligente. El objetivo a futuro es continuar expandiendo la cartera de servicios, fortaleciendo la presencia internacional y acompañando a empresas en su transformación financiera y digital, siempre con un estándar de calidad y confianza con el que se distingue.",
      },
    ],
  },
  en: {
    title: "About Us",
    subtitle: "Our Story",
    bio: "Allison Silva is a Certified Public Accountant (CPA) who graduated from the Central American University (UCA) and holds a Master’s degree in Finance. She has over 10 years of experience in accounting, taxation and financial consulting, in addition to specialized postgraduate studies in taxation in the United States, Panama, Costa Rica and Nicaragua. Her solid academic background and strategic vision have enabled her to advise companies from various industries on tax optimization, the implementation of accounting systems and the preparation of high-value financial reports for decision-making.",
    education: "Education and Certifications",
    growth: "Our Growth",
    certifications: [
      "CPA (Certified Public Accountant)",
      "QuickBooks ProAdvisor",
      "Master’s in Finance",
      "Diploma in Taxation in Panama and Costa Rica",
    ],
    milestones: [
      {
        title: "Company Founding",
        year: "2024",
        description:
          "Driven to offer a close, high-quality service, Allison founded Allison Silva Taxes & Accounting in 2024. The firm was created to give entrepreneurs, small and medium-sized businesses and corporations comprehensive support in accounting, tax compliance and financial control, under the premise that accounting should not be seen as an expense, but as an investment in growth and sustainability.",
      },
      {
        title: "Team Expansion",
        year: "2025",
        description:
          "Over time, the project evolved into a multidisciplinary team of professionals committed to supporting clients in Nicaragua, Panama and other countries in the region. This growth has made it possible to add services such as migrating accounting systems to QuickBooks, designing internal processes, accounting manuals, strategic consulting and customized financial reporting.",
      },
      {
        title: "Sustained Growth",
        year: "2025",
        description:
          "The mission of Allison Silva Taxes & Accounting is to transform accounting from an expense into a strategic investment, helping clients grow with reliable financial data and smart planning. Looking ahead, the goal is to keep expanding the service portfolio, strengthen the firm’s international presence and support companies in their financial and digital transformation, always with the standard of quality and trust that sets it apart.",
      },
    ],
  },
}

export function About() {
  const { lang, t } = useStrings()
  const copy = COPY[lang]

  return (
    <section id="about" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-3xl space-y-5 text-center">
          <span aria-hidden="true" className="mx-auto block h-px w-16 bg-taupe" />
          <h2 className="text-3xl font-medium text-navy lg:text-5xl">{copy.title}</h2>
          <p className="text-lg text-navy/70">{copy.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-2xl font-medium text-navy lg:text-3xl">Allison Silva, CPA</h3>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-taupe-deep">{t.cargo}</p>
            </div>
            <p className="break-words leading-relaxed text-navy/75">
              {copy.bio}
            </p>
            <div className="border-t border-navy/10 pt-6">
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-taupe-deep">
                {copy.education}
              </h4>
              <ul className="flex flex-wrap gap-2">
                {copy.certifications.map((cert) => (
                  <li
                    key={cert}
                    className="rounded-full border border-navy/15 px-3 py-1.5 text-sm text-navy/80"
                  >
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h4 className="mb-8 font-serif text-2xl font-medium text-navy">{copy.growth}</h4>
            <ol className="space-y-10 border-l border-navy/15 pl-8">
              {copy.milestones.map((milestone) => (
                <li key={milestone.title} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.2rem] top-2.5 h-2 w-2 rounded-full bg-taupe"
                  />
                  <p className="font-serif text-xl text-taupe-deep">{milestone.year}</p>
                  <h5 className="mt-1 break-words text-lg font-semibold text-navy">{milestone.title}</h5>
                  <p className="mt-2 break-words leading-relaxed text-navy/75">{milestone.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
