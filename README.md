# Dorm Absences Tracker

🚀 A small mobile-friendly web app (installable as a PWA) for students living in **ADISU Puglia residences** to keep track of their absences during the academic year.

🌐 **Live App:** Available for free at [calendario-assenze.netlify.app](https://calendario-assenze.netlify.app/)

👥 Trusted by **700+ students** in 2026.

<img src="https://flagcdn.com/w20/it.png" alt="Italy" width="20"> The interface is in Italian.

## How it works

1. **Set your entry date.** On first launch you enter the day you first moved into the dorm for the current academic year.
2. **Tap days on the calendar** to mark them as absences. Tap again to remove them.
3. **Check the counters** at the top:
   - **Concessi**: the total absences you're allowed
   - **Usati**: how many you've marked
   - **Rimasti**: how many you have left (turns red if you go over)

### The 44% rule

The allowance is **44% of your eligible days**, rounded. Eligible days are the days of the academic year (1 October – 30 September) **from your entry date on**, excluding Italian holidays:

- 4th October, 1st November, 8th December
- Christmas break (23rd December – 6th January)
- Easter Sunday and Monday (calculated automatically)
- 25th April, 1st May, 2nd June
- All of August

Holidays (shown in purple), days before your arrival and days outside the academic year can't be selected.

### Data & privacy

Everything is stored in your browser's `localStorage`. There's no backend and no account. When a new academic year starts (October), the app clears the old entry date and absences and asks you for a new entry date.

## Tech stack

- [React 19](https://react.dev) + [Vite](https://vite.dev)
- [Tailwind CSS](https://tailwindcss.com) for styling
- [lucide-react](https://lucide.dev) for icons
- [vite-plugin-pwa](https://vite-pwa-org.netlify.app) for offline support and installability

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build in dist/
npm run preview   # serve the production build locally
npm run lint      # run ESLint
```

To install it on your phone, open the deployed site and use "Add to Home Screen".

## Project structure

```
src/
  App.jsx     # all app logic: holiday calendar, 44% calculation, setup screen, dashboard
  main.jsx    # React entry point
  index.css   # Tailwind imports
public/
  Icon.png    # app / PWA icon
vite.config.js  # Vite + PWA manifest config
```
