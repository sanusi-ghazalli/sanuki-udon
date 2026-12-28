# Sanuki Udon: history, craft, recipe and shop finder

A responsive one-page site by Mohd Sanusi Ghazalli.

## Features
- Fluid type and spacing from phone to desktop
- Recipe with serving scaler, checklist and countdown timer
- Leaflet map of Kuala Lumpur shops, sorted by your distance
- YouTube switcher using the privacy-enhanced domain

## Security and accessibility
- Content Security Policy that blocks inline scripts
- Subresource Integrity on Leaflet; location stays in the browser
- Keyboard support, skip link, reduced-motion support

## Stack
HTML, JavaScript, Tailwind CSS 3.4 (precompiled), Leaflet 1.9.4

## Run and deploy
`python3 -m http.server`, then open http://localhost:8000.
To publish: push to GitHub, then Settings, Pages, Deploy from a branch, `main`, `/ (root)`.

`styles.css` is compiled. New Tailwind classes need a rebuild.

Map data © OpenStreetMap contributors, tiles © CARTO.
