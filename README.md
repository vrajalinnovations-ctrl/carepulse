# PulseCare — Organic Modern React 19 Hospital & Clinical Operations Dashboard

<p align="center">
  <img src="src/assets/logo/logo-sm.png" alt="PulseCare Logo" width="64" height="64" />
</p>

PulseCare is an Organic Modern hospital management, patient EHR, bedside telemetry, and clinical operations admin template built with **React 19**, **Tailwind CSS v4**, and **Vite 8**.

**Live Demo:** [https://pulsecare-hospital-dashboard.vercel.app/](https://pulsecare-hospital-dashboard.vercel.app/)

---

## Quick Start

### Prerequisites
- **Node.js**: v18.0.0 or higher (`v20+ LTS` recommended). Check with `node -v`.
- **Package Manager**: npm (`v9+`), yarn, or pnpm.

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open the development URL printed by Vite in your browser (or visit the [Live Demo](https://pulsecare-hospital-dashboard.vercel.app/)).

### 3. Lint & Production Build
```bash
npm run lint
npm run build
```
Generates an optimized, minified production bundle inside `dist/`.

### 4. Preview Production Build
```bash
npm run preview
```

---

## Key Highlights

- **Modern Core Stack**: React 19, Tailwind CSS v4 (built-in `stone-*` neutral scale + `--primary-*` theme stops), Vite 8, Framer Motion, Lenis, and Lucide React.
- **Organic Modern Frosted Glass UI**: Shared `ORGANIC_SURFACES` translucent glass surfaces (`backdrop-blur-2xl`), unified frosted `<Card>` architecture, glowing beveled `<Button>` controls, and subtle primary ambient lighting.
- **33+ Clinical Pages & UI Views**:
  - **Clinical Operations**: Overview Command Center (with custom 3D isometric clinical hero visual), Patient Directory & EHR, Appointments & Consultations, Vitals & Bedside Telemetry, Emergency & Trauma Triage, Staff & Physicians, Wards & Bed Census, Lab Diagnostics, Pharmacy & Dispensary, Facility Settings Console, Clinical Analytics Charts, and Encounter Tables.
  - **Split-Card Authentication Suite**: Unified single frosted card (`auth-layout.jsx`) for Sign In, Register, Forgot Password, Reset Password, and Email Verification.
  - **System & Error Screens**: Frosted 404 Not Found, 500 Server Error, and animated orbital ECG `InitialLoader`.
  - **UI Components Library**: 14 interactive component showcases in `src/pages/ui-elements/`.
- **Dual Theme & 8 Organic Presets**: Dark and Light modes with circular View Transitions plus **Sage**, **Emerald**, **Pine**, **Clay**, **Ochre**, **Slate**, **Fuchsia**, and **Plum** accents (plus custom hex picker) in `SettingsDrawer`.
- **Bi-Directional (LTR & RTL)**: Native Right-to-Left layout direction and logical Tailwind spacing (`start-*`, `end-*`, `ps-*`, `pe-*`).
- **Custom Lightweight SVG Charts**: Built-in Sparklines, Monthly Bars, Donuts, Area, Bar, and Radar charts (`src/components/ui/charts.jsx`).

---

## Project Structure

```text
pulsecare/
├── public/
│   └── documentation/            # Showcase & Developer Documentation
│       ├── css/app.css           # Documentation stylesheet
│       ├── images/               # Logo mark, tech icons & UI screenshots
│       ├── js/main.js            # Interactive docs navigation & copy controller
│       ├── documentation.html    # Full developer handbook
│       └── index.html            # Visual showcase landing page
├── src/
│   ├── assets/                   # Physician avatars, card media & brand assets (logo-sm.png, hero-graphic.png)
│   ├── components/
│   │   ├── common/               # InitialLoader (initial-loader.jsx) & Lenis SmoothScroll (smooth-scroll.jsx)
│   │   ├── layout/               # MainLayout, AuthLayout, Navbar, Sidebar, SettingsDrawer, Footer
│   │   └── ui/                   # Reusable frosted UI primitives (Card, Button, Table, Charts, Modals, Input, etc.)
│   ├── config/                   # Sidebar navigation schema (menu-config.jsx)
│   ├── context/                  # theme-context.jsx & toast-context.jsx
│   ├── lib/                      # Shared UI helpers & ORGANIC_SURFACES tokens (ui-helpers.jsx)
│   ├── mockdata/                 # 11 decoupled JSON clinical datasets
│   ├── pages/                    # Clinical views, auth/, ui-elements/, not-found.jsx & server-error.jsx
│   ├── routes/                   # Centralized route definitions (app-routes.jsx)
│   ├── app.jsx                   # Root application shell
│   ├── index.css                 # Tailwind CSS v4 imports & theme variables
│   └── main.jsx                  # React 19 application entry point
├── package.json                  # Dependencies and build scripts
└── vite.config.js                # Vite 8 configuration
```

---

## Documentation

Full offline developer documentation is included in the repository:
- **Web Route**: Visit `/document`, `/docs`, `/documentation`, or `/showcase` in your running app.
- **Direct File**: Open `public/documentation/documentation.html` or `public/documentation/index.html` in any browser.

---

## Deployment

PulseCare compiles static assets into `dist/` compatible with static and SPA hosting:
- **Vercel**: Select **Vite**, build command `npm run build`, output directory `dist`. Configure SPA fallback rewrites to `/index.html`.
- **Netlify**: Build command `npm run build`, publish directory `dist`. Add `/* /index.html 200` in `_redirects`.
- **Nginx / Apache**: Upload `dist/` contents to `public_html` or `/var/www/html` with fallback routing to `/index.html`.

---

## Support & Contact

For technical assistance, bug reports, or custom clinical integration questions:
- **Support Email**: [vrajalinnovations@gmail.com](mailto:vrajalinnovations@gmail.com)
- **Official Website**: [vrajalInnovations.com](https://vrajalinnovations.com)
- **Response Time**: Within 24 hours

---

*© 2026 PulseCare Hospital Operations.*
