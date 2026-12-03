"""
Export step of the photo pipeline: source-images/ -> public/images/ + src/data/images.json

  python scripts/image-pipeline/export_images.py            # every step
  python scripts/image-pipeline/export_images.py flozad     # only some: cutouts | photos | flozad

Writes AVIF + WebP at several widths (used by <Picture> via srcset) and updates
the manifest. Steps you don't run keep their existing manifest entries.

  cutouts  lossless cutout masters in source-images/cutouts/ (+ halftone print
           layer and silhouette masks)
  photos   untouched originals in source-images/originals/
  flozad   FLOZAD / Leannie's photos in source-images/flozad/ (see FLOZAD below)

Requires: pip install pillow pillow-heif numpy   (Pillow >= 11.3 for AVIF)

To fix a rough cutout edge, edit the PNG in source-images/cutouts/ (e.g. in
Photoshop/GIMP/Photopea) and re-run this script. See segment.py for how the
cutouts were made.

Privacy
  - No EXIF, GPS or XMP reaches the output: pixels are copied into a fresh image,
    colour profiles are converted to sRGB, and nothing is saved as metadata.
  - `redact` areas (screens) are re-printed as coarse halftone until unreadable.
  - A photo showing anyone besides James is written with "needsConsent": true.
    It is not rendered (and prerender.mjs deletes its files from dist/) until
    that flag is set to false in src/data/images.json. Re-running this script
    keeps whatever images.json already says for a photo.
"""
import io, os, sys, glob, json, numpy as np
from PIL import Image, ImageOps, ImageDraw, ImageFilter, ImageCms
import pillow_heif; pillow_heif.register_heif_opener()
from pathlib import Path

P = str(Path(__file__).resolve().parents[2]).replace("\\", "/")
SRC = P + "/source-images"; OUT = P + "/public/images"
MANIFEST = P + "/src/data/images.json"
previous = json.load(open(MANIFEST)) if os.path.exists(MANIFEST) else {}
manifest = dict(previous)


def clean_rgb(im):
    """sRGB pixels in a brand-new image: no EXIF/GPS/XMP/ICC can ride along."""
    im = ImageOps.exif_transpose(im)
    icc = im.info.get("icc_profile")
    if icc:
        im = ImageCms.profileToProfile(im.convert("RGB"), ImageCms.ImageCmsProfile(io.BytesIO(icc)),
                                       ImageCms.createProfile("sRGB"), outputMode="RGB")
    im = im.convert("RGB")
    fresh = Image.new("RGB", im.size); fresh.paste(im)
    return fresh


def emit(im, folder, name, widths, q_webp=84, q_avif=60, extra=None):
    os.makedirs(f"{OUT}/{folder}", exist_ok=True)
    for stale in glob.glob(f"{OUT}/{folder}/{name}-[0-9]*.*"):
        os.remove(stale)
    entries = []
    for w in widths:
        if w > im.size[0]: w = im.size[0]
        r = im.copy(); r.thumbnail((w, 100000), Image.LANCZOS)
        base = f"{OUT}/{folder}/{name}-{w}"
        r.save(base + ".webp", quality=q_webp, method=6)
        r.save(base + ".avif", quality=q_avif, speed=4)
        entries.append(w)
    entries = sorted(set(entries))
    manifest[name] = {"folder": folder, "widths": entries, "w": im.size[0], "h": im.size[1], **(extra or {})}
    print(name, im.size, entries, [os.path.getsize(f"{OUT}/{folder}/{name}-{w}.avif") // 1024 for w in entries], "KB avif")


def crop_frac(im, box):
    if not box: return im
    W, H = im.size
    return im.crop((int(box[0] * W), int(box[1] * H), int(box[2] * W), int(box[3] * H)))


# ───────────────────────────── cutouts ─────────────────────────────
def step_cutouts():
    cut = lambda n: Image.open(f"{SRC}/cutouts/{n}.png").convert("RGBA")
    emit(cut("profile-cutout"), "cutouts", "profile", [400, 600, 800, 1025])
    emit(cut("portrait-cutout"), "cutouts", "portrait", [480, 700, 1000, 1300])
    emit(cut("fullbody-cutout"), "cutouts", "fullbody", [320, 460, 700])

    # halftone print layer from the new portrait
    head = cut("portrait-cutout"); head.thumbnail((1000, 1000), Image.LANCZOS)
    g = np.asarray(head.convert("L")).astype(float) / 255; al = np.asarray(head.split()[3])
    m = al > 128; lo, hi = np.percentile(g[m], 2), np.percentile(g[m], 98); g = np.clip((g - lo) / (hi - lo), 0, 1)
    W, H = head.size; cell = 8
    ht = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(ht)
    for yi, y in enumerate(range(0, H, cell)):
        off = cell / 2 if yi % 2 else 0
        for x in np.arange(off, W, cell):
            cx, cy = int(x + cell / 2), int(y + cell / 2)
            if cx >= W or cy >= H or al[cy, cx] < 128: continue
            r = cell * 0.7 * (1 - g[cy, cx]) ** 1.5
            if r > 0.5: d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(20, 18, 16, 255))
    ht.save(f"{OUT}/cutouts/portrait-halftone.webp", quality=86, method=6)
    manifest["portrait-halftone"] = {"w": W, "h": H}

    # flat silhouette masks for the offset "print shadow" behind the cutouts.
    # Only the alpha matters, so a one-colour lossless WebP is a fraction of the photo's size.
    def silhouette(n, name, width):
        im = cut(n); im.thumbnail((width, 100000), Image.LANCZOS)
        mask = Image.new("RGBA", im.size, (0, 0, 0, 0)); mask.putalpha(im.split()[3])
        mask.save(f"{OUT}/cutouts/{name}.webp", lossless=True, quality=100, method=6)
        print(name, im.size, os.path.getsize(f"{OUT}/cutouts/{name}.webp") // 1024, "KB")
    silhouette("profile-cutout", "profile-mask", 600)
    silhouette("fullbody-cutout", "fullbody-mask", 400)


# ───────────────────────────── photos ─────────────────────────────
def step_photos():
    def photo(src, name, box, widths):
        im = crop_frac(clean_rgb(Image.open(f"{SRC}/originals/{src}")), box)
        emit(im, "photos", name, widths, q_webp=80, q_avif=55)
    photo("IMG_1275.JPG", "stage-host", (0.0, 0.0, 1.0, 0.88), [480, 720, 1100])
    photo("IMG_1092.JPG", "event-suit", (0.22, 0.0, 0.78, 0.85), [420, 800])
    photo("IMG_0134.HEIC", "lab-session", (0.3, 0.25, 1.0, 1.0), [400, 640, 1000])
    photo("IMG_8089.PNG", "nu-moa-campus", (0.25, 0.12, 1.0, 0.42), [400, 765])


# ───────────────────────────── FLOZAD ─────────────────────────────
INK = (20, 18, 16)


def halftone_redact(im, poly):
    """Re-print a quadrilateral (fractions of the image) as coarse Ben-Day dots.

    The area is first averaged down to a grid of cells ~1/26 of its width (far
    bigger than any text on a screen), blurred, and only then drawn as dots, so
    nothing that was on the screen survives — just its overall light and shade.
    """
    W, H = im.size
    pts = [(x * W, y * H) for x, y in poly]
    x0, y0 = int(min(p[0] for p in pts)), int(min(p[1] for p in pts))
    x1, y1 = int(max(p[0] for p in pts)) + 1, int(max(p[1] for p in pts)) + 1
    region = im.crop((x0, y0, x1, y1)); rw, rh = region.size
    cell = max(10, round(max(rw, rh) / 26))
    coarse = region.resize((max(1, rw // cell), max(1, rh // cell)), Image.BOX)
    tone = coarse.resize((rw, rh), Image.BILINEAR).filter(ImageFilter.GaussianBlur(cell * 0.6))
    rgb = np.asarray(tone).astype(float)
    g = np.asarray(tone.convert("L")).astype(float) / 255
    paper = tuple(int(c) for c in np.clip(rgb.reshape(-1, 3).mean(0) * 0.35 + 255 * 0.65, 0, 255))
    out = Image.new("RGB", (rw, rh), paper); d = ImageDraw.Draw(out)
    for yi, y in enumerate(range(0, rh + cell, cell)):
        off = cell / 2 if yi % 2 else 0
        for x in np.arange(-cell + off, rw + cell, cell):
            cx, cy = int(x + cell / 2), int(y + cell / 2)
            gx, gy = min(max(cx, 0), rw - 1), min(max(cy, 0), rh - 1)
            r = cell * (0.2 + 0.42 * (1 - g[gy, gx]))
            col = tuple(int(c * 0.45) for c in rgb[gy, gx])
            d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=col)
    mask = Image.new("L", (rw, rh), 0)
    ImageDraw.Draw(mask).polygon([(x - x0, y - y0) for x, y in pts], fill=255)
    im.paste(out, (x0, y0), mask)
    # a 1px-ish ink rule around the patch, like a printed inset
    ImageDraw.Draw(im).line(pts + [pts[0]], fill=INK, width=max(2, cell // 8))
    return im


# Each photo: source file (source-images/flozad/<src>.png), `flip` to un-mirror a
# front-camera selfie, `box` crop (fractions of the oriented image), `redact`
# screens (quadrilaterals, same coordinates, before cropping) and `consent`:
# True if anyone besides James is in the frame. Alt text lives in content.js.
FLOZAD = [
    # Office
    dict(name="flozad-thumbs-up", src="IMG_2074", box=(0, 0, 1, 0.94), widths=[400, 640, 960], consent=False),
    dict(name="flozad-desk", src="IMG_2067", box=(0, 0.07, 0.86, 0.82), widths=[480, 800, 1200], consent=False,
         # James's laptop (a Figma file with names and amounts) and the next laptop over.
         # The crop also leaves out a colleague sitting at the right edge.
         redact=[[(0, 0.093), (0.549, 0.088), (0.549, 0.455), (0, 0.461)],
                 [(0.549, 0.143), (0.594, 0.141), (0.664, 0.312), (0.549, 0.347)]]),
    # Lunch, POS and group photos show other people; everyone in them agreed (December 2026).
    dict(name="flozad-lunch", src="IMG_2073", box=(0, 0, 1, 0.9), widths=[480, 800, 1200], consent=False),
    # Leannie's
    dict(name="leannies-storefront", src="IMG_2077", box=(0, 0.1, 1, 0.86), widths=[480, 800, 1200], consent=False),
    dict(name="leannies-display-error", src="IMG_2080", box=(0, 0.1, 1, 0.9), widths=[360, 600, 900], consent=False,
         # Keep the "Webpage not available" heading; print over the address + error lines under it.
         redact=[[(0.168, 0.2635), (0.80, 0.2615), (0.80, 0.318), (0.168, 0.320)]]),
    dict(name="leannies-pos", src="IMG_2086", box=(0, 0.06, 1, 1), widths=[360, 600, 900], consent=False,
         redact=[[(0.515, 0.495), (0.955, 0.548), (0.955, 0.748), (0.505, 0.680)],   # POS terminal
                 [(0.878, 0.762), (0.988, 0.762), (0.988, 0.948), (0.878, 0.948)],   # phone on the counter
                 [(0.262, 0.122), (0.588, 0.116), (0.588, 0.336), (0.262, 0.330)]]), # CCTV monitor
    dict(name="leannies-kiosk-check", src="IMG_4525", box=(0, 0, 0.8, 0.94), widths=[360, 600, 900], consent=False),
    # (cropped at 0.8: passers-by and a licence plate are further right)
    dict(name="leannies-kiosk-thumbs", src="IMG_2089", flip=True, widths=[360, 600, 900], consent=False),
    # Group
    dict(name="flozad-crew", src="IMG_2083", flip=True, widths=[640, 1000, 1400], consent=False),
]


def step_flozad():
    for c in FLOZAD:
        im = clean_rgb(Image.open(f"{SRC}/flozad/{c['src']}.png"))
        if c.get("flip"): im = ImageOps.mirror(im)
        for poly in c.get("redact", []): im = halftone_redact(im, poly)
        im = crop_frac(im, c.get("box"))
        old = previous.get(c["name"], {})
        consent = old["needsConsent"] if "needsConsent" in old else c["consent"]
        emit(im, "photos/flozad", c["name"], c["widths"], q_webp=80, q_avif=55,
             extra={"source": c["src"], "needsConsent": consent})


STEPS = {"cutouts": step_cutouts, "photos": step_photos, "flozad": step_flozad}
for s in (sys.argv[1:] or STEPS):
    STEPS[s]()
json.dump(manifest, open(MANIFEST, "w"), indent=1)
