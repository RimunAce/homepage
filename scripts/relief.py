"""Regenerate the portfolio reliefs offline: python scripts/relief.py [tile-cache].

Requires numpy, scipy and Pillow. Source credits and projections: PRODUCT.md.
"""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.request import urlopen
import math
import sys
import tempfile

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates, median_filter

cache = Path(sys.argv[1] if len(sys.argv) > 1 else tempfile.gettempdir())
output = Path(__file__).resolve().parents[1] / "public/images/work"
width, height = 2000, 1220


def tiles(name, zoom, x0, y0):
    def read(xy):
        x, y = xy
        path = cache / f"{name}-{x}-{y}.png"
        if not path.exists():
            url = f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{zoom}/{x}/{y}.png"
            with urlopen(url, timeout=25) as response:
                path.write_bytes(response.read())
        with Image.open(path) as image:
            red, green, blue = np.asarray(image.convert("RGB"), dtype=float).transpose(2, 0, 1)
        return red * 256 + green + blue / 256 - 32768

    with ThreadPoolExecutor(5) as pool:
        parts = list(pool.map(read, [(x, y) for y in range(y0, y0 + 4) for x in range(x0, x0 + 5)]))
    return np.block([parts[i:i + 5] for i in range(0, 20, 5)])


def project(pixels, rows):
    # Paint back to front so elevation picking always samples the visible slope.
    result = np.zeros_like(pixels)
    columns = np.arange(width)
    for j in range(height - 1):
        dest = rows[j].clip(0, height - 1)
        result[dest, columns] = pixels[j]
        gap = rows[j + 1] - rows[j]
        for k in range(1, gap.max()):
            x = np.where((gap > k) & (dest + k < height))[0]
            t = (k / gap[x])[:, None]
            result[dest[x] + k, x] = (1 - t) * pixels[j, x] + t * pixels[j + 1, x]
    return result


def render(name, zoom, x0, y0, longitude, latitude, pitch, lift, horizon):
    dem = tiles(name, zoom, x0, y0)
    if name == "sabah":
        dem[:, :355] = median_filter(dem[:, :355], size=21)
    cx = ((longitude + 180) / 360 * 2**zoom - x0) * 256 - .5
    cy = ((1 - np.arcsinh(np.tan(np.radians(latitude))) / np.pi) / 2 * 2**zoom - y0) * 256 - .5
    c, s = math.cos(.196), math.sin(.196)
    x, y = np.meshgrid((np.arange(width) - width / 2) / 1.63,
                       (np.arange(height) - height * horizon) / (1.63 * pitch))
    u, v = c * x - s * y + cx, s * x + c * y + cy
    land = gaussian_filter(map_coordinates(dem, [v, u], mode="nearest"), 1.15)
    edge = np.clip(np.minimum.reduce([u, 1280 - u, v, 1024 - v]) / 100, 0, 1)
    fade = edge * np.clip((1 - (x / 622)**2 - (y / 513)**2) / .43, 0, 1)
    fade *= np.clip((height - np.arange(height)[:, None] - 1) / 68, 0, 1)
    fade = fade**2 * (3 - 2 * fade)
    rows = (np.arange(height)[:, None] - np.maximum(0, land) * lift * fade).round().astype(int)
    gy, gx = np.gradient(land * lift)
    norm = np.sqrt(1 + gy**2 + gx**2)
    occlusion = (gaussian_filter(land, 15) - land) * .002
    sea = land < .6
    palette = [[36,104,102], [44,116,103], [66,129,105], [111,160,121], [158,176,136],
               [195,191,162], [213,218,204], [245,242,230]]
    base = np.stack([np.interp(land, [0,120,400,1050,1600,2350,2900,3800], a)
                     for a in zip(*palette)], axis=2)
    base[sea] = np.stack([np.interp(land[sea], [-450,-110,-30,-1,1], a)
                          for a in zip(*[[9,11,16],[11,19,29],[16,40,58],[23,62,75],[50,103,117]])], axis=1)
    for phase, dx, dy, dz, direct, ambient in [
        ("morning", .94, .28, .22, [1.44,1.06,.64], [.38,.45,.53]),
        ("day", .83, .48, .385, [1,1,1], [.59,.59,.59]),
        ("evening", -.89, .36, .18, [1.78,.76,.56], [.52,.38,.46]),
        ("night", -.64, .71, .4, [.53,.77,1.16], [.22,.32,.46]),
    ]:
        light = (dx * gx + dy * gy + dz) / norm
        rgb = base * np.clip(ambient + (.79 * light - occlusion)[..., None] * direct, .13, 2) + [1,6,11]
        rgb[sea] = base[sea] * np.sqrt(np.array(ambient) / .59)
        shade = np.clip([9,11,16] + (rgb - [9,11,16]) * fade[..., None], 0, 255).astype(np.uint8)
        image = Image.fromarray(project(shade, rows))
        image.paste((9, 11, 16), (0, height - 1, width, height))
        filename = name if phase == "day" else f"{name}-{phase}"
        image.save(output / f"{filename}.webp", quality=87, method=6)
        print(filename, flush=True)

    # Preserve lowland detail: 0 outside, 1 sea, then 2 m steps to 100 m and 20 m above.
    visible, opacity = project(np.stack([land, fade], axis=2), rows).transpose(2, 0, 1)
    codes = np.where(visible <= 100, 2 + visible / 2, 52 + (visible - 100) / 20)
    codes[visible < .6] = 1
    codes[opacity < .38] = 0
    sample = Image.fromarray(codes.round().clip(0, 255).astype(np.uint8))
    sample.resize((1000, 610), Image.Resampling.NEAREST).save(output / f"{name}-height.png", optimize=True)
    # Draw isolines before projection to avoid lines across occluded valleys.
    lines = np.clip(1 - np.abs((land + 125) % 250 - 125) / (norm * 1.55 / lift), 0, 1)
    mask = project((lines * fade * (land > 125))[:, :, None], rows)[:, :, 0]
    alpha = Image.fromarray((mask * 255).astype(np.uint8))
    contour = Image.new("RGBA", (width, height), "#fff3be")
    contour.putalpha(alpha)
    contour.save(output / f"{name}-contours.webp", quality=78, alpha_quality=40, method=6)


if __name__ == "__main__":
    render("kinabalu", 13, 6746, 3955, 116.5581, 6.075, .60, .096, .63)
    render("sabah", 11, 1683, 988, 116.295, 5.99, .68, .084, .59)
