# Langezijds Explorer

Interactive visitor map + printable A4 tri-fold leaflet for the **Langezijds** building (ITC, University of Twente).
Student project by Team 2 for *Project Management & Collaboration* (2026–2027). Not an official UT publication.

**Live site:** https://estherjesintha.github.io/langezijds-explorer/

## What's in here

| Path | What it is |
|---|---|
| `index.html`, `css/`, `js/` | The website (no build step, plain HTML/CSS/JS) |
| `js/content.js` | **All text** (English + Dutch), the 9 stops, video IDs, facilities, practical info |
| `js/geometry.js` | Building shapes, generated from UT's general floor maps |
| `js/map.js` | The illustrated map renderer (used by the site *and* the leaflet) |
| `leaflet/leaflet.html` | Leaflet source (`?lang=en` / `?lang=nl`) |
| `leaflet/Langezijds-Explorer-leaflet-en.pdf`, `-nl.pdf` | Print-ready A4 landscape, 2 pages (outside + inside) |
| `assets/qr-en.svg`, `assets/qr-nl.svg` | QR codes on the leaflet cover |
| `tools/` | Scripts to regenerate geometry, QR codes and PDFs |

## Adding the team videos

1. Upload each video to YouTube as **Unlisted**.
2. Copy the video ID (the part after `v=` or after `youtu.be/`).
3. In `js/content.js`, find the stop and paste it: `video: "AbCdEfGhIjk"`.
4. Commit and push. The site updates in about a minute. The leaflet does not need reprinting.

Stops: 1 Main entrance · 2 Central hall & service desk · 3 Meeting rooms · 4 Courtyard gardens · 5 Labs ·
6 ITC Library & study · 7 Social space & lunch · 8 Teaching rooms · 9 Emergency & assembly point.

## Useful links

- Open a specific stop: `.../?stop=4` (or `?stop=courtyard`)
- Force language / theme: `?lang=nl`, `?theme=night`

## Printing the leaflet

Print `leaflet/Langezijds-Explorer-leaflet-en.pdf` (or `-nl`) **double-sided, A4 landscape, flip on short edge, 100% scale**,
then fold in three: the cover is the right-hand panel of page 1; the emergency panel folds inside.

## Regenerating

```bash
python tools/build_geometry.py "<path to PIP folder>" js/geometry.js   # building shapes
python tools/make_qr.py https://estherjesintha.github.io/langezijds-explorer/   # QR codes
bash tools/build_leaflets.sh                                           # leaflet PDFs
```

## Sources

Floor plans and escape plans of Langezijds (UT, 2022); emergency instructions displayed in the building; utwente.nl pages on
buildings, opening hours, canteens, house rules, Campus Security and eduroam guest access (checked December 2026).
Photos: Berteun Damman (2005), public domain, via Wikimedia Commons.
