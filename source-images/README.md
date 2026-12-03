# Source images

Nothing in this folder is deployed, and only this README is committed: keep the photos themselves backed up somewhere else. The site only serves what `scripts/image-pipeline/export_images.py` writes to `public/images/`.

| Folder | What it is |
| --- | --- |
| `originals/` | Your photos, exactly as provided. Never modified. |
| `cutouts/` | Lossless, full-resolution background-removed PNG masters. Not committed (git-ignored). |
| `flozad/` | FLOZAD / Leannie's photos, exactly as provided. Not committed (git-ignored). |

## Cutouts

| File | From | Used in |
| --- | --- | --- |
| `profile-cutout.png` | `2CF3299B-…jpg` | Hero |
| `portrait-cutout.png` | `IMG_4785.HEIC` | About (with a halftone print layer generated from it) |
| `fullbody-cutout.png` | `IMG_1799.jpg` | Contact |

Backgrounds were removed locally with BiRefNet-portrait. Hair edges were then cleaned with foreground-colour estimation (see `scripts/image-pipeline/segment.py`). Faces and bodies are untouched.

## FLOZAD photos

`python scripts/image-pipeline/export_images.py flozad` writes them to `public/images/photos/flozad/` (AVIF + WebP, no EXIF/GPS, sRGB). Crops and screen redactions are set in the `FLOZAD` list in that script; alt text and which panel uses which photo are in `src/data/content.js` (`experience.photos`).

| Web name | From | Panel | Notes | Consent |
| --- | --- | --- | --- | --- |
| `flozad-thumbs-up` | IMG_2074 | Opener | | not needed |
| `flozad-desk` | IMG_2067 | SamaOne desk | both laptop screens halftoned; cropped to leave out a colleague | not needed |
| `flozad-lunch` | IMG_2073 | "Meanwhile… lunch." | | given |
| `leannies-storefront` | IMG_2077 | "Meanwhile, at the counter…" | | not needed |
| `leannies-display-error` | IMG_2080 | Case file 1 · Problem | address + error lines halftoned | not needed |
| `leannies-pos` | IMG_2086 | Case file 2 · Investigation | POS, phone and CCTV screens halftoned | given |
| `leannies-kiosk-check` | IMG_4525 | Case file 4 · Result (open) | cropped to leave out passers-by and a licence plate | not needed |
| `leannies-kiosk-thumbs` | IMG_2089 | Case file 4 · Result (once `resolved: true`) | selfie un-mirrored | not needed |
| `flozad-crew` | IMG_2083 | "On site at Leannie's." | selfie un-mirrored | given |

**Consent.** Everyone in the current photos has agreed to be on the site. If you add a new photo with anyone besides James, give it `consent=True` in the `FLOZAD` list: it is then written with `"needsConsent": true` in `src/data/images.json`, isn't rendered, and the build deletes its files from `dist/`. Add its files to `.gitignore` too until it's cleared. Once the people in it say yes, set it to `false`, remove the `.gitignore` line and rebuild. Re-running the export keeps whatever `images.json` says.

Not exported: IMG_1819/1820 (signed document), IMG_1815/1816/2063 (filler) and the rest of the set (similar shots of the same scenes). Add one by giving it an entry in the `FLOZAD` list.

## Changing a photo

1. Fix an edge or swap a picture: edit or replace the PNG in `cutouts/` (any editor that keeps transparency).
2. Regenerate the web files:

   ```bash
   pip install pillow pillow-heif numpy
   python scripts/image-pipeline/export_images.py
   ```

   This writes AVIF + WebP at several widths and updates `src/data/images.json`. The `<Picture>` component picks the right size for each screen automatically.

## Adding project screenshots

Put them in `public/images/projects/` and set `screenshot: '/images/projects/taskflow.webp'` (and `github` / `live` links) in `src/data/content.js`. The illustrated placeholder is replaced automatically, and links that stay `null` are never shown.
