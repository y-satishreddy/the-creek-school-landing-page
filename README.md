# The Creek Planet School — Admissions Landing Page

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-1a4693?style=for-the-badge)](https://y-satishreddy.github.io/the-creek-school-landing-page/)

Responsive admissions landing page and confirmation view for **The Creek Planet School** (Admissions Open 2027–28), presenting the school's nature-integrated CBSE learning model, an interactive multi-slide campus showcase carousel, FAQ accordion, and validated callback enquiry form.

## Live Demo

- **GitHub Pages:** [https://y-satishreddy.github.io/the-creek-school-landing-page/](https://y-satishreddy.github.io/the-creek-school-landing-page/)

## Screenshots

| Desktop Hero | Desktop Overview | Mobile View |
| :---: | :---: | :---: |
| ![Desktop Hero](screenshots/desktop-hero.png) | ![Desktop Overview](screenshots/desktop-overview.png) | ![Mobile View](screenshots/mobile-view.png) |

## Pages & Key Features

- **`index.html`** — Admissions landing page:
  - **Sticky Header & Accessible Mobile Drawer (`assets/js/header.js`):** Scroll-aware header shadow, focus-managed mobile navigation drawer, and Escape-key close support.
  - **Hero & Callback Enquiry Form (`#enquiry`, `assets/js/form.js`):** Client-side validation for parent name, 10-digit mobile number, grade, campus, and email with live error clearing and ARIA invalid-state feedback.
  - **Learning & Nature-Integrated Campus (`#about`, `#learning`, `#campus`):** Highlights experiential learning, sports & movement, arts & expression, clubs & culture, and eco-conscious campus design.
  - **Interactive Campus Carousel (`assets/js/carousel.js`):** Dual-layer crossfade photo showcase with thumbnail buttons, keyboard navigation, and mobile touch swipe support.
  - **Academics, Admissions & FAQ (`#academics`, `#admissions`, `#faq`):** CBSE curriculum overview and accessible single-open FAQ accordion (`assets/js/accordion.js`).
- **`thank-you.html`** — Admissions callback confirmation page.

## Tech Stack & Libraries

- **Markup & Styling:** HTML5, Tailwind CSS (Play CDN with custom brand palette), custom CSS (`assets/css/style.css`)
- **Typography:** Google Fonts (`Raleway`, `DM Sans`)
- **Interactivity & Animations:** Vanilla JavaScript (`assets/js/header.js`, `assets/js/form.js`, `assets/js/carousel.js`, `assets/js/accordion.js`), AOS (`2.3.4`)

## Project Structure

```text
the-creek-school-landing-page/
├── index.html              # Primary admissions landing page
├── thank-you.html          # Callback confirmation page
├── assets/
│   ├── css/style.css       # Custom component & layout styles
│   ├── img/                # Brand logo, favicon & campus carousel photography
│   └── js/
│       ├── accordion.js    # Accessible FAQ accordion controller
│       ├── carousel.js     # Dual-layer crossfade campus showcase carousel
│       ├── form.js         # Callback enquiry form validation
│       └── header.js       # Sticky header, mobile nav drawer & AOS init
└── screenshots/            # Desktop and mobile preview captures
```

## Local Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/y-satishreddy/the-creek-school-landing-page.git
   cd the-creek-school-landing-page
   ```
2. Start a local static HTTP server:
   ```bash
   python -m http.server 8000
   ```
3. Visit `http://localhost:8000` in your browser.
