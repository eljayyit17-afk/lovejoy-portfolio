# Love Joy Angeles Itable — Personal Portfolio

A responsive, build-free portfolio built with semantic HTML, Bootstrap 5 layout utilities, custom CSS, and vanilla JavaScript.

## Run locally

Open `index.html` in a browser or use the VS Code Live Server extension.

## Structure

- `index.html` contains the home, about, skills, projects, certifications, contact, and footer sections.
- `styles.css` contains the warm minimalist design tokens and responsive rules.
- `script.js` contains the accessible mobile navigation behavior.
- `CV-ITABLE,LOVE JOY 2.pdf` is the original CV asset and is intentionally unchanged.
- `assets/projects/e-kalinga.webp` is the supplied e-Kalinga cover image.
- `assets/certifications/` contains the four supplied n8n Academy certificates, displayed newest first.

Project entries include explicit slots for future screenshots and expandable case-study notes. The private e-Kalinga repository is not linked publicly. Live demo links should only be added when a deployed URL has been verified; restricted demo credentials must use synthetic data and must never be stored in this repository.

The project structure is ready for future n8n workflow entries: add a new project article using the existing project metadata, screenshot slot, case-study details, and verified-link pattern. No automation project is published until it is complete and supplied for review.

Certification entries should only be added with the official title, issuer, completion date, certificate asset, credential ID, and verification URL when those details are available. The current certificates intentionally publish no credential IDs or external verification URLs because none were supplied.

## Verification

Run `node --check script.js` before release. Review navigation, project links, CV links, keyboard focus states, image loading, missing assets, and layouts at 320px, 390px, 768px, 1024px, and 1440px in a browser.
