# Real-Time Video Analysis System

An enterprise-grade, real-time Computer Vision system deployed in Python. It seamlessly orchestrates YOLOv8, Face Recognition (`dlib`), and DeepFace to provide instantaneous multi-vector visual telemetry logic.

## 🌟 Core Features
- **Object Detection (YOLOv8)**: Lightning-fast classification of standard datasets securely overlaying bounded telemetry.
- **Biometric Identity Mapping**: Uses stored encoded arrays to instantly cross-reference tracked identities and unknown agents matching in real-time.
- **Emotion Distillation**: Extracts facial bounding blocks routing array subsets safely to `DeepFace` classification models.
- **Asymmetric SQLite Pipelines**: Non-blocking local database tracking session chronologies for offline Pandas manipulation.

## 🚀 Installation & Setup

1. **Verify Dependencies**
   Please ensure you have CMake and Python 3.11+ operating on your host machine.

2. **Clone & Virtual Environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install Requirements**
   ```bash
   pip install -r requirements.txt
   ```

4. **Register Known Faces**
   Drop `.jpg` files representing known individuals directly into `RealTimeVideoAnalysis/assets/known_faces/`. The image filename (e.g., `Sarah.jpg`) becomes their registered identity string mapped against the database logic.

5. **Execute Stream**
   ```bash
   python app.py
   ```

## 🛠️ Architecture Pattern
The project implements strict standard Python clean code rules.
* **Separation of Concerns**: Machine learning models isolate directly underneath `detectors/` strictly defining boundaries.
* **Database Concurrency**: SQL mutations execute shielded synchronously underneath multi-threading locking algorithms `db_manager.py`.

## 📈 Optimization Roadmap (Future Scale)
1. ThreadPoolExecutor scaling for OpenCV capture loops.
2. TensorRT integration leveraging Nvidia proprietary accelerators.
3. Redis Pub/Sub deployment offloading tracking pipelines explicitly decoupled from visualization rendering.
