
from pathlib import Path
from collections import Counter

PROJECT_DIR = Path(__file__).resolve().parent.parent
DATASET_DIR = PROJECT_DIR / "datasets" / "rice_raw"

IMAGE_EXTENSIONS = {
    ".jpg", ".jpeg", ".png", ".webp", ".bmp"
}

if not DATASET_DIR.exists():
    print("ERROR: Dataset directory not found.")
    raise SystemExit(1)

total_images = 0
class_counts = {}

print("\n========== RICE DATASET INSPECTION ==========\n")

for folder in sorted(DATASET_DIR.rglob("*")):
    if not folder.is_dir():
        continue

    images = [
        file for file in folder.iterdir()
        if file.is_file() and file.suffix.lower() in IMAGE_EXTENSIONS
    ]

    if images:
        class_counts[folder.name] = len(images)
        total_images += len(images)

for class_name, count in class_counts.items():
    print(f"{class_name:25} : {count}")

print("\n---------------------------------------------")
print("Total classes found:", len(class_counts))
print("Total images found:", total_images)
print("---------------------------------------------")

if len(class_counts) != 10:
    print("WARNING: Expected 10 categories. Please inspect the folders.")
else:
    print("SUCCESS: All 10 categories detected.")
