# AMC Hospitals — Website

Premium hospital landing site built with React, TypeScript, Tailwind CSS, and Framer Motion.
Designed as a multi-page website deployed under `/amc/` on a Plesk/Apache server.

---

## Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + TypeScript |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 |
| Animations | Framer Motion |
| Routing | React Router DOM v7 |
| Icons | Lucide React |
| i18n | Custom context + dictionary files |

---

## Project structure

```
src/
  assets/          Static images (logo, hero photo)
  components/      Shared UI components
    Navbar.tsx       Top navigation (uses React Router Link)
    PageShell.tsx    Layout wrapper for inner pages (Navbar + Footer)
    PlaceholderHero.tsx  Reusable hero for pages under construction
    Reveal.tsx       Scroll-triggered fade-in animation wrapper
    SectionHeader.tsx  Eyebrow + title + subtitle block
    LanguageSwitcher.tsx
    WhatsAppFloat.tsx
  context/
    LanguageContext.tsx  Global language state + hook
  i18n/
    en.ts            English dictionary (source of truth)
    es.ts            Spanish dictionary (partial — needs completion)
    fr.ts            French dictionary (partial — needs completion)
    index.ts         Exports LANGUAGES array and dictionaries map
  pages/             One file per route
    HomePage.tsx      / (full landing page)
    AboutPage.tsx     /about
    DepartmentsPage.tsx /departments
    ServicesPage.tsx  /services
    DoctorsPage.tsx   /doctors
    ContactPage.tsx   /contact
  sections/          Landing page section components
    Hero.tsx
    About.tsx
    Services.tsx
    Specialties.tsx
    Emergency.tsx
    Technology.tsx
    Stats.tsx
    Team.tsx
    Testimonials.tsx
    Faq.tsx
    Contact.tsx
    Footer.tsx
  App.tsx            Router root — maps paths to page components
  main.tsx           React entry point
  index.css          Tailwind + global styles + custom utilities
public/
  .htaccess          Apache rewrite rules for SPA on Plesk (base: /amc/)
```

---

## Routing

React Router DOM v7 with `BrowserRouter` and `basename="/amc"`.

Routes defined in `src/App.tsx`:

| Path | Component | Status |
|------|-----------|--------|
| `/` | `HomePage` | Complete |
| `/about` | `AboutPage` | Placeholder |
| `/departments` | `DepartmentsPage` | Placeholder |
| `/services` | `ServicesPage` | Placeholder |
| `/doctors` | `DoctorsPage` | Placeholder |
| `/contact` | `ContactPage` | Placeholder |

### Adding a new page

1. Create `src/pages/NewPage.tsx` using `PageShell` as the layout wrapper.
2. Add a `<Route path="/new-page" element={<NewPage />} />` in `App.tsx`.
3. Add the link to the `links` array in `Navbar.tsx`.

---

## i18n (internationalisation)

Language is stored in `localStorage` (`amc_lang`) and auto-detected from the browser locale on first visit.

### Files

- `src/i18n/en.ts` — English. This is the **source of truth** TypeScript type (`Dictionary`).
- `src/i18n/es.ts` — Spanish. Must satisfy the full `Dictionary` type.
- `src/i18n/fr.ts` — French. Must satisfy the full `Dictionary` type.

### How to complete a translation

Open `src/i18n/es.ts` (or `fr.ts`) and replace every string value with the translated version.
TypeScript will show an error for any missing or incorrectly typed key.

### How to add a new language

1. Add a new file `src/i18n/xx.ts` that satisfies `Dictionary`.
2. Import and add it to `dictionaries` in `src/i18n/index.ts`.
3. Add an entry to the `LANGUAGES` array in the same file.

### How to add a translation key

1. Add the key and an English value to `src/i18n/en.ts`.
2. Add the same key to `es.ts` and `fr.ts`.
3. TypeScript will flag all three files if the shape diverges.

---

## How to add content to a placeholder page

Each placeholder page (e.g. `AboutPage.tsx`) currently renders `<PlaceholderHero>` inside `<PageShell>`.

To build it out:

1. Remove `<PlaceholderHero>` and the import.
2. Add section components below the `<PageShell>` opening tag, following the same pattern used in `HomePage.tsx`.
3. Create new section files in `src/sections/` if needed, or reuse existing ones.
4. Add the new copy to the translation files.

---

## Build

```bash
npm install
npm run dev       # local development server
npm run build     # production build → dist/
npm run preview   # preview the production build locally
npm run typecheck # TypeScript check without emitting
```

---

## Deploy to Plesk under `/amc/`

The `vite.config.ts` already sets `base: '/amc/'`.

1. Run `npm run build`.
2. Upload the entire `dist/` folder to your Plesk file manager at `/httpdocs/amc/` (or the equivalent document root subdirectory).
3. The `public/.htaccess` is copied to `dist/.htaccess` automatically by Vite.
   It enables the Apache `mod_rewrite` SPA fallback so direct URL access (e.g. `/amc/about`) works.
4. Ensure Apache `mod_rewrite` is enabled in Plesk → Apache & nginx Settings.

### If deploying to a root domain instead

Change `base` in `vite.config.ts` from `'/amc/'` to `'/'` and update `RewriteBase` in `public/.htaccess` to `/`.
