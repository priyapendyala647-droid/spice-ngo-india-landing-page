# Spice NGO India — Responsive React Landing Page

A mobile-first React 18 + Vite landing page for Spice NGO India. It uses semantic HTML, reusable functional components, CSS Modules, accessible form feedback and the supplied local registration API.

## Requirements
- Node.js 18+ and npm
- Python 3.9+ (only for the supplied local registration API)

## Run locally
1. Install frontend dependencies:
   ```bash
   npm install
   ```
2. In a separate terminal, start the local API:
   ```bash
   cd local-registration-api
   python server.py
   ```
   Verify `http://localhost:8765/health` returns `{"ok": true, ...}`.
3. In the project root, start Vite:
   ```bash
   npm run dev
   ```
   Open the local URL printed by Vite (normally `http://localhost:5173`).

The Vite development server proxies `/api` requests to `http://127.0.0.1:8765`. The supplied API stores test records in a local SQLite database and sends no emails. Use fictional test data only.

## Build and preview
```bash
npm run build
npm run preview
```
The production output is written to `dist/`.

## Component structure
- `src/App.jsx` — page composition and content sections
- `src/components/Header.jsx` — responsive navigation menu
- `src/components/Hero.jsx` — headline, intro, supplied illustration and CTA
- `src/components/Work.jsx` — three community programme cards
- `src/components/RegistrationForm.jsx` — controlled fields, client validation, API POST and response states
- `src/components/Footer.jsx` — site footer
- Each component has a matching `.module.css` file; global tokens and shared layout styles are in `src/styles/base.css`.

## Registration form
- Required full name: 2–80 characters
- Required valid email
- Optional phone: 10–15 digits, optional leading `+`
- Required consent checkbox
- Handles success (201), validation response (422), duplicate email (409) and connection errors.
- The page only acknowledges receipt of interest; it does not claim automatic volunteer enrollment.

## Responsive targets
CSS breakpoints are designed for 320px, 390px, 768px, 1200px and desktop widths. Verify in browser device emulation before marking QA as passed.

## QA and evidence
`QA_TEST_CASES.csv` contains the supplied 16 cases. Results are intentionally left `NOT RUN` until executed in real browsers and against the local API. Add genuine screenshots, browser/console observations and an actual Lighthouse mobile score before final submission. Do not report assumed scores.

## Deployment note
The provided API is local-only. A static Vercel deployment will serve the frontend but will not have a working registration endpoint unless a separately hosted, production-ready API is configured. Do not collect real registrations on a deployment pointing to localhost.
