# 🎥 AI Video Analytics Dashboard

A real-time AI-powered video analytics platform built using **React**, **FastAPI**, **OpenCV**, **YOLOv8**, **Face Recognition**, and **SQLite**.

The system performs live object detection, face recognition, and emotion analysis while providing a modern dashboard for monitoring analytics and detection history.

---

## 🚀 Features

### Computer Vision Pipeline

* Real-time webcam/video stream analysis
* YOLOv8 object detection
* Known face recognition
* Emotion analysis
* Detection logging
* SQLite data persistence

### Dashboard

* Live analytics dashboard
* Start / Stop analysis controls
* Real-time object statistics
* Detection history table
* Interactive charts using Recharts
* Dark modern UI

### Backend

* FastAPI REST API
* SQLite database
* CORS enabled
* Analytics endpoints
* Detection history endpoints

---

## 🏗️ Architecture

```text
React Dashboard
        │
        ▼
     FastAPI
        │
        ▼
 Video Analysis Engine
        │
 ┌──────┼────────┐
 ▼      ▼        ▼
YOLO   Face   Emotion
v8     Recog. Analysis
        │
        ▼
      SQLite
```

---

## 📂 Project Structure

```text
RealTimeVideoAnalysis/
│
├── api.py
├── app.py
├── config/
│   └── settings.py
│
├── detectors/
│   ├── object_detector.py
│   ├── face_recognizer.py
│   └── emotion_detector.py
│
├── database/
│   └── db_manager.py
│
├── assets/
│   └── known_faces/
│
├── frontend/
│   └── React Dashboard
│
└── requirements.txt
```

---

## 🛠️ Tech Stack

### Frontend

* React
* TypeScript
* Tailwind CSS
* Recharts

### Backend

* FastAPI
* SQLite

### AI / ML

* OpenCV
* YOLOv8
* DeepFace
* face_recognition
* NumPy

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/ai-video-analytics-dashboard.git

cd ai-video-analytics-dashboard
```

---

### Backend Setup

Create virtual environment:

```bash
python -m venv venv
```

Activate environment:

Windows:

```bash
venv\Scripts\activate
```

Linux / Mac:

```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

---

### Start FastAPI

```bash
python -m uvicorn api:app --reload
```

Backend:

```text
http://localhost:8000
```

API Docs:

```text
http://localhost:8000/docs
```

---

### Frontend Setup

```bash
npm install
```

Run:

```bash
npm run dev
```

Frontend:

```text
http://localhost:5173
```

---

## 📡 API Endpoints

### Analytics

```http
GET /analytics
```

Returns object detection statistics.

---

### Detection History

```http
GET /detections
```

Returns recent detections.

---

### Start Analysis

```http
POST /start-camera
```

Starts the AI pipeline.

---

### Stop Analysis

```http
POST /stop-camera
```

Stops the AI pipeline.

---

### Status

```http
GET /status
```

Returns pipeline status.

---

## 📊 Dashboard

The dashboard provides:

* Object analytics chart
* Detection statistics
* Pipeline status
* Recent detections table
* Start / Stop controls

---

## 🧠 Future Improvements

* Live camera feed in dashboard
* WebSocket real-time updates
* User authentication
* Cloud deployment
* Multi-camera support
* Detection screenshots
* PDF report generation
* Docker support

---

## 📸 Screenshots

Add screenshots here after deployment.

Example:

```text
screenshots/
├── dashboard.png
├── analytics.png
└── detections.png
```

---

## 👨‍💻 Author

Dharmendra

IIITDM Kancheepuram

Aspiring Software Engineer

---

## ⭐ Support

If you found this project useful, consider starring the repository.
