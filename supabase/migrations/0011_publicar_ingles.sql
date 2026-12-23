-- 0011_publicar_ingles.sql
-- Ejecutar SOLO cuando la rama feature/ingles ya esté desplegada: publica el inglés
-- y con eso aparece el botón Español / English.
-- Para ocultarlo otra vez: despublicar la página `home` en el panel (el botón desaparece del sitio en español).

begin;

update public.pages set active = true
where lang = 'en' and slug in ('home', 'plans', 'monthly-bookkeeping', 'quickbooks-setup', 'tax-compliance', 'personal-finance', 'certifications', 'training');

update public.posts set published = true
where lang = 'en' and slug in ('how-to-register-with-nicaragua-dgi', 'benefits-of-automating-with-quickbooks', 'how-to-prepare-for-annual-tax-filings');

commit;
