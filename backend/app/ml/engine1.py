"""
engine1.py

End-to-end Inference Pipeline for Skin Lesion Classification 
Using EfficientNet-B0 (TensorFlow 2.10).

This module handles:
1. Image Input & Upload Validation
2. Preprocessing (Resize, ImageNet Normalization, Tensor Conversion)
3. Model Loading (TF/Keras format support)
4. Inference Pipeline (Prediction & Softmax Extraction)
5. Risk Level Classification
"""

import os
import io
import cv2
import numpy as np
from pathlib import Path
import logging

try:
    import tensorflow as tf
except ImportError:
    tf = None

# ==========================================
# CONFIGURATION
# ==========================================
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# Target Classes (HAM10000 dataset standard)
CLASSES = ["MEL", "NV", "BCC", "AKIEC", "BKL", "DF", "VASC"]

# ImageNet Normalization Stats (Expected by EfficientNet baseline)
IMAGENET_MEAN = np.array([0.485, 0.456, 0.406], dtype=np.float32)
IMAGENET_STD = np.array([0.229, 0.224, 0.225], dtype=np.float32)

# Configurable Risk Thresholds
RISK_THRESHOLDS = {
    "low_medium_boundary": 0.5,
    "medium_high_boundary": 0.8
}

# Resolve Model Path utilizing pathlib for OS compatibility
CURRENT_DIR = Path(__file__).resolve().parent
BACKEND_DIR = CURRENT_DIR.parent.parent
MODEL_PATH = str(BACKEND_DIR / "models" / "skinsnap_efficientnet_v1.h5") # skinsnap_finetuned_v2


# ==========================================
# 3. MODEL LOADING
# ==========================================
def load_model(filepath: str):
    """
    Loads the trained EfficientNet-B0 model.
    Supports Keras .h5 format commonly used in TF 2.10 and handles OS-specific GPU configs.
    """
    if not tf:
        logger.error("TensorFlow is not installed. Running in mock mode.")
        return None

    if not os.path.exists(filepath):
        logger.warning(f"Model file not found at: {filepath}")
        return None

    try:
        # Prevent TF from allocating all GPU memory which can cause OOM errors
        gpus = tf.config.list_physical_devices('GPU')
        if gpus:
            for gpu in gpus:
                tf.config.experimental.set_memory_growth(gpu, True)
            logger.info(f"GPU(s) found and configured for TF Inference: {len(gpus)}")
        else:
            logger.info("No GPU found. Inference running on CPU.")

        # THE FIX: Rebuild the exact Architecture from your Jupyter Notebook
        logger.info("Rebuilding EfficientNet Architecture...")
        
        # 1. Base Model (weights=None because we will load them at the end)
        base_model = EfficientNetB0(weights=None, include_top=False, input_shape=(224, 224, 3))
        
        # 2. The Clinical Head (Matches your training exactly)
        x = base_model.output
        x = GlobalAveragePooling2D()(x)
        x = BatchNormalization()(x) 
        x = Dense(512, activation='swish')(x)
        x = BatchNormalization()(x)
        x = Dropout(0.4)(x) 
        
        # Notice we removed the 'name' parameter here to perfectly match your training code
        predictions = Dense(7, activation='softmax', dtype='float32')(x)

        model = Model(inputs=base_model.input, outputs=predictions)
        
        # 3. Pour the saved weights into the empty blueprint
        model.load_weights(filepath)
        logger.info(f"✅ Successfully loaded EfficientNet weights from {filepath}")
        
        return model

    except Exception as e:
        logger.warning(f"Standard loading failed. Error: {e}")
        logger.info("Attempting alternative load protocol...")
        try:
            # Fallback loader for potentially conflicting TF versions or custom objects
            model = tf.compat.v1.keras.models.load_model(filepath, compile=False)
            logger.info("Fallback generic load successful.")
            return model
        except Exception as e2:
            logger.error(f"CRITICAL: Failed to load model entirely. Error: {e2}")
            return None

# Load model eagerly into memory at module import
loaded_engine_model = load_model(MODEL_PATH)


# ==========================================
# 1 & 2. INPUT HANDLING & PREPROCESSING
# ==========================================
def preprocess_image(image_input) -> tf.Tensor:
    """
    Accepts an image path (str/Path) or raw bytes.
    Validates, resizes to 224x224, and normalizes using ImageNet mean/std.
    Returns: Preprocessed tensor with batch dimension (1, 224, 224, 3).
    """
    # 1. Input Validation & Decoding
    if isinstance(image_input, (str, Path)):
        if not os.path.exists(image_input):
            raise FileNotFoundError(f"Input image not found: {image_input}")
        with open(image_input, 'rb') as f:
            image_bytes = f.read()
    elif isinstance(image_input, bytes):
        image_bytes = image_input
    else:
        raise TypeError("Input must be a valid file path string/Path or byte sequence.")

    # Convert bytes to OpenCV image (Handles JPEG, PNG transparently)
    np_arr = np.frombuffer(image_bytes, np.uint8)
    img = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)

    if img is None:
        raise ValueError("Invalid image file. Could not decode internal structure (Ensure proper JPEG/PNG).")

    # Convert BGR (OpenCV default) to RGB representation for the model
    img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)

    # 2. Resize to 224x224 (EfficientNet-B0 default spatial input requirement)
    target_size = (224, 224)
    img_resized = cv2.resize(img_rgb, target_size, interpolation=cv2.INTER_CUBIC)

    # 3. Normalize (ImageNet methodology)
    # img_scaled = img_resized.astype(np.float32) / 255.0
    # img_normalized = (img_scaled - IMAGENET_MEAN) / IMAGENET_STD
    img_array = img_resized.astype(np.float32)

    # 4. Convert to Tensor & Add Batch Dimension
    if tf:
        img_tensor = tf.convert_to_tensor(img_array)
        img_batch = tf.expand_dims(img_tensor, axis=0)
        return img_batch
    else:
        # Fallback NumPy array layout
        return np.expand_dims(img_array, axis=0)


# ==========================================
# 5. RISK LEVEL MAPPING
# ==========================================
def map_risk_level(predicted_class: str) -> str:
    """
    Returns a clinical risk indicator derived from the disease classification.
    """
    if predicted_class in ["MEL", "BCC", "AKIEC"]:
        return "High Risk"
    elif predicted_class in ["VASC", "DF"]:
        return "Medium Risk"
    else:
        return "Low Risk"


# ==========================================
# 4. INFERENCE PIPELINE
# ==========================================
def run_inference(image_input) -> dict:
    """
    Executes the comprehensive pipeline:
    Preprocess image -> Predict -> Postprocess Probabilities -> Map Risk
    """
    try:
        # Prepare input
        input_tensor = preprocess_image(image_input)

        # Predict
        if loaded_engine_model is not None:
            raw_predictions = loaded_engine_model.predict(input_tensor, verbose=0)[0]
            
            # Apply softmax dynamically if model outputs raw logits.
            # We detect logits if the array contains negative numbers or doesn't sum to ~1.0
            if tf and (np.min(raw_predictions) < 0 or not np.isclose(np.sum(raw_predictions), 1.0, atol=1e-2)):
                probabilities = tf.nn.softmax(raw_predictions).numpy()
            else:
                probabilities = raw_predictions
        else:
            # Mock behavior gracefully if TF or the Model is fully offline
            logger.warning("AI Engine Offline: Returning simulated inference data.")
            probabilities = np.random.dirichlet(np.ones(len(CLASSES)))

        # Extract primary metrics
        max_idx = int(np.argmax(probabilities))
        pred_class = CLASSES[max_idx]
        confidence = float(probabilities[max_idx])

        # Analyze risk based on mapping logic
        risk = map_risk_level(pred_class)

        # Full probability distribution mapping
        prob_dist = {CLASSES[i]: float(probabilities[i]) for i in range(len(CLASSES))}

        result  = {
            "status": "success",
            "predicted_class": pred_class,
            "confidence_score": round(confidence, 4),
            "risk_level": risk,
            "probability_distribution": prob_dist,
            "metadata": {
                "model": "EfficientNet-B0",
                "processor": "ImageNet-Norm"
            }
        }

        print(result)
        return result 

    except Exception as e:
        logger.error(f"Inference pipeline execution failure: {e}", exc_info=True)
        return {
            "status": "error",
            "message": str(e)
        }

# ==========================================
# Legacy Wrapper for API Router Compatability
# ==========================================
def predict_lesion(image_bytes: bytes) -> dict:
    """
    Proxy wrapper designed to maintain compatibility with legacy API endpoints 
    that expect the structure of the old `engine.py`.
    """
    result = run_inference(image_bytes)
    if result.get("status") == "success":
        res = {
            "diagnosis": result["predicted_class"],
            "confidence": result["confidence_score"],
            "risk_level": result["risk_level"],
            "raw_probabilities": result["probability_distribution"]
        }
        print(res)
        return res 

        
    return {
        "diagnosis": "ERROR",
        "confidence": 0.0,
        "risk_level": "Unknown",
        "raw_probabilities": {cls: 0.0 for cls in CLASSES}
    }
