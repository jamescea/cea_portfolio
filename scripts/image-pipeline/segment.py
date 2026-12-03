"""
Segmentation step — how the cutouts in source-images/cutouts/ were produced.

    python scripts/image-pipeline/segment.py <photo> <out.png> [--crop x0,y0,x1,y1] [--keep-below y --keep-left x]

Pipeline (all local, no paid API):
  1. BiRefNet-portrait (open-source) predicts a soft alpha matte at 1024x1024 on CPU
     via onnxruntime, then it is upscaled to the photo's full resolution.
  2. Disconnected islands are removed (keeps the largest subject).
  3. pymatting's estimate_foreground_ml recovers the true colours of semi-transparent
     edge pixels (hair!), so the old background doesn't bleed through as a halo.

Only the background is removed — faces and bodies are never generated or altered.

Requires: pip install onnxruntime pillow pillow-heif numpy scipy pymatting
Model:    BiRefNet-portrait-epoch_150.onnx from
          https://github.com/danielgatis/rembg/releases/download/v0.0.0/BiRefNet-portrait-epoch_150.onnx
          saved as ~/.rembg/models/birefnet-portrait/birefnet-portrait.onnx (≈930 MB)
Memory:   ~3 GB free RAM; the session disables onnxruntime's memory arena to fit 8 GB machines.

Notes on the three published cutouts:
  profile-cutout   2CF3299B...jpg, crop 450,450,1900,2950. A classmate's shoulder overlapped
                   the bottom-right, so below 50% height the matte was intersected with a
                   tighter person mask (that edge is the occlusion line, hidden off-canvas).
  portrait-cutout  IMG_4785.HEIC, bottom 17% cropped to drop a blurred finger.
  fullbody-cutout  IMG_1799.jpg, no manual edits.
"""
import argparse
import os

import numpy as np
import onnxruntime as ort
import pillow_heif
from PIL import Image, ImageOps
from pymatting import estimate_foreground_ml
from scipy import ndimage

pillow_heif.register_heif_opener()
MODEL = os.path.expanduser("~/.rembg/models/birefnet-portrait/birefnet-portrait.onnx")


def predict_alpha(im: Image.Image) -> np.ndarray:
    so = ort.SessionOptions()
    so.enable_cpu_mem_arena = False
    so.enable_mem_pattern = False
    so.graph_optimization_level = ort.GraphOptimizationLevel.ORT_ENABLE_BASIC
    sess = ort.InferenceSession(MODEL, so, providers=["CPUExecutionProvider"])
    x = np.asarray(im.resize((1024, 1024), Image.BICUBIC)).astype(np.float32) / 255
    x = (x - [0.485, 0.456, 0.406]) / [0.229, 0.224, 0.225]
    x = x.transpose(2, 0, 1)[None].astype(np.float32)
    y = sess.run(None, {sess.get_inputs()[0].name: x})[0][0, 0]
    y = 1 / (1 + np.exp(-y))
    m = Image.fromarray((y * 255).clip(0, 255).astype(np.uint8)).resize(im.size, Image.BICUBIC)
    return np.asarray(m).astype(np.float64) / 255


def keep_largest(a: np.ndarray) -> np.ndarray:
    hard = a > 0.5
    lab, n = ndimage.label(hard)
    if n <= 1:
        return a
    sizes = ndimage.sum(hard, lab, range(1, n + 1))
    keep = lab == (np.argmax(sizes) + 1)
    keep = ndimage.binary_dilation(ndimage.binary_fill_holes(keep), iterations=20)
    return a * keep


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("photo")
    ap.add_argument("out")
    ap.add_argument("--crop", help="x0,y0,x1,y1 in original pixels")
    ap.add_argument("--crop-bottom", type=float, default=1.0, help="keep this fraction of the height after cutting out")
    args = ap.parse_args()

    im = ImageOps.exif_transpose(Image.open(args.photo)).convert("RGB")
    if args.crop:
        im = im.crop(tuple(int(v) for v in args.crop.split(",")))

    alpha = keep_largest(predict_alpha(im))
    rgb = np.asarray(im).astype(np.float64) / 255
    fg = estimate_foreground_ml(rgb, alpha)

    rgba = np.dstack([(fg * 255).clip(0, 255).astype(np.uint8), (alpha * 255).clip(0, 255).astype(np.uint8)])
    out = Image.fromarray(rgba, "RGBA")
    if args.crop_bottom < 1:
        out = out.crop((0, 0, out.size[0], int(out.size[1] * args.crop_bottom)))
    out = out.crop(out.split()[3].point(lambda v: 255 if v > 6 else 0).getbbox())
    out.save(args.out)
    print("saved", args.out, out.size)


if __name__ == "__main__":
    main()
