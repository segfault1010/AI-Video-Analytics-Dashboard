import os
from pathlib import Path

# Project paths
BASE_DIR = Path(__file__).resolve().parent.parent

MODELS_DIR = BASE_DIR / "models"
DATA_DIR = BASE_DIR / "database"
ASSETS_DIR = BASE_DIR / "assets"
KNOWN_FACES_DIR = ASSETS_DIR / "known_faces"

# Database configuration
DB_PATH = DATA_DIR / "video_analysis.sqlite"

# Video Configuration
VIDEO_SOURCE = 0  # 0 for webcam, or use RTSP/HTTP stream URL
TARGET_FPS = 30

# Detection thresholds & model parameters
YOLO_MODEL = "yolov8n.pt"  # Pre-trained YOLOv8 Nano for maximum FPS
OBJECT_CONFIDENCE_THRESHOLD = 0.5

FACE_RECOGNITION_TOLERANCE = 0.6  # Lower is stricter (0.6 is default)
EMOTION_ANALYSIS_FREQ = 5  # Run DeepFace every N frames to maintain FPS

# Ensure necessary directories exist
for directory in [MODELS_DIR, DATA_DIR, ASSETS_DIR, KNOWN_FACES_DIR]:
    directory.mkdir(parents=True, exist_ok=True)
