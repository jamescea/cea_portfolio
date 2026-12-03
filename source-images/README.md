# Source images

Nothing in this folder is deployed. The site only serves what `scripts/image-pipeline/export_images.py` writes to `public/images/`.

| Folder | What it is |
| --- | --- |
| `originals/` | Your photos, exactly as provided. Never modified. |
| `cutouts/` | Lossless, full-resolution background-removed PNG masters. |

## Cutouts

| File | From | Used in |
| --- | --- | --- |
| `profile-cutout.png` | `2CF3299B-…jpg` | Hero |
| `portrait-cutout.png` | `IMG_4785.HEIC` | About (with a halftone print layer generated from it) |
| `fullbody-cutout.png` | `IMG_1799.jpg` | Contact |

Backgrounds were removed locally with BiRefNet-portrait. Hair edges were then cleaned with foreground-colour estimation (see `scripts/image-pipeline/segment.py`). Faces and bodies are untouched.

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
