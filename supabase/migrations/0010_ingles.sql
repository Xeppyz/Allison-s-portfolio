-- 0010_ingles.sql
-- Versión en inglés del sitio. Ejecutar ANTES de desplegar la rama feature/ingles.
-- No cambia nada visible: las páginas y artículos en inglés entran como BORRADOR.
-- Se publican con 0011_publicar_ingles.sql. Idempotente: se puede ejecutar más de una vez.

begin;

-- --------------------------------------------------------------- columnas

alter table public.site_settings
  add column if not exists hours_en text,
  add column if not exists address_en text,
  add column if not exists credentials_en jsonb default '[]'::jsonb;

alter table public.services
  add column if not exists title_en text,
  add column if not exists description_en text,
  add column if not exists details_en jsonb default '[]'::jsonb,
  add column if not exists link_en text;

alter table public.plans
  add column if not exists features_en jsonb default '[]'::jsonb;

alter table public.testimonials
  add column if not exists name_en text,
  add column if not exists position_en text,
  add column if not exists company_en text,
  add column if not exists quote_en text,
  add column if not exists problem_en text,
  add column if not exists benefit_en text,
  add column if not exists satisfaction_en text;

-- Cada artículo en inglés es una fila propia, enlazada con alt_slug (igual que pages).
alter table public.posts
  add column if not exists lang text not null default 'es' check (lang in ('es', 'en')),
  add column if not exists alt_slug text;

comment on column public.posts.alt_slug is 'slug del mismo artículo en el otro idioma';

-- ---------------------------------------------------------- site_settings

update public.site_settings
set credentials_en = '["CPA (CCPN, Nicaragua)", "QuickBooks ProAdvisor", "Master’s in Finance", "11 years of experience"]'::jsonb
where id = 1 and coalesce(credentials_en, '[]'::jsonb) = '[]'::jsonb;

-- ------------------------------------------------------------------ pages

insert into public.pages (slug, lang, kind, active, alt_slug, focus_keyword, meta_title, meta_description, h1, subheadline, benefits, wa_message) values
('home', 'en', 'home', false, 'inicio', 'bookkeeping',
 'Monthly Bookkeeping & QuickBooks in Nicaragua | Allison Silva',
 'CPA with 11 years of experience in Nicaragua and the U.S. Monthly bookkeeping, QuickBooks and tax compliance, with fast replies on WhatsApp.',
 'Know what your business earns, every month, with no fines or surprises.',
 'CPA with 11 years of experience in Nicaragua and the U.S.: monthly bookkeeping, QuickBooks and tax compliance, with fast replies on WhatsApp.',
 '[]'::jsonb,
 'Hi Allison, I saw your website and I would like the free financial assessment. My company is ____ and I need help with ____.'),
('plans', 'en', 'service', false, 'planes', 'plans',
 'Accounting Plans and Pricing | Allison Silva',
 'Monthly bookkeeping, U.S. LLC, certification and personal finance plans, with reference prices so you can choose the right one for you.',
 'Plans and pricing',
 'Choose the plan that fits your business, or ask for your free financial assessment on WhatsApp.',
 '[]'::jsonb,
 'Hi Allison, I saw your website and I would like the free financial assessment. My company is ____ and I need help with ____.'),
('monthly-bookkeeping', 'en', 'service', false, 'contabilidad-mensual', 'monthly bookkeeping',
 'Monthly Bookkeeping for Companies in Nicaragua | Allison Silva',
 'Up-to-date monthly bookkeeping, bank reconciliations and clear reports for your company in Nicaragua.',
 'Monthly bookkeeping for your company',
 'We keep your accounting records up to date with precision and detail.',
 '[{"title": "Daily recording", "text": "Daily recording of all business transactions"}, {"title": "Bank reconciliation", "text": "Monthly bank reconciliation"}, {"title": "Classified income and expenses", "text": "Proper classification of income and expenses"}]'::jsonb,
 'Hi, I want to get my company''s monthly bookkeeping in order.'),
('quickbooks-setup', 'en', 'service', false, 'quickbooks', 'QuickBooks',
 'QuickBooks Online: Migration and Cleanup | Allison Silva',
 'QuickBooks Online migration, cleanup and training, so your books stay organized and your team can use the system with confidence.',
 'QuickBooks Online setup and migration',
 'We set up, migrate and organize your books in QuickBooks Online, and train your team to use it.',
 '[{"title": "Migration", "text": "We move your accounting data to QuickBooks Online from your current system or spreadsheets."}, {"title": "Cleanup", "text": "We review and clean up accounts and records so you start from a reliable base."}, {"title": "Training", "text": "Your team learns to use QuickBooks day to day, with sessions adapted to your operation."}]'::jsonb,
 'Hi, I want to set up or migrate to QuickBooks Online.'),
('tax-compliance', 'en', 'service', false, 'cumplimiento-fiscal', 'tax compliance',
 'Tax Compliance in Nicaragua | Allison Silva',
 'Support with the DGI, tax returns and the tax calendar for small and medium-sized businesses in Nicaragua, with clear follow-up on what is due.',
 'Tax compliance for your company in Nicaragua',
 'We help you comply with the DGI (Nicaragua''s tax authority), file your returns and stay on top of your tax calendar.',
 '[{"title": "Dealing with the DGI", "text": "We support you with procedures and requests from Nicaragua''s tax authority (DGI)."}, {"title": "Tax returns", "text": "We prepare and file your returns according to your company''s obligations."}, {"title": "Tax calendar", "text": "We keep track of dates and obligations so nothing is missed."}]'::jsonb,
 'Hi, I need help with my company''s tax compliance in Nicaragua.'),
('personal-finance', 'en', 'service', false, 'finanzas-personales', 'personal finance',
 'Organize Your Personal Finances | Allison Silva',
 'Plans to organize your personal finances, understand your income and expenses, and stay on track with professional support.',
 'Organize your personal finances',
 'Plans that give you clarity on your income, expenses and obligations, with follow-up.',
 '[{"title": "Clarity", "text": "We organize your income, expenses and obligations so you can see where you stand."}, {"title": "A plan that fits you", "text": "Together we choose the plan that suits your personal situation."}, {"title": "Follow-up", "text": "We stay with you after the initial work so you keep the habit."}]'::jsonb,
 'Hi, I want to organize my personal finances.'),
('certifications', 'en', 'service', false, 'certificaciones', 'certifications',
 'Accounting Certifications in Nicaragua | Allison Silva',
 'Income, financial statement and inventory certifications for your paperwork, prepared according to what you need to submit.',
 'Accounting certifications',
 'Income, financial statement and inventory certifications, according to what you need to submit.',
 '[{"title": "Income", "text": "Income certification for your personal or business paperwork."}, {"title": "Financial statements", "text": "Certification of your company''s financial statements."}, {"title": "Inventories", "text": "Inventory certification to back up your stock."}]'::jsonb,
 'Hi, I need a certification of ____ (income, financial statements or inventories).'),
('training', 'en', 'service', false, 'capacitacion', 'training',
 'QuickBooks Training for Accounting Teams | Allison Silva',
 'Training in QuickBooks, US GAAP and U.S. taxes for LLCs, aimed at accounting teams that want to work with more confidence.',
 'Training for accounting teams',
 'QuickBooks, US GAAP and U.S. taxes for LLCs, explained for your team.',
 '[{"title": "QuickBooks", "text": "Hands-on sessions so your team can use QuickBooks in its daily work."}, {"title": "US GAAP", "text": "U.S. accounting principles applied to your team''s work."}, {"title": "LLC taxes", "text": "U.S. tax concepts for LLCs, with a practical focus."}]'::jsonb,
 'Hi, I would like QuickBooks training for my team.')
on conflict (slug) do nothing;

-- Enlace desde la página en español (llc-usa ya apunta a llc-bookkeeping desde la Fase 2)
update public.pages es set alt_slug = en.slug
from public.pages en
where en.lang = 'en' and en.alt_slug = es.slug and es.lang = 'es' and es.alt_slug is null;

-- --------------------------------------------------------------- services

update public.services s set
  title_en = v.title, description_en = v.description, details_en = v.details::jsonb, link_en = v.link
from (values
('Contabilidad mensual', 'Monthly bookkeeping',
 'We keep your accounting records up to date with precision and detail.',
 '["Daily recording of all business transactions", "Monthly bank reconciliation", "Proper classification of income and expenses", "Up-to-date accounting books", "Preparation of trial balances", "Organized filing of supporting documents"]',
 '/en/monthly-bookkeeping'),
('Implementación de QuickBooks', 'QuickBooks implementation',
 'We configure and optimize QuickBooks for your specific business.',
 '["Personalized initial system setup", "Chart of accounts tailored to your industry", "Product and service configuration", "Basic training on using the system", "Data migration from previous systems", "Technical support during the first 30 days"]',
 '/en/quickbooks-setup'),
('Control de ingresos y gastos', 'Income and expense tracking',
 'Detailed tracking of all your financial transactions.',
 '["Real-time cash flow monitoring", "Detailed categorization of all expenses", "Accounts receivable and payable tracking", "Profitability analysis by product or service", "Alerts for unusual or excessive expenses", "Monthly financial trend reports"]',
 '/en/contact'),
('Control fiscal y cumplimiento', 'Tax control and compliance',
 'We make sure you comply with all your tax obligations.',
 '["Preparation and filing of monthly tax returns", "Accurate income tax calculations", "Management of withholdings and advance payments", "Compliance with DGI obligations", "Tax planning advisory", "Representation before tax authorities"]',
 '/en/tax-compliance'),
('Reportes financieros mensuales', 'Monthly financial reports',
 'Clear and detailed reports for decision-making.',
 '["Income statement (profit and loss)", "Updated balance sheet", "Projected cash flow", "Key financial indicator analysis", "Comparison with previous periods", "Recommendations for financial improvement"]',
 '/en/contact'),
('Certificaciones', 'Certifications',
 'Accounting certifications for your paperwork, according to what you need to submit.',
 '["Income certification for individuals", "Financial statement certification", "Inventory certification", "WhatsApp support to define the scope"]',
 '/en/certifications'),
('Capacitación', 'Training',
 'Hands-on training so your team makes good use of its accounting system.',
 '["QuickBooks training for your team", "Sessions adapted to your operation", "Guidance on good bookkeeping practices"]',
 '/en/training'),
('Finanzas personales', 'Personal finance',
 'Organize your income, expenses and goals with professional support.',
 '["Review of your income and expenses", "A plan to organize your money", "Tools and templates for tracking", "Support to stay organized"]',
 '/en/personal-finance')
) as v(es, title, description, details, link)
where s.title = v.es and s.title_en is null;

-- ------------------------------------------------------------------ plans

update public.plans p set name_en = v.name, price_text_en = v.price, description_en = v.description
from (values
('plan-emprendedor', 'Entrepreneur Plan', 'From US$199 per month', 'Organization, control and advice for entrepreneurs.'),
('plan-pyme', 'Small Business Plan', 'From US$299 per month', 'Monthly bookkeeping for small and medium-sized businesses.'),
('plan-corporativo', 'Corporate Plan', 'From US$750 per month, depending on transaction volume', 'Monthly bookkeeping for companies with a high volume of transactions.'),
('finanzas-personales', 'Personal finance', '“Organize your money” plan US$99; with app and Excel templates US$149; 3-month follow-up US$120 (price to be confirmed)', 'Organize your personal finances with professional support.'),
('certificacion-ingresos', 'Income certification for individuals', 'US$50', 'Income certification for individuals.'),
('certificacion-estados-financieros', 'Financial statement certification', 'From US$150 depending on tax regime, periods and purpose', 'Financial statement certification according to your tax regime and needs.'),
('certificacion-inventarios', 'Inventory certification', 'Quote on WhatsApp (price to be defined)', 'Inventory certification.'),
('chequeo-salud-contable', 'Accounting health check', 'US$99, credited toward the first month of your plan', 'A review of the state of your books.'),
('diagnostico-financiero', '30-minute financial assessment', 'Free', 'A 30-minute conversation to understand your business''s situation.')
) as v(slug, name, price, description)
where p.slug = v.slug and p.name_en is null;

-- ----------------------------------------------------------- testimonials
-- Traducciones que ya tenía el sitio anterior, con correcciones menores.

update public.testimonials t set
  name_en = v.name_en, position_en = v.position, company_en = v.company,
  quote_en = v.quote, problem_en = v.problem, benefit_en = v.benefit, satisfaction_en = v.satisfaction
from (values
('David Silva Briceño', null, null, null,
 'Satisfactory results: the response time was just what I needed.',
 'I needed support with some income certifications, but with a fast service.',
 'Satisfactory results: the response time was just what I needed.',
 'Yes, I would recommend it, because of the quality of the service and the professionalism with which the work was done.'),
('Dean Largaespada', null, null, null,
 'Now I can see how much we are billing and spending, in which categories, and what our profitability is.',
 'We did not have clear accounting or a clear view of our profitability.',
 'Now I can see how much we are billing and spending, in which categories, and what our profitability is.',
 'Yes, because you have carried out your work with transparency and quality.'),
('Bruce Lampson', null, null, null,
 'We achieved much more organized accounting processes, up-to-date financial information and timely advice for decision-making.',
 'We needed clearer and more precise control of the company’s accounting, with reliable financial reports and tax compliance without errors or delays.',
 'We achieved much more organized accounting processes, up-to-date financial information and timely advice for decision-making. We also feel at ease knowing that everything is in order with our tax obligations.',
 'Definitely yes, because they offer a professional, reliable and personalized service that truly helps companies focus on their growth while they take care of the accounting side.'),
('Leslie Xaviera Martínez Benavides', null, 'Accounting Manager', null,
 'Quality, personalized attention for staff training in accounting system implementation.',
 'Accounting systems.',
 'Excellent service.',
 'Yes, because it is personalized and high quality.'),
('Anónimo', 'Anonymous', null, 'Regional company, materials export sector',
 'She guided us in structuring our accounting department to achieve good traceability.',
 'Organization within the accounting team: we did not have defined roles or responsibilities.',
 'She guided us in structuring our accounting department to achieve good traceability.',
 'Yes. Allison stands out for her professionalism and curiosity. She wants to understand every step of your operational process in order to give you the best solution.'),
('Julio Rodriguez', null, 'General Manager', null,
 'Punctuality, relevant advice and consistency.',
 'I needed someone reliable to handle the company’s accounting.',
 'Punctuality, relevant advice and consistency.',
 'Definitely YES. Because of the values you have as an accounting services provider and the professionalism that characterizes you.')
) as v(name, name_en, position, company, quote, problem, benefit, satisfaction)
where t.name = v.name and t.quote_en is null;

-- ------------------------------------------------------------------- faqs

insert into public.faqs (sort, page_slug, question, answer)
select v.sort, v.page_slug, v.question, v.answer
from (values
(1, 'home', 'What does the free financial assessment include?', 'It is a short conversation on WhatsApp to understand your business''s situation and guide you on the next step.'),
(2, 'home', 'How will you assist me?', 'We assist you on WhatsApp, with fast replies. Write to us and we will tell you how to proceed.'),
(3, 'home', 'Do you work with companies outside Nicaragua?', 'Yes, we also support companies operating in the U.S. Write to us and we will review your case.'),
(1, 'quickbooks-setup', 'What does the QuickBooks Online implementation include?', 'It includes the initial setup, the migration of your data, the cleanup of your records and training for your team. The exact scope depends on your case.'),
(2, 'quickbooks-setup', 'Can I migrate from another system or from Excel?', 'Yes. We review your current data and define how to move it to QuickBooks Online.'),
(3, 'quickbooks-setup', 'How much does the service cost?', 'Every project is different, so we do not publish a fixed price. Write to us on WhatsApp and we will guide you based on your situation.'),
(1, 'tax-compliance', 'What kind of companies is this service for?', 'It is designed for small and medium-sized businesses in Nicaragua that need to keep their tax obligations up to date.'),
(2, 'tax-compliance', 'Which tax obligations can you review?', 'We review your tax returns and the tax calendar that applies to your company. The specific obligations depend on your situation.'),
(3, 'tax-compliance', 'How do I get started?', 'Write to us on WhatsApp for an initial assessment to see what your company needs.'),
(1, 'personal-finance', 'What do the personal finance plans include?', 'The plans help you organize your finances and keep track of them. The details of each plan are on this page.'),
(2, 'personal-finance', 'Do I need any previous knowledge?', 'No. We start from your current situation and move forward step by step.'),
(3, 'personal-finance', 'How do I get started?', 'Write to us on WhatsApp and we will help you find the plan that suits you.'),
(1, 'certifications', 'What certifications do you offer?', 'Income, financial statement and inventory certifications.'),
(2, 'certifications', 'What do I need to request one?', 'It depends on the type of certification. Write to us and we will tell you what information to gather.'),
(3, 'certifications', 'How long does it take?', 'Timing depends on the type of certification and the information available. Ask us on WhatsApp.'),
(1, 'training', 'Who is the training for?', 'Accounting teams that work, or want to work, with QuickBooks, US GAAP and U.S. LLC taxes.'),
(2, 'training', 'Can it be adapted to our operation?', 'Yes. We adjust the sessions to what your team needs.'),
(3, 'training', 'How do we schedule the sessions?', 'Write to us on WhatsApp with the size of your team and the topic you are interested in.')
) as v(sort, page_slug, question, answer)
where not exists (select 1 from public.faqs f where f.page_slug = v.page_slug and f.question = v.question);

-- ------------------------------------------------------------------ posts
-- Los tres artículos ya estaban traducidos en el sitio anterior.

insert into public.posts (slug, lang, alt_slug, title, seo_title, excerpt, focus_keyword, cover_url, cover_alt, tags, published, published_at, content_html) values
('how-to-register-with-nicaragua-dgi', 'en', 'pasos-para-inscribirse-ante-la-dgi-de-nicaragua',
 'Steps to Register with Nicaragua’s DGI',
 'How to Register with Nicaragua’s DGI',
 'Practical guide to register with Nicaragua’s tax authority (DGI), obtain your RUC and meet your tax obligations from day one.',
 'DGI', '/blog/inscripcion-dgi.webp', 'Tax calendar and documents on a desk',
 '{Nicaragua,DGI,RUC,"Tax compliance"}', false, '2024-02-01',
 $html$<p>If you are starting a business in Nicaragua, one of the first legal requirements is registering with the Dirección General de Ingresos (DGI), the country’s tax authority. This process allows you to obtain your RUC (Unique Taxpayer Registry) and comply with your tax obligations as established by the Tax Code and the Tax Concertation Law.</p>
<h2>Main steps</h2>
<ol>
<li><p><strong>Define the taxpayer type</strong> – Individual or legal entity, depending on your business.</p></li>
<li><p><strong>Gather the required documentation</strong> – National ID, registered articles of incorporation; this process must be carried out in person; proof of owned or leased premises; municipal RTN.</p></li>
<li><p><strong>Complete the registration form</strong> – Provided at DGI offices or available online.</p></li>
<li><p><strong>Submit and validate your information</strong> – An officer reviews the documents and assigns your RUC number.</p></li>
<li><p><strong>Obtain your RUC and access key</strong> – You will then be able to file taxes, issue authorized invoices and meet your tax obligations.</p></li>
</ol>
<p>Completing this step is essential for operating legally in Nicaragua. At Allison Silva Taxes and Accounting, we support clients at every stage of their <a href="/en/tax-compliance">tax compliance</a> to ensure a correct process.</p>$html$),
('benefits-of-automating-with-quickbooks', 'en', 'ventajas-de-automatizar-e-integrar-quickbooks',
 'Benefits of Automating and Integrating QuickBooks as Your Accounting System',
 'Benefits of Automating with QuickBooks',
 'Optimize processes, reduce errors and support your company’s tax compliance by adopting QuickBooks Online as your accounting system.',
 'QuickBooks', '/blog/quickbooks.webp', 'Accounting software screen with financial reports',
 '{QuickBooks,Automation,Accounting,Technology}', false, '2024-02-10',
 $html$<p>Manual accounting can be inefficient and error-prone. By adopting technology such as QuickBooks Online, your company can stay compliant while optimizing its processes.</p>
<h2>Key benefits of QuickBooks</h2>
<ul>
<li><p><strong>Task automation</strong> – Faster recording of income, expenses and bank reconciliations.</p></li>
<li><p><strong>Tax compliance</strong> – Organized financial reports aligned with local and international obligations.</p></li>
<li><p><strong>Real-time access</strong> – Information available anywhere to support decision-making.</p></li>
<li><p><strong>Error reduction</strong> – Minimizes the risk of omissions and duplicate records.</p></li>
<li><p><strong>Integration with other tools</strong> – Connects with invoicing, banks and payroll.</p></li>
</ul>
<p>At Allison Silva Taxes and Accounting, we help you <a href="/en/quickbooks-setup">implement QuickBooks</a> strategically, for efficiency and tax compliance.</p>$html$),
('how-to-prepare-for-annual-tax-filings', 'en', 'como-prepararse-para-las-declaraciones-anuales-ca-y-eeuu',
 'How to Prepare for Annual Tax Filings in Central America and the United States',
 'Annual Tax Filings in CA and the U.S.',
 'Key steps to prepare your annual tax filings in Central America and the United States, avoid penalties and meet your obligations on time.',
 'annual tax filings', '/blog/declaraciones-anuales.png', 'Accounting documents prepared for the annual tax return',
 '{"Annual tax filings","Central America","United States",Compliance}', false, '2024-02-20',
 $html$<p>Annual tax filings are required by law in both Central America and the United States. Preparing early is key to avoiding penalties and staying compliant.</p>
<h2>Key recommendations</h2>
<ol>
<li><p><strong>Keep organized accounting records</strong> – Up-to-date invoices, receipts and bank statements.</p></li>
<li><p><strong>Identify your tax obligations</strong> – In Central America: income tax and VAT/ITBMS; in the U.S.: federal income tax, state tax and sales tax, as applicable.</p></li>
<li><p><strong>Review allowable deductions</strong> – Operating expenses, depreciation and the benefits that apply in each country.</p></li>
<li><p><strong>Use technology tools</strong> – QuickBooks or other software that makes reporting easier.</p></li>
<li><p><strong>Consult an expert</strong> – Regulations change frequently, so professional advice is recommended.</p></li>
</ol>
<p>At Allison Silva Taxes and Accounting, we support businesses and individuals in meeting their tax obligations locally and internationally. See our <a href="/en/plans">plans</a>.</p>$html$)
on conflict (slug) do nothing;

update public.posts es set alt_slug = en.slug
from public.posts en
where en.lang = 'en' and en.alt_slug = es.slug and es.lang = 'es' and es.alt_slug is null;

commit;
