import os
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers # type: ignore

# This script generates a dummy model with the expected input/output shapes 
# for testing the pipeline if the real model is missing.

MODEL_DIR = os.path.join(os.path.dirname(__file__), "../models")
MODEL_PATH = os.path.join(MODEL_DIR, "skinsnap_pilot_model.keras")

def create_dummy_model():
    if not os.path.exists(MODEL_DIR):
        os.makedirs(MODEL_DIR)
        
    print(f"Generating dummy MobileNetV2-like model at {MODEL_PATH}...")
    
    # Input matching MobileNetV2 preprocessed images: (224, 224, 3)
    inputs = keras.Input(shape=(224, 224, 3))
    
    # Dummy processing layer
    x = layers.GlobalAveragePooling2D()(inputs)
    x = layers.Dense(128, activation='relu')(x)
    
    # Output matching the 7 classes: ["MEL", "NV", "BCC", "AKIEC", "BKL", "DF", "VASC"]
    outputs = layers.Dense(7, activation='softmax')(x)
    
    model = keras.Model(inputs, outputs)
    
    model.compile(
        optimizer='adam',
        loss='categorical_crossentropy',
        metrics=['accuracy']
    )
    
    model.save(MODEL_PATH)
    print("Dummy model generated successfully.")

if __name__ == "__main__":
    create_dummy_model()
