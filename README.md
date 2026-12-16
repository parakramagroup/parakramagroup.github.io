# Parakrama Group of Companies — Corporate Digital Ecosystem

A complete, multi-page static corporate website for **Parakrama Group of Companies** (Polonnaruwa, Sri Lanka) and its five subsidiary divisions, built strictly with **HTML5**, **CSS3**, **Vanilla JavaScript**, and **Tailwind CSS (Browser CDN)** — requiring no Node.js, npm, or build tooling.

---

## Project Architecture

```text
Parakrama-Group-Of-Companies/
├── index.html                        # Flagship corporate homepage
├── about.html                        # Corporate story, vision, mission, philosophy & values
├── businesses.html                   # Directory of all five business divisions
├── leadership.html                   # Executive structure (Indika Mohan Parakrama & Viduhansa Parakrama)
├── portfolio.html                    # Filterable demonstration showcase & keyboard lightbox
├── contact.html                      # Official channels, validated inquiry form & WhatsApp/email handoff
├── privacy-policy.html               # Static site privacy & transparency policy
├── businesses/
│   ├── software-developments.html    # Parakrama Software Developments
│   ├── graphics.html                 # Parakrama Graphics
│   ├── photography.html              # Viduhansa Parakrama Photography
│   ├── dew-bridals.html              # Dew Bridals
│   └── dew-garments.html             # Dew Garments
├── assets/
│   ├── icons/favicon.svg             # Geometric corporate crest favicon
│   ├── logos/                        # Original six logos (preserved unchanged)
│   └── images/                       # Curated local visuals per division
├── css/
│   ├── style.css                     # Master brand tokens, headers, buttons, cards & modals
│   ├── animations.css                # Scroll reveals, hero entrances & reduced-motion support
│   └── responsive.css                # Mobile-first breakpoints & masonry grid rules
├── js/
│   ├── main.js                       # Entrypoint & dynamic copyright year
│   ├── navigation.js                 # Sticky header, active link highlight, mobile drawer & back-to-top
│   ├── animations.js                 # IntersectionObserver reveal controller
│   ├── portfolio.js                  # Division filtering & keyboard-accessible lightbox
│   └── contact.js                    # Client-side validation & direct mailto/WhatsApp link builder
├── LOGO-MANIFEST.txt                 # Original supplied logo pixel manifest
├── robots.txt                        # Search engine crawler directives
├── sitemap.xml                       # XML sitemap covering all 12 pages
└── README.md                         # Project documentation & deployment guide
```

---

## Preserved Brand Assets (`assets/logos/`)

All six original `.jpg` logos are preserved at their supplied pixel dimensions without redrawing, recoloring, or cropping:

1. `parakrama-group.jpg` — Parakrama Group of Companies (`1536 x 1536`)
2. `parakrama-software-developments.jpg` — Parakrama Software Developments (`1536 x 1536`)
3. `parakrama-graphics.jpg` — Parakrama Graphics (`1536 x 1536`)
4. `viduhansa-parakrama-photography.jpg` — Viduhansa Parakrama Photography (`1536 x 513`)
5. `dew-bridals.jpg` — Dew Bridals (`1536 x 1536`)
6. `dew-garments.jpg` — Dew Garments (`1536 x 1536`)

---

## Official Company & Contact Information

- **Parent Company:** Parakrama Group of Companies
- **Current Head:** Indika Mohan Parakrama
- **Co-Director & Advanced Software Engineer:** Viduhansa Parakrama
- **Main Group Email:** `parakramagroupnet@gmail.com`
- **Land Phone:** `+94 11 790 6409` (`tel:+94117906409`)
- **Mobile / WhatsApp:** `+94 72 998 4072` (`tel:+94729984072` / `https://wa.me/94729984072`)
- **Business Portal:** `https://gravatar.com/parakramagroup`
- **Location:** Polonnaruwa, Sri Lanka (business presence throughout Sri Lanka)

---

## Local Preview Options

Run any local static web server from the project root folder (recommended over opening `file://` directly so relative assets and URL query parameters work identically to production):

- **Option 1 — VS Code / Antigravity Live Server:** Right-click `index.html` and select **Open with Live Server**.
- **Option 2 — Python (if installed):**
  ```bash
  python -m http.server 8080
  ```
  Then open `http://localhost:8080/index.html`.
- **Option 3 — Built-in Windows PowerShell (no extra tools required):**
  Serve the folder on `http://127.0.0.1:8080/` using .NET `System.Net.HttpListener`.

---

## Static Deployment Instructions (GitHub Pages & Static Hosts)

> **Important for GitHub Web Uploads:** GitHub's **"Add files -> Upload files"** page skips subfolders if you only select root files. Make sure all four subdirectories (`assets/`, `businesses/`, `css/`, `js/`) plus `.nojekyll` are pushed alongside the root `.html` files.

### Deploying to GitHub Pages via Git CLI (Recommended)

From inside the `Parakrama-Group-Of-Companies` project folder:

```bash
git add -A
git commit -m "Publish full site including assets, css, js, and businesses"
git push origin main
```

1. Ensure **Settings -> Pages -> Source** is set to **Deploy from a branch** (`main` / `/(root)`).
2. The included `.nojekyll` file disables Jekyll processing so GitHub Pages serves `assets/`, `css/`, `js/`, and `businesses/` directly.
3. Live URL: `https://parakramagroup.github.io/Parakrama-Group-Of-Companies/` (already configured in `robots.txt` and `sitemap.xml`).
4. **Contact Form Integration:** The contact form validates inputs client-side and offers direct `mailto:` and WhatsApp handoff. To enable silent background delivery later, connect a form service (such as Formspree or Web3Forms) after confirming the preferred recipient address.

---

## Owner Follow-Up Checklist

Before going live with production client assets, confirm the following items:

1. **Automated Form Recipient:** Confirm whether automated form submissions (if a form service is added later) should route to `viduhansap@gmail.com`, `viduhansar@gmail.com`, or `parakramagroupnet@gmail.com`.
2. **Real Portfolio Photography & Case Studies:** Replace the items currently marked **Concept Showcase** on `portfolio.html` and the subsidiary galleries with verified client work when ready.
3. **Authentic Leadership Portraits (Optional):** Current leadership profiles use monogram crests (`IMP` and `VP`) so no synthetic portraits are used; supply authentic photographs later if desired.
4. **Production Domain & Social Profiles:** Update `robots.txt` and `sitemap.xml` with the live domain, and add official social media URLs if created.
5. **Tailwind Production Build (Optional):** This zero-build release loads Tailwind CSS via `cdn.tailwindcss.com`. If a build workflow is permitted in the future, compiling a purged production CSS bundle is recommended.
