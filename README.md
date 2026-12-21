# Asmi Jain — Portfolio

Live at **https://asmijain28.github.io**

A single-page portfolio with a scroll-driven 3D planet (Three.js), fanned project cards,
a project timeline, Recruiter Mode and a Ctrl/⌘ + K command palette.
Plain HTML, CSS and JavaScript: no build step.

## Files
- `index.html` — page structure, styles and theme colors/fonts (the `Portfolio.mount({...})` call at the bottom)
- `main.js` — all content and behavior
- `assets/asmi.jpg` — profile photo
- `assets/Asmi_Jain_Resume.pdf` — résumé; the Resume buttons appear only when this file exists
- `assets/projects/` — project card screenshots (`cloudledger.jpg`, `summariq.jpg`, `tracker.jpg`)
- `assets/og.jpg` — preview image shown when the link is shared on LinkedIn, WhatsApp, etc.

## Edit content (all in `main.js`)
- `ME` — name, title, education, email and social links
- `LOGOS` — skill logos, in display order
- `PROJECTS` — project cards and Project Timeline entries (description, tech, links, screenshot)
- Experience and Research — inside the `pageHTML` function, in the sections with `id="experience"` and `id="research"`

To replace the résumé, upload a new PDF with the same name, `assets/Asmi_Jain_Resume.pdf`.

## Run locally
From this folder, run `python3 -m http.server`, then open http://localhost:8000.

## Update the live site
The site is hosted on GitHub Pages from the `main` branch.
Commit and push changes to `main` (or edit files directly on GitHub);
the live site updates within a few minutes. Press Ctrl + Shift + R to skip the browser's cached copy.
