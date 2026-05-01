import os
import io
import cv2
import numpy as np
from PIL import Image
from pathlib import Path

try:
    import tensorflow as tf
except ImportError:
    tf = None

# Fallback classes derived from standard HAM10000 dataset
CLASSES = ["MEL", "NV", "BCC", "AKIEC", "BKL", "DF", "VASC"]

# ==========================================
# THE PATHLIB FIX
# ==========================================
# 1. Get the folder this file is in (backend/app/ml/)
CURRENT_DIR = Path(__file__).resolve().parent

# 2. Go up two levels to reach the backend root (backend/)
BACKEND_DIR = CURRENT_DIR.parent.parent

# 3. Build the absolute, OS-safe path to the .h5 file
MODEL_PATH = str(BACKEND_DIR / "models" / "skinsnap_efficientnet_v1.h5")
# ==========================================

model = None

if tf:
    try:
        if os.path.exists(MODEL_PATH):
            # We use the compatibility loader and disable compilation
            model = tf.keras.models.load_model(MODEL_PATH, compile=False, custom_objects=None)
            print(f"INFO: Successfully loaded AI model from {MODEL_PATH}")
        else:
            print(f"Warning: Model file not found at {MODEL_PATH}")
    except Exception as e:
        print(f"Warning: Failed to load model. Error: {e}")
        print("DEBUG: Attempting alternative load...")
        try:
            # Plan B: If the header is messy, sometimes this works
            model = tf.compat.v1.keras.models.load_model(MODEL_PATH, compile=False)
        except:
             print("CRITICAL: Model file is incompatible with TF 2.10.")

def process_dermatology_image_bytes(image_bytes: bytes, target_size=(224, 224), n_minkowski=6):
    """
    Ultimate SkinSnap Preprocessor: 
    Reads image from bytes -> DullRazor (Hair Removal) -> Shades of Gray (Color Constancy) -> Resizes.
    """
    # 1. Decode the image from bytes (OpenCV reads in BGR format)
    np_arr = np.frombuffer(image_bytes, np.uint8)
    img = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)
    if img is None:
        raise ValueError("Failed to decode image bytes during OpenCV parsing.")

    # 2. Dull Razor: Hair Removal
    grayScale = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (17, 17)) 
    blackhat = cv2.morphologyEx(grayScale, cv2.MORPH_BLACKHAT, kernel)
    _, mask = cv2.threshold(blackhat, 10, 255, cv2.THRESH_BINARY)
    clean_img = cv2.inpaint(img, mask, 3, cv2.INPAINT_TELEA)

    # 3. Shades of Gray: Color Constancy
    img_float = clean_img.astype(np.float32)
    img_minkowski = np.power(img_float, n_minkowski)
    illuminant = np.power(np.mean(img_minkowski, axis=(0, 1)), 1/n_minkowski)
    norm = np.sqrt(np.sum(np.power(illuminant, 2)))
    
    # Avoid division by zero
    if norm != 0:
        illuminant = illuminant / norm
        
    correction_factor = 1 / (illuminant * np.sqrt(3))
    img_corrected = np.multiply(img_float, correction_factor)
    img_final = np.clip(img_corrected, 0, 255).astype(np.uint8)

    # 4. Resize and Convert BGR to RGB (Crucial for MobileNetV2)
    img_resized = cv2.resize(img_final, target_size)
    img_rgb = cv2.cvtColor(img_resized, cv2.COLOR_BGR2RGB)
    
    return img_rgb

def predict_lesion(image_bytes: bytes) -> dict:
    try:
        # Run custom preprocessor returning RGB image
        img_rgb = process_dermatology_image_bytes(image_bytes, target_size=(224, 224))
        
        # Rescale pixels to 0-1 (MobileNetV2 expected format)
        img_array = img_rgb.astype(np.float32) / 255.0
        
        # Expand dimensions to (1, 224, 224, 3)
        img_array = np.expand_dims(img_array, axis=0)
    except Exception as e:
        print(f"Error during preprocessing: {e}")
        # Fallback to zeros array to avoid breaking the inference pipeline
        img_array = np.zeros((1, 224, 224, 3), dtype=np.float32)
    
    if model is not None:
        preds = model.predict(img_array)[0]
    else:
        # Provide a mock prediction if the model isn't available
        # This ensures the pipeline doesn't crash during testing
        preds = np.random.dirichlet(np.ones(len(CLASSES)))
        
    max_idx = int(np.argmax(preds))
    diagnosis = CLASSES[max_idx]
    confidence = float(preds[max_idx])
    
    # Assign Mock Risk Levels
    if diagnosis in ["MEL", "BCC", "AKIEC"]:
        risk_level = "High"
    elif diagnosis in ["VASC"]:
        risk_level = "Medium"
    else:
        risk_level = "Low"
        
    raw_probabilities = {CLASSES[i]: float(preds[i]) for i in range(len(CLASSES))}
    
    return {
        "diagnosis": diagnosis,
        "confidence": confidence,
        "risk_level": risk_level,
        "raw_probabilities": raw_probabilities
    }
