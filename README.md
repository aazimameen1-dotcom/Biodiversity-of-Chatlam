# Biodiversity-of-Chatlam

A fast, mobile-first static web guide to **103 bird species** recorded across **Chatlam Wetland Reserve (Pampore, Kashmir)** and adjacent valley habitats, featuring traditional **Kashmiri names** (both Roman spelling and Nastaliq Kashmiri script), local photography, detailed species profiles, and geographic migration maps.

## Features

- **103 Bird Species** with English common names, scientific binomial names, Roman Kashmiri names, and Kashmiri Nastaliq script (`Gulmarg Nastaleeq` / `Nafees Nastaleeq` / `Noto Nastaliq Urdu` font stack).
- **Offline-Ready Local Photos**: All 103 bird photos (`images/01.jpg`–`images/103.jpg`) sourced from Wikipedia / Wikimedia Commons are stored locally with automatic fallback.
- **Instant Search**: Filter across Kashmiri names, Nastaliq script, English names, scientific names, categories, and migration status.
- **Detailed Species Modal**: Click or tap any bird card to view its ecological profile (status at Chatlam, best season, habitat, diet, IUCN conservation status), field overview, Wikipedia summary, and direct Wikipedia link.
- **Bird Migration & Route Map Card**: Interactive SVG geographic map for each bird showing where it comes from, its seasonal stay at Chatlam Wetland, and where it goes.
- **Mobile-Responsive**: Bottom-sheet detail view on phones, touch swipe navigation (`←` / `→`), and zero external backend dependencies — ready for GitHub Pages as-is.

## How to Run Locally

- **Direct Browser Open:** Open `index.html` directly in any modern browser.
- **Local Server (Windows):** Double-click `start_website.bat`, or run:
  ```powershell
  python -m http.server 8080 --bind 127.0.0.1
  ```
  and visit `http://127.0.0.1:8080`.
- **Validation Test:**
  ```powershell
  npm test
  ```
