# AMC Hospitals — Pending Work

This file tracks content and features that still need to be built.
Each item links to the relevant file so a developer can jump straight in.

---

## Content

- [ ] **About Us page** — Write hospital history, mission, values, and leadership team content.
  File: `src/pages/AboutPage.tsx`

- [ ] **Departments page** — List all clinical departments with descriptions, icons, and links.
  File: `src/pages/DepartmentsPage.tsx`

- [ ] **Services page** — Expand services with individual service detail cards or sub-pages.
  File: `src/pages/ServicesPage.tsx`

- [ ] **Doctors page** — Add real physician profiles: photo, name, specialty, credentials, bio.
  File: `src/pages/DoctorsPage.tsx`

- [ ] **Contact page** — Move the contact form from the homepage into its own dedicated page.
  File: `src/pages/ContactPage.tsx` + `src/sections/Contact.tsx`

---

## Translations

- [ ] **Spanish (ES)** — Complete all string values in `src/i18n/es.ts`.
- [ ] **French (FR)** — Complete all string values in `src/i18n/fr.ts`.
- [ ] Verify translated pages render correctly in all three languages.

---

## Images

- [ ] Replace the hero image with a licensed or owned hospital photo.
  File: `src/sections/Hero.tsx` (imports from `src/assets/`)

- [ ] Replace Pexels stock images used in `Technology.tsx` and `About.tsx` with real facility photos.

- [ ] Add real headshots for each doctor on the Doctors page.

---

## Contact form

- [ ] Connect the contact form to a backend or email service (e.g. Resend, Formspree, Supabase Edge Function).
  File: `src/sections/Contact.tsx`

- [ ] Add server-side validation and spam protection (e.g. honeypot or Turnstile).

---

## SEO & metadata

- [ ] Add `<title>` and `<meta description>` tags per page using React Helmet or Vite-plugin-html.
- [ ] Add Open Graph and Twitter card tags.
- [ ] Create a `sitemap.xml` pointing to all routes under `/amc/`.
- [ ] Create `robots.txt`.

---

## Future features

- [ ] Doctor appointment booking flow (form → confirmation email → calendar).
- [ ] Patient portal login.
- [ ] Blog / health articles section.
- [ ] Google Maps embed on the Contact page.
- [ ] Cookie consent banner (GDPR).
- [ ] Accessibility audit (WCAG 2.1 AA).

---

## Infrastructure

- [ ] Set up CI/CD pipeline (e.g. GitHub Actions → build → deploy to Plesk via FTP/SSH).
- [ ] Configure HTTPS / SSL certificate in Plesk.
- [ ] Set cache headers for static assets in Apache config.
