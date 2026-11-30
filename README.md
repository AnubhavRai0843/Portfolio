# Developer Portfolio — Anubhav Kumar Rai

Personal and academic developer portfolio for **Anubhav Kumar Rai**, first-year B.Tech Computer Science and Engineering student at **ADYPU X NST** (Expected Graduation: 2030).

## Website Structure

```text
portfolio_final/
├── index.html                           # Main single-page semantic HTML5 entry point
├── css/
│   └── styles.css                       # Dark-first design system, responsive layout & modal styles
├── js/
│   ├── data.js                          # Verified personal, skill, PR, project & certificate data
│   ├── components.js                    # Reusable card & section renderers
│   └── main.js                          # Navigation, scroll spy, PR filter/search, modal & theme toggle
├── assets/
│   ├── favicon.svg                      # Custom SVG monogram favicon
│   ├── github-avatar.png                # Local fallback copy of @AnubhavRai0843 GitHub avatar
│   ├── hacktoberfest-2026-certificate.pdf # Actual Hacktoberfest 2026 Participant PDF
│   └── hacktoberfest-2026-preview.jpg   # Page-1 preview rendered from the uploaded certificate PDF
├── docs/
│   └── LLM-Project-README.md            # Ready-to-use README draft for AnubhavRai0843/LLM-Project
└── README.md                            # This documentation file
```

## Sections & Academic Rubric Coverage

1. **Hero & Navigation (`#home`)** — Name, headline, real GitHub avatar, "Explore My Work" & "View GitHub" CTAs, responsive sticky navbar with mobile drawer.
2. **About Me (`#about`)** — Academic program, year, interests (AI, Data Science, Software Development), open-source learning, and Software Developer Intern goal.
3. **Technical Skills (`#skills`)** — Categorized skills (`JavaScript`, `Python`, `HTML5 & CSS3`, `Canvas 2D API`, `Git & GitHub`, `Testing & Technical Documentation`, and `Areas of Interest`) with conservative levels and direct evidence links.
4. **S&AI Open-Source Contributions (`#contributions`)** — Upstream repo (`S-AI-Projects/30-seconds-of-code`), fork (`AnubhavRai0843/S-AI-Project`), interactive topic filters & search, and all ten tasks (`T041`–`T050`) mapped to their verified PR numbers (`#91`, `#105`–`#110`, `#116`–`#118`) with live-checked `Open` status.
5. **Projects (`#projects`)** — **Neuralverse** (`LLM-Project`, explicitly noted as illustrative educational simulations) and **MiniGit** (`minigit1`, explicitly attributed as an explored fork matching `datascientistabhishek/minigit`).
6. **Education & Achievements (`#education`)** — B.Tech CSE timeline at ADYPU X NST (Class of 2030) and the **Hacktoberfest 2026** Participant Certificate with an expandable PDF modal and new-tab viewer.
7. **Contact (`#contact`)** — Functional `mailto:raianubhav30@gmail.com` link, clipboard copy button, and GitHub profile link (no placeholder LinkedIn).

## How to Run Locally

Because the site uses static HTML, CSS, and standard `defer` scripts with zero build dependencies, you can run it in either of two ways:

### Option 1: Local HTTP Server (Recommended)
```bash
cd /Users/anubhavrai/Desktop/portfolio_final
python3 -m http.server 8080
```
Open `http://localhost:8080` in your browser.

### Option 2: Direct File Open
Open `index.html` directly in any modern browser (`open index.html` on macOS). Note that PDF embedding inside `<dialog>` works best over `http://localhost`, while opening the PDF in a new tab works in both modes.
