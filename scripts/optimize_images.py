from pathlib import Path
from PIL import Image


PROJECT_ROOT = Path(__file__).resolve().parents[1]
SOURCE_DIR = PROJECT_ROOT / "source-assets" / "projects"
OUTPUT_DIR = PROJECT_ROOT / "public" / "assets" / "projects"
MAX_LONG_EDGE = 1800
WEBP_QUALITY = 82


def optimize_image(source: Path) -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    target = OUTPUT_DIR / f"{source.stem}.webp"

    with Image.open(source) as image:
        image = image.convert("RGB")
        longest_edge = max(image.size)

        if longest_edge > MAX_LONG_EDGE:
            scale = MAX_LONG_EDGE / longest_edge
            size = (round(image.width * scale), round(image.height * scale))
            image = image.resize(size, Image.Resampling.LANCZOS)

        image.save(target, "WEBP", quality=WEBP_QUALITY, method=6)

    before = source.stat().st_size
    after = target.stat().st_size
    print(f"{source.name}: {before / 1024:.0f} KB -> {after / 1024:.0f} KB")


for png_file in sorted(SOURCE_DIR.glob("*.png")):
    optimize_image(png_file)
