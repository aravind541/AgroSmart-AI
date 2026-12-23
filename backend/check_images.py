
from pathlib import Path
from PIL import Image, UnidentifiedImageError
from collections import Counter

PROJECT_DIR = Path(__file__).resolve().parent.parent
DATASET_DIR = PROJECT_DIR / "datasets" / "rice_raw"

EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".bmp"}

total = 0
valid = 0
invalid = 0
dimensions = Counter()
invalid_files = []

print("\n========== IMAGE QUALITY CHECK ==========\n")

# Find class folders containing images directly
class_folders = []

for folder in DATASET_DIR.rglob("*"):
    if folder.is_dir():
        images = [
            f for f in folder.iterdir()
            if f.is_file() and f.suffix.lower() in EXTENSIONS
        ]
        if images:
            class_folders.append((folder, images))

for folder, images in sorted(class_folders):
    class_valid = 0
    class_invalid = 0

    for file in images:
        total += 1

        try:
            with Image.open(file) as img:
                img.verify()

            with Image.open(file) as img:
                dimensions[img.size] += 1

            valid += 1
            class_valid += 1

        except (UnidentifiedImageError, OSError, ValueError):
            invalid += 1
            class_invalid += 1
            invalid_files.append(str(file))

    print(
        f"{folder.name:25} "
        f"Valid: {class_valid:4} | "
        f"Invalid: {class_invalid:4}"
    )

print("\n========== FINAL REPORT ==========")
print("Total images:", total)
print("Valid images:", valid)
print("Invalid images:", invalid)
print("Unique image dimensions:", len(dimensions))

print("\nMost common image dimensions:")
for size, count in dimensions.most_common(10):
    print(f"{size}: {count} images")

if invalid_files:
    print("\nInvalid image files:")
    for file in invalid_files[:20]:
        print(file)

print("\nImage quality inspection completed.")
