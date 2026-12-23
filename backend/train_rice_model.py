
import json
from pathlib import Path

import numpy as np
import tensorflow as tf

from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, confusion_matrix

# --------------------------------------------------
# 1. CONFIGURATION
# --------------------------------------------------

PROJECT_DIR = Path(__file__).resolve().parent.parent

DATASET_DIR = (
    PROJECT_DIR
    / "datasets"
    / "rice_raw"
    / "A Rice Leaf Disease Image Dataset for Multi-Class"
)

MODEL_DIR = PROJECT_DIR / "backend" / "models"

MODEL_PATH = MODEL_DIR / "rice_disease_model.keras"
CLASS_PATH = MODEL_DIR / "class_names.json"

IMAGE_SIZE = (224, 224)
BATCH_SIZE = 16
SEED = 42
EPOCHS = 10

IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".bmp"}

tf.keras.utils.set_random_seed(SEED)

MODEL_DIR.mkdir(parents=True, exist_ok=True)

# --------------------------------------------------
# 2. LOAD DATASET FILE PATHS
# --------------------------------------------------

if not DATASET_DIR.exists():
    raise FileNotFoundError(
        f"Dataset folder not found: {DATASET_DIR}"
    )

class_names = sorted([
    folder.name
    for folder in DATASET_DIR.iterdir()
    if folder.is_dir()
])

if len(class_names) != 10:
    raise ValueError(
        f"Expected 10 classes, found {len(class_names)}: {class_names}"
    )

file_paths = []
labels = []

print("\nDataset categories:")

for label, class_name in enumerate(class_names):

    class_folder = DATASET_DIR / class_name

    images = sorted([
        file for file in class_folder.iterdir()
        if file.is_file()
        and file.suffix.lower() in IMAGE_EXTENSIONS
    ])

    print(f"{class_name}: {len(images)} images")

    for image_path in images:
        file_paths.append(str(image_path))
        labels.append(label)

file_paths = np.array(file_paths)
labels = np.array(labels)

print("\nTotal images:", len(file_paths))
print("Total classes:", len(class_names))

# --------------------------------------------------
# 3. STRATIFIED DATA SPLIT
# --------------------------------------------------

train_paths, remaining_paths, train_labels, remaining_labels = (
    train_test_split(
        file_paths,
        labels,
        test_size=0.30,
        random_state=SEED,
        stratify=labels
    )
)

val_paths, test_paths, val_labels, test_labels = (
    train_test_split(
        remaining_paths,
        remaining_labels,
        test_size=0.50,
        random_state=SEED,
        stratify=remaining_labels
    )
)

print("\nDataset split:")
print("Training:", len(train_paths))
print("Validation:", len(val_paths))
print("Testing:", len(test_paths))

# --------------------------------------------------
# 4. CREATE TENSORFLOW DATA PIPELINES
# --------------------------------------------------

AUTOTUNE = tf.data.AUTOTUNE

def load_image(path, label):

    image = tf.io.read_file(path)

    image = tf.io.decode_image(
        image,
        channels=3,
        expand_animations=False
    )

    image.set_shape([None, None, 3])

    image = tf.image.resize(image, IMAGE_SIZE)

    image = tf.cast(image, tf.float32)

    image = tf.keras.applications.mobilenet_v2.preprocess_input(
        image
    )

    return image, label


def create_dataset(paths, labels, training=False):

    dataset = tf.data.Dataset.from_tensor_slices(
        (paths, labels)
    )

    if training:
        dataset = dataset.shuffle(
            len(paths),
            seed=SEED
        )

    dataset = dataset.map(
        load_image,
        num_parallel_calls=AUTOTUNE
    )

    dataset = dataset.batch(BATCH_SIZE)

    dataset = dataset.prefetch(AUTOTUNE)

    return dataset


train_ds = create_dataset(
    train_paths,
    train_labels,
    training=True
)

val_ds = create_dataset(
    val_paths,
    val_labels
)

test_ds = create_dataset(
    test_paths,
    test_labels
)

# --------------------------------------------------
# 5. BUILD MOBILENETV2 MODEL
# --------------------------------------------------

data_augmentation = tf.keras.Sequential([
    tf.keras.layers.RandomFlip("horizontal"),
    tf.keras.layers.RandomRotation(0.08),
    tf.keras.layers.RandomZoom(0.10)
])

base_model = tf.keras.applications.MobileNetV2(
    input_shape=(224, 224, 3),
    include_top=False,
    weights="imagenet"
)

base_model.trainable = False

inputs = tf.keras.Input(shape=(224, 224, 3))

x = data_augmentation(inputs)

x = base_model(x, training=False)

x = tf.keras.layers.GlobalAveragePooling2D()(x)

x = tf.keras.layers.Dropout(0.30)(x)

outputs = tf.keras.layers.Dense(
    len(class_names),
    activation="softmax"
)(x)

model = tf.keras.Model(inputs, outputs)

model.compile(
    optimizer=tf.keras.optimizers.Adam(learning_rate=0.001),
    loss="sparse_categorical_crossentropy",
    metrics=["accuracy"]
)

model.summary()

# --------------------------------------------------
# 6. CALLBACKS
# --------------------------------------------------

callbacks = [

    tf.keras.callbacks.ModelCheckpoint(
        filepath=str(MODEL_PATH),
        monitor="val_loss",
        save_best_only=True
    ),

    tf.keras.callbacks.EarlyStopping(
        monitor="val_loss",
        patience=3,
        restore_best_weights=True
    )
]

# --------------------------------------------------
# 7. TRAIN MODEL
# --------------------------------------------------

print("\nStarting rice disease model training...\n")

history = model.fit(
    train_ds,
    validation_data=val_ds,
    epochs=EPOCHS,
    callbacks=callbacks
)

# --------------------------------------------------
# 8. SAVE CLASS NAMES
# --------------------------------------------------

with open(CLASS_PATH, "w", encoding="utf-8") as file:
    json.dump(class_names, file, indent=4)

# --------------------------------------------------
# 9. EVALUATE ON TEST DATA
# --------------------------------------------------

print("\nLoading best saved model...")

best_model = tf.keras.models.load_model(MODEL_PATH)

test_loss, test_accuracy = best_model.evaluate(test_ds)

print("\n========== TEST RESULTS ==========")

print(f"Test Loss: {test_loss:.4f}")
print(f"Test Accuracy: {test_accuracy * 100:.2f}%")

# --------------------------------------------------
# 10. CLASSIFICATION REPORT
# --------------------------------------------------

predictions = best_model.predict(test_ds)

predicted_labels = np.argmax(predictions, axis=1)

print("\nClassification Report:\n")

print(
    classification_report(
        test_labels,
        predicted_labels,
        labels=np.arange(len(class_names)),
        target_names=class_names,
        zero_division=0
    )
)

print("\nConfusion Matrix:\n")

print(
    confusion_matrix(
        test_labels,
        predicted_labels,
        labels=np.arange(len(class_names))
    )
)

print("\nModel saved at:", MODEL_PATH)
print("Class names saved at:", CLASS_PATH)
print("\nTraining and evaluation completed.")
