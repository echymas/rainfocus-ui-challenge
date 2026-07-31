# RainFocus UI Challenge — Edwin Clay Hymas

A single-page application built to match the RainFocus Summit Figma design, created as part of the RainFocus interview process.

## Tech Stack

- **React** (via Vite)
- **SCSS** (compiled with Dart Sass)
- No CSS frameworks — all layout and styling built from scratch per the challenge requirements

## Features

- Fully responsive layout, supporting viewports down to 320px wide
- Interactive sidebar navigation with expandable/collapsible sub-menus
- Off-canvas mobile navigation with animated slide-in panel, toggled via a hamburger menu
- Componentized structure (header, nav, cards, step sections) built with reusable, data-driven components

## Getting Started

### Option 1: Run the included build (no setup required)

The `build/` folder contains a pre-compiled, production-ready version of the app.

1. Open the `build/` folder
2. Open `index.html` directly in a browser

*(Note: due to how the app loads its assets, viewing `index.html` via a local static server — e.g. `npx serve build` — is recommended over opening the file directly, for the most accurate result.)*

### Option 2: Run locally in development mode

**Requirements:** Node.js (v18+) and npm installed

npm install
npm run dev

Then open the local URL shown in the terminal (typically `http://localhost:5173`).

### Building the project yourself

npm run build

Output will be generated in the `dist/` folder.

## Project Structure

src/
├── components/     # React components (Sidebar, MobileHeader, EventHeader, etc.)
├── styles/         # SCSS partials (variables, mixins, base styles)
├── App.jsx
└── main.jsx

## Notes

- No mobile design was provided in the source Figma file; the mobile/off-canvas navigation pattern was designed and implemented based on best judgment for the given desktop layout.