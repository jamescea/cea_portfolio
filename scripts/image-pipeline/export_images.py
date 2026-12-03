"""
Export step of the photo pipeline: source-images/ -> public/images/ + src/data/images.json

  python scripts/image-pipeline/export_images.py

Reads the lossless cutout masters in source-images/cutouts/ and the untouched
originals in source-images/originals/, and writes AVIF + WebP at several widths
(used by <Picture> via srcset), the halftone print layer, and the manifest.

Requires: pip install pillow pillow-heif numpy   (Pillow >= 11.3 for AVIF)

To fix a rough cutout edge, edit the PNG in source-images/cutouts/ (e.g. in
Photoshop/GIMP/Photopea) and re-run this script. See segment.py for how the
cutouts were made.
"""
import os, json, numpy as np
from PIL import Image, ImageOps, ImageDraw
import pillow_heif; pillow_heif.register_heif_opener()
from pathlib import Path
P=str(Path(__file__).resolve().parents[2]).replace("\\","/")
SRC=P+"/source-images"; OUT=P+"/public/images"
manifest={}
def emit(im, folder, name, widths, q_webp=84, q_avif=60):
    entries=[]
    for w in widths:
        if w>im.size[0]: w=im.size[0]
        r=im.copy(); r.thumbnail((w, 100000), Image.LANCZOS)
        base=f"{OUT}/{folder}/{name}-{w}"
        r.save(base+".webp", quality=q_webp, method=6)
        r.save(base+".avif", quality=q_avif, speed=4)
        entries.append(w)
    entries=sorted(set(entries))
    manifest[name]={"folder":folder,"widths":entries,"w":im.size[0],"h":im.size[1]}
    print(name, im.size, entries, [os.path.getsize(f"{OUT}/{folder}/{name}-{w}.avif")//1024 for w in entries],"KB avif")
cut=lambda n: Image.open(f"{SRC}/cutouts/{n}.png").convert("RGBA")
emit(cut("profile-cutout"),"cutouts","profile",[400,600,800,1025])
emit(cut("portrait-cutout"),"cutouts","portrait",[480,700,1000,1300])
emit(cut("fullbody-cutout"),"cutouts","fullbody",[320,460,700])

# halftone print layer from the new portrait
head=cut("portrait-cutout"); head.thumbnail((1000,1000), Image.LANCZOS)
g=np.asarray(head.convert("L")).astype(float)/255; al=np.asarray(head.split()[3])
m=al>128; lo,hi=np.percentile(g[m],2),np.percentile(g[m],98); g=np.clip((g-lo)/(hi-lo),0,1)
W,H=head.size; cell=8
ht=Image.new("RGBA",(W,H),(0,0,0,0)); d=ImageDraw.Draw(ht)
for yi,y in enumerate(range(0,H,cell)):
    off=cell/2 if yi%2 else 0
    for x in np.arange(off,W,cell):
        cx,cy=int(x+cell/2),int(y+cell/2)
        if cx>=W or cy>=H or al[cy,cx]<128: continue
        r=cell*0.7*(1-g[cy,cx])**1.5
        if r>0.5: d.ellipse((cx-r,cy-r,cx+r,cy+r),fill=(20,18,16,255))
ht.save(f"{OUT}/cutouts/portrait-halftone.webp",quality=86,method=6)
manifest["portrait-halftone"]={"w":W,"h":H}

# flat silhouette masks for the offset "print shadow" behind the cutouts.
# Only the alpha matters, so a one-colour lossless WebP is a fraction of the photo's size.
def silhouette(n, name, width):
    im=cut(n); im.thumbnail((width,100000), Image.LANCZOS)
    mask=Image.new("RGBA", im.size, (0,0,0,0)); mask.putalpha(im.split()[3])
    mask.save(f"{OUT}/cutouts/{name}.webp", lossless=True, quality=100, method=6)
    print(name, im.size, os.path.getsize(f"{OUT}/cutouts/{name}.webp")//1024, "KB")
silhouette("profile-cutout","profile-mask",600)
silhouette("fullbody-cutout","fullbody-mask",400)

def photo(src, name, box, widths):
    im=ImageOps.exif_transpose(Image.open(f"{SRC}/originals/{src}")).convert("RGB")
    if box:
        W,H=im.size; im=im.crop((int(box[0]*W),int(box[1]*H),int(box[2]*W),int(box[3]*H)))
    emit(im,"photos",name,widths,q_webp=80,q_avif=55)
photo("IMG_1275.JPG","stage-host",(0.0,0.0,1.0,0.88),[480,720,1100])
photo("IMG_1092.JPG","event-suit",(0.22,0.0,0.78,0.85),[420,800])
photo("IMG_0134.HEIC","lab-session",(0.3,0.25,1.0,1.0),[400,640,1000])
photo("IMG_8089.PNG","nu-moa-campus",(0.25,0.12,1.0,0.42),[400,765])
json.dump(manifest, open(P+"/src/data/images.json","w"), indent=1)
