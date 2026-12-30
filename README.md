# Sanuki Udon: history, craft, recipe and shop finder v1.3

A responsive one-page info site about thousand-year heritage behind Japan’s most celebrated thick wheat noodle, renowned for its springy chew (koshi), silky surface, and glossy sheen. 
Learn to cook it to perfection at home or locate authentic dine-in bowls and packets near you. 

**Live site:** https://sanusi-ghazalli.github.io/sanuki-udon/

![Build your bowl](screenshot.png)

## What I solved
- **Engagement:** a text-heavy page gave visitors little to do, so I built an SVG bowl builder that drives the recipe timer.
- **Security:** replaced the Tailwind CDN script with compiled CSS and blocked inline scripts with a Content Security Policy.
- **Usability:** made choices and checklists work by keyboard, with reduced-motion support.

## Features
- Build your own bowl, with animated toppings
- Fluid type and spacing from phone to desktop
- Recipe with serving scaler, checklist and countdown timer
- Leaflet map of Kuala Lumpur shops, sorted by your distance
- YouTube switcher using the privacy-enhanced domain

## Security and accessibility
- Content Security Policy that blocks inline scripts
- Self-hosted Leaflet, no third-party scripts; location stays in the browser
- Keyboard support, skip link, reduced-motion support

## Lighthouse (mobile)
| Metric | Before | After |
|---|---|---|
| Performance | 61 | 90 |
| Accessibility | 88 | 97 |
| Best Practices | 96 | 100 |
| SEO | 100 | 100 |

Scores vary slightly between runs.

## Stack
HTML, JavaScript, Tailwind CSS 3.4 (precompiled), Leaflet 1.9.4

## Run and deploy
`python3 -m http.server`, then open http://localhost:8000.
To publish: push to GitHub, then Settings, Pages, Deploy from a branch, `main`, `/ (root)`.

`styles.css` is compiled. New Tailwind classes need a rebuild.

Map data © OpenStreetMap contributors, tiles © CARTO.
