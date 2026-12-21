# Asmi Jain — Portfolio

A single-page portfolio with a scroll-driven 3D planet (Three.js), fanned project cards,
a build timeline, Recruiter Mode and a Ctrl/⌘ + K command palette. No build step.

## Files
- `index.html` — page, styles and theme settings (colors and fonts at the bottom)
- `main.js` — content (name, projects, links) and all behavior
- `assets/asmi.jpg` — profile photo
- `assets/Asmi_Jain_Resume.pdf` — résumé; the résumé buttons appear only when this file is deployed

## Edit content
Open `main.js` and change the `ME` and `PROJECTS` objects at the top.

## Run locally
Open `index.html` through any static server, e.g. `python3 -m http.server`, then visit http://localhost:8000.

## Deploy free on GitHub Pages
1. Create a public repo named `asmijain28.github.io`.
2. Upload these files to the repo root.
3. Settings → Pages → Deploy from branch → `main` / root.
4. Your site goes live at https://asmijain28.github.io
