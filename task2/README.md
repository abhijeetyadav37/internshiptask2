# Responsive Internship Board

An accessible internship listing interface built with plain HTML, CSS and JavaScript (no framework).

**Live preview:** _add your GitHub Pages / Netlify URL here_

## Features
- Cards rendered from `data/internships.json` (fictional records)
- Text search (title, skill, domain, location) plus Domain and Work mode filters
- Loading, empty and error states (with Retry / Clear filters actions)
- Responsive grid: 1 column on mobile, 2 on tablet, 3 on desktop
- Accessibility: semantic landmarks, labelled form controls, skip link, visible focus,
  `aria-live` status updates, 44px touch targets, dark mode and reduced-motion support

## Run locally
`fetch()` does not work from `file://`, so serve the folder:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy
Push to GitHub, then Settings → Pages → deploy from `main` / root.

## Screenshots
Add mobile, tablet and desktop screenshots to `screenshots/` and link them here:

![Mobile](screenshots/mobile.png)
![Tablet](screenshots/tablet.png)
![Desktop](screenshots/desktop.png)

## Test checklist
- [ ] Tab through the page: skip link, search, selects, Clear, Apply buttons
- [ ] Search "zzz" shows the empty state
- [ ] Rename `data/internships.json` temporarily to see the error state
- [ ] Resize to 375px, 768px, 1280px
