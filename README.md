# FifaBest — Football for Every Kid

A static marketing site for a kids' football program and its donation foundation,
built with **React + Vite + Tailwind CSS**. Theme colors: **red & blue**.

## Quick start

```bash
npm install
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build -> dist/  (static, deploy anywhere)
npm run preview  # preview the production build
npm run lint     # run oxlint
```

> Requires Node.js **20.19+ or 22.12+** (Vite 8).

## Pages

| Route         | Page        | What it does                                             |
|---------------|-------------|---------------------------------------------------------|
| `/`           | Home        | Hero, "what we do" highlights, stats, how-it-works, CTA |
| `/program`    | The Program | Why join, age groups, weekly schedule                   |
| `/foundation` | Foundation  | Mission, where donations go, impact stats, testimonial  |
| `/donate`     | Donate      | Interactive donation form with live impact panel (demo) |
| `/gallery`    | Gallery     | Photo grid (emoji placeholders — swap for real photos)  |
| `/contact`    | Contact     | Contact details + demo enquiry form                     |
| `*`           | NotFound    | 404 page                                                |

## Structure

```
src/
  components/
    Navbar.jsx        # sticky nav + mobile menu
    Footer.jsx        # site footer
    PageHero.jsx      # reusable page banner
    ScrollToTop.jsx   # scrolls to top on route change
  pages/              # one file per route (see table above)
  index.css           # Tailwind import + brand theme tokens + button/eyebrow classes
  App.jsx             # routes
  main.jsx            # app entry (BrowserRouter)
index.html            # loads Poppins font
vite.config.js        # React + Tailwind plugins
```

## Theming

Brand colors are defined as Tailwind theme tokens in `src/index.css`:

```css
@theme {
  --color-brand-red: #e11d2a;
  --color-brand-blue: #0b4fa2;
  /* ...red-dark, blue-dark, blue-deep, ink, muted */
}
```

Use them as normal Tailwind utilities, e.g. `bg-brand-red`, `text-brand-blue`,
`from-brand-red to-brand-blue`. Shared helpers `.btn`, `.btn-primary`,
`.btn-secondary`, `.btn-ghost`, and `.eyebrow` are also defined there.

## Notes / next steps

- The **Donate** and **Contact** forms are front-end demos — wire them to a payment
  provider (Stripe, PayPal, M-Pesa) and an email/backend to go live.
- Replace the emoji placeholders in `Gallery.jsx` and the hero with real photos.
