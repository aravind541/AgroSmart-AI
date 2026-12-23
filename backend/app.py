
import json
from pathlib import Path
from io import BytesIO

import numpy as np
import tensorflow as tf

from flask import Flask, jsonify, request, send_file, send_from_directory
from PIL import Image, UnidentifiedImageError
from tensorflow.keras.applications.mobilenet_v2 import preprocess_input


app = Flask(__name__)

# --------------------------------------------------
# PROJECT PATHS
# --------------------------------------------------

BASE_DIR = Path(__file__).resolve().parent
PROJECT_DIR = BASE_DIR.parent

MODEL_PATH = BASE_DIR / "models" / "rice_disease_model.keras"
CLASS_NAMES_PATH = BASE_DIR / "models" / "class_names.json"
FRONTEND_PATH = PROJECT_DIR / "index.html"

# --------------------------------------------------
# UPLOAD SETTINGS
# --------------------------------------------------

app.config["MAX_CONTENT_LENGTH"] = 8 * 1024 * 1024

ALLOWED_FORMATS = {"JPEG", "PNG", "WEBP"}

# --------------------------------------------------
# MODEL LOADING
# --------------------------------------------------

MODEL = None
CLASS_NAMES = []
MODEL_LOAD_ERROR = None
IMAGE_SIZE = (224, 224)


def load_rice_model():
    global MODEL, CLASS_NAMES, MODEL_LOAD_ERROR, IMAGE_SIZE

    try:
        if not MODEL_PATH.exists():
            raise FileNotFoundError("Trained model file not found.")

        if not CLASS_NAMES_PATH.exists():
            raise FileNotFoundError("Class names file not found.")

        # Load trained model
        MODEL = tf.keras.models.load_model(MODEL_PATH)

        # Load class names
        with open(CLASS_NAMES_PATH, "r", encoding="utf-8") as file:
            CLASS_NAMES = json.load(file)

        if not isinstance(CLASS_NAMES, list) or not CLASS_NAMES:
            raise ValueError("Invalid class names file.")

        # Read image dimensions expected by the model
        input_shape = MODEL.input_shape

        if isinstance(input_shape, list):
            input_shape = input_shape[0]

        if input_shape[1] and input_shape[2]:
            IMAGE_SIZE = (input_shape[1], input_shape[2])

        if MODEL.output_shape[-1] != len(CLASS_NAMES):
            raise ValueError(
                "Number of model outputs does not match class names."
            )

        MODEL_LOAD_ERROR = None

        print("\nRice model loaded successfully.")
        print("Classes:", CLASS_NAMES)
        print("Input image size:", IMAGE_SIZE)

    except Exception as error:
        MODEL = None
        MODEL_LOAD_ERROR = str(error)

        print("\nERROR: Could not load rice model.")
        print(MODEL_LOAD_ERROR)


# --------------------------------------------------
# FRONTEND ROUTES
# --------------------------------------------------

@app.route("/")
def home():
    if not FRONTEND_PATH.exists():
        return "index.html was not found.", 404

    return send_file(FRONTEND_PATH)


@app.route("/css/<path:filename>")
def serve_css(filename):
    return send_from_directory(PROJECT_DIR / "css", filename)


@app.route("/js/<path:filename>")
def serve_js(filename):
    return send_from_directory(PROJECT_DIR / "js", filename)


# --------------------------------------------------
# HEALTH CHECK
# --------------------------------------------------

@app.route("/api/health", methods=["GET"])
def health():

    return jsonify({
        "status": "online",
        "backend": "AgroSmart Rice Classification API",
        "model_ready": MODEL is not None,
        "classes": CLASS_NAMES if MODEL is not None else [],
        "message": (
            "Rice classification model is ready."
            if MODEL is not None
            else "Model is unavailable."
        )
    })


# --------------------------------------------------
# IMAGE PREPROCESSING
# --------------------------------------------------

def preprocess_image(image_bytes):

    with Image.open(BytesIO(image_bytes)) as image:

        image = image.convert("RGB")

        image = image.resize(
            IMAGE_SIZE,
            Image.Resampling.LANCZOS
        )

        image_array = np.asarray(image, dtype=np.float32)

    # Same preprocessing used during MobileNetV2 training
    image_array = preprocess_input(image_array)

    # Add batch dimension
    image_array = np.expand_dims(image_array, axis=0)

    return image_array


# --------------------------------------------------
# RICE IMAGE PREDICTION
# --------------------------------------------------

@app.route("/api/predict", methods=["POST"])
def predict():

    if MODEL is None:
        return jsonify({
            "success": False,
            "model_ready": False,
            "error": "Rice classification model is unavailable."
        }), 503

    if "image" not in request.files:
        return jsonify({
            "success": False,
            "error": "No image uploaded. Use the field name 'image'."
        }), 400

    uploaded_file = request.files["image"]

    if not uploaded_file.filename:
        return jsonify({
            "success": False,
            "error": "Please select an image."
        }), 400

    try:
        image_bytes = uploaded_file.read()

        if not image_bytes:
            return jsonify({
                "success": False,
                "error": "Uploaded image is empty."
            }), 400

        # Validate image format and content
        with Image.open(BytesIO(image_bytes)) as image:
            image_format = image.format
            image.verify()

        if image_format not in ALLOWED_FORMATS:
            return jsonify({
                "success": False,
                "error": "Only JPG, PNG and WEBP images are supported."
            }), 400

        # Prepare image for the model
        processed_image = preprocess_image(image_bytes)

        # Run model prediction
        predictions = MODEL.predict(
            processed_image,
            verbose=0
        )[0]

        predicted_index = int(np.argmax(predictions))

        predicted_class = CLASS_NAMES[predicted_index]

        confidence = float(predictions[predicted_index]) * 100
        # Get top 3 predictions
        top_indices = np.argsort(predictions)[::-1][:3]
        top_predictions = []
        for index in top_indices:
                    top_predictions.append({
                        "class": CLASS_NAMES[int(index)],
                        "confidence": round(
                            float(predictions[index]) * 100, 2
                        )
                    })

        # Reject images when the model is not confident enough
        CONFIDENCE_THRESHOLD = 60.0

        if confidence < CONFIDENCE_THRESHOLD:
            return jsonify({
                "success": False,
                "error": (
                    "This image could not be reliably identified as a rice "
                    "leaf condition. Please upload a clear rice leaf photo."
                    ),
                    "confidence": round(confidence, 2),
                    "predicted_class": predicted_class,
                     "top_predictions": top_predictions
                    }), 422

        

        return jsonify({
            "success": True,
            "model_ready": True,
            "prediction": predicted_class,
            "confidence": round(confidence, 2),
            "top_predictions": top_predictions,
            "message": "Image classification completed."
        }), 200

    except (
        UnidentifiedImageError,
        OSError,
        Image.DecompressionBombError
    ):
        return jsonify({
            "success": False,
            "error": "Invalid or unsupported image."
        }), 400

    except Exception as error:
        print("Prediction error:", error)

        return jsonify({
            "success": False,
            "error": "An error occurred while processing the image."
        }), 500


# --------------------------------------------------
# FILE SIZE ERROR
# --------------------------------------------------

@app.errorhandler(413)
def file_too_large(error):

    return jsonify({
        "success": False,
        "error": "Image is too large. Maximum size is 8 MB."
    }), 413


# --------------------------------------------------
# LOAD MODEL FOR PRODUCTION
# --------------------------------------------------

load_rice_model()


# --------------------------------------------------
# START APPLICATION
# --------------------------------------------------

if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True,
        use_reloader=False
    )
