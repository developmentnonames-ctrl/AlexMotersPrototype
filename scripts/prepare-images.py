"""One-off asset pipeline: turns the raw client photos in ./bikes and ./fb into
web-ready images. Re-run with: python scripts/prepare-images.py
- bikes/*.png      -> src/assets/bikes/*.webp   (trimmed, transparent, used by astro:assets)
- fb/ gallery shots -> src/assets/gallery/*.webp
- fb/ product shots -> public/images/products/<handle>.webp (square; URLs referenced by mock data,
                       later these will come from Medusa's file storage instead)
"""
from pathlib import Path
from PIL import Image, ImageStat

ROOT = Path(__file__).resolve().parent.parent
FB = ROOT / "fb"

def fb(n): return FB / f"fb_image_{n}_20261205.jpg"

def pad_square(im, color=None):
    w, h = im.size
    if color is None:
        # sample the outer 4px border so padding blends with the photo background
        strip = [im.crop((0, 0, w, 4)), im.crop((0, h - 4, w, h)), im.crop((0, 0, 4, h)), im.crop((w - 4, 0, w, h))]
        means = [ImageStat.Stat(s).mean for s in strip]
        color = tuple(int(sum(m[i] for m in means) / 4) for i in range(3))
    s = max(w, h)
    out = Image.new("RGB", (s, s), color)
    out.paste(im, ((s - w) // 2, (s - h) // 2))
    return out

def crop_frac(im, box):
    w, h = im.size
    return im.crop((int(box[0] * w), int(box[1] * h), int(box[2] * w), int(box[3] * h)))

def center_square(im, bias=0.5):
    w, h = im.size
    s = min(w, h)
    x = int((w - s) * bias) if w > h else 0
    y = int((h - s) * bias) if h > w else 0
    return im.crop((x, y, x + s, y + s))

# (crop box as fractions, pad colour) — "sample" picks the colour just inside the crop's left edge
BANNER = ((0.02, 0.27, 0.93, 0.755), (255, 255, 255))   # red "price drop" template: product area only
GREEN = ((0.10, 0.25, 0.90, 0.80), "sample")             # black/green COD template
WHITE = ((0.09, 0.27, 0.91, 0.84), (255, 255, 255))      # black/white COD template

# handle -> (source number, mode, arg)
PRODUCTS = {
    "starter-clutch-hub-taiwan": (16, "crop", BANNER),
    "starter-clutch-roller-set-japan": (17, "crop", BANNER),
    "carburetor-insulator": (18, "crop", BANNER),
    "handle-switch-assembly": (19, "crop", BANNER),
    "gear-pedal": (20, "crop", BANNER),
    "brake-pedal": (21, "crop", BANNER),
    "tail-light-assembly": (22, "crop", BANNER),
    "rear-footrest-pair": (23, "crop", BANNER),
    "chain-sprocket-kit-japan": (24, "crop", BANNER),
    "benly-signal-light-heavy": (25, "crop", BANNER),
    "front-footrest-pair-cd200": (26, "crop", BANNER),
    "blue-halogen-headlight-bulb": (27, "crop", BANNER),
    "nikko-horn": (164, "square", 0.5),
    "takasago-rear-shocks": (126, "square", 0.45),
    "stainless-front-mudguard": (34, "square", 0.5),
    "stainless-rear-mudguard": (33, "square", 0.5),
    "stainless-exhaust-header-pipes": (130, "square", 0.5),
    "chrome-silencer-pair": (105, "square", 0.6),
    "stainless-nut-bolt-kit": (110, "square", 0.5),
    "headlight-nut-bolt-set": (111, "square", 0.5),
    "stainless-rear-carrier": (108, "square", 0.5),
    "stainless-crash-guard": (121, "square", 0.5),
    "stainless-chain-adjusters": (101, "square", 0.5),
    "stainless-front-footrests": (115, "square", 0.5),
    "speedometer-cd125": (40, "crop", GREEN),
    "carburetor-cd125": (41, "crop", GREEN),
    "handlebar-taiwan": (37, "crop", GREEN),
    "starter-motor": (54, "square", 0.5),
    "chrome-mirror-pair": (187, "square", 0.5),
    "classic-ribbed-seat": (193, "pad", None),
    "cable-dust-cover-rubber": (147, "crop", WHITE),
    "mudguard-bush-set": (148, "crop", WHITE),
    "battery-belt-rubber": (149, "crop", WHITE),
    "side-cover-cup-rubber": (150, "crop", WHITE),
    "speedometer-rubber": (151, "crop", WHITE),
    "fork-cover-reflector-set": (184, "square", 0.5),
    "cd200-roadmaster-emblem": (172, "square", 0.5),
}

GALLERY = {"ride-red-cd200": 138, "ride-blue-cd185-street": 139, "ride-blue-cd200-field": 140,
           "ride-red-cd200-roadside": 141, "ride-sky-cd200": 142, "ride-mountain": 183,
           "ride-night": 186, "ride-red-garden": 74, "ride-blue-tour": 75,
           "ride-red-beach": 77, "stage-classic": 14, "parts-haul": 167}

def main():
    out = ROOT / "public/images/products"; out.mkdir(parents=True, exist_ok=True)
    for handle, (n, mode, arg) in PRODUCTS.items():
        im = Image.open(fb(n)).convert("RGB")
        if mode == "crop":
            box, color = arg
            im = crop_frac(im, box)
            if color == "sample":
                color = im.getpixel((6, im.height // 2))
            im = pad_square(im, color)
        elif mode == "square":
            im = center_square(im, arg)
        else:
            im = pad_square(im)
        im.resize((720, 720), Image.LANCZOS).save(out / f"{handle}.webp", quality=82, method=6)

    g = ROOT / "src/assets/gallery"; g.mkdir(parents=True, exist_ok=True)
    for name, n in GALLERY.items():
        im = Image.open(fb(n)).convert("RGB")
        im.save(g / f"{name}.webp", quality=85, method=6)

    b = ROOT / "src/assets/bikes"; b.mkdir(parents=True, exist_ok=True)
    for name in ("CD125", "CD185", "CD200"):
        im = Image.open(ROOT / "bikes" / f"{name}.png").convert("RGBA")
        im = im.crop(im.getchannel("A").point(lambda a: 255 if a > 8 else 0).getbbox())
        im.thumbnail((1800, 1800), Image.LANCZOS)
        im.save(b / f"{name.lower()}.webp", quality=88, method=6)
        print(name, im.size)

if __name__ == "__main__":
    main()
