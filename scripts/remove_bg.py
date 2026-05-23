"""Remove the near-uniform background from a logo JPEG, save a clean PNG.

- Samples corner pixels to detect background color.
- Builds a smooth alpha channel based on color distance.
- Unmixes the background tint from semi-transparent pixels to avoid halos.
- Auto-crops to the bounding box of the content.
"""

import sys
from pathlib import Path
import numpy as np
from PIL import Image

SRC = Path(r"C:\Users\SONIK\Documents\WhatsApp Image 2026-05-23 at 5.22.08 PM.jpeg")
DST = Path(r"C:\Users\SONIK\Documents\StyleCraft\public\logo.png")

if not SRC.exists():
    sys.exit(f"Source not found: {SRC}")

img = Image.open(SRC).convert("RGBA")
arr = np.array(img).astype(np.float32)
h, w = arr.shape[:2]

# Sample background from a 10px strip in each corner — robust against single bad pixels.
strip = 10
samples = np.concatenate([
    arr[:strip, :strip, :3].reshape(-1, 3),
    arr[:strip, -strip:, :3].reshape(-1, 3),
    arr[-strip:, :strip, :3].reshape(-1, 3),
    arr[-strip:, -strip:, :3].reshape(-1, 3),
])
bg = np.median(samples, axis=0)
print(f"Detected background color: {bg.astype(int).tolist()}")

# Distance of every pixel from the background color.
diff = np.linalg.norm(arr[:, :, :3] - bg, axis=2)

# Soft alpha ramp: under LOW → fully transparent, over HIGH → fully opaque.
LOW, HIGH = 18.0, 55.0
alpha = np.clip((diff - LOW) / (HIGH - LOW), 0.0, 1.0)

# Unmix the background from partially-transparent pixels:
#   observed = a * F + (1 - a) * bg  →  F = (observed - (1 - a) * bg) / a
# Skip pixels with very low alpha (about to be hidden anyway).
safe_a = np.clip(alpha, 0.05, 1.0)[:, :, None]
unmixed = (arr[:, :, :3] - (1.0 - safe_a) * bg) / safe_a
unmixed = np.clip(unmixed, 0, 255)

out = np.zeros_like(arr)
out[:, :, :3] = unmixed
out[:, :, 3] = alpha * 255.0

result = Image.fromarray(out.astype(np.uint8), "RGBA")

# Auto-crop to the bounding box of opaque content (with a tiny margin).
bbox = result.getbbox()
if bbox:
    margin = 12
    x0, y0, x1, y1 = bbox
    x0 = max(0, x0 - margin)
    y0 = max(0, y0 - margin)
    x1 = min(w, x1 + margin)
    y1 = min(h, y1 + margin)
    result = result.crop((x0, y0, x1, y1))

DST.parent.mkdir(parents=True, exist_ok=True)
result.save(DST, "PNG", optimize=True)
print(f"Saved: {DST} ({result.size[0]}x{result.size[1]})")
