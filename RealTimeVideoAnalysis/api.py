from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database.db_manager import DatabaseManager
from config import settings

import sqlite3
import subprocess
import sys
from pathlib import Path

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

db = DatabaseManager(str(settings.DB_PATH))

pipeline_process = None


@app.get("/")
def root():
    return {"message": "API running"}


@app.get("/stats")
def get_stats():
    return {"message": "Backend running"}


@app.get("/analytics")
def analytics():
    conn = sqlite3.connect(settings.DB_PATH)
    cursor = conn.cursor()

    cursor.execute("""
        SELECT object_class, COUNT(*)
        FROM detections
        WHERE object_class IS NOT NULL
        GROUP BY object_class
    """)

    objects = {
        row[0]: row[1]
        for row in cursor.fetchall()
    }

    cursor.execute("""
        SELECT emotion, COUNT(*)
        FROM detections
        WHERE emotion IS NOT NULL
        GROUP BY emotion
    """)

    emotions = {
        row[0]: row[1]
        for row in cursor.fetchall()
    }

    conn.close()

    return {
        "objects": objects,
        "emotions": emotions
    }


@app.post("/start-camera")
def start_camera():
    global pipeline_process

    if pipeline_process is None:
        app_path = Path(__file__).parent / "app.py"

        pipeline_process = subprocess.Popen(
            [sys.executable, str(app_path)]
        )

        return {
            "status": "started"
        }

    return {
        "status": "already_running"
    }


@app.post("/stop-camera")
def stop_camera():
    global pipeline_process

    if pipeline_process:
        pipeline_process.terminate()
        pipeline_process = None

        return {
            "status": "stopped"
        }

    return {
        "status": "not_running"
    }


@app.get("/status")
def status():
    global pipeline_process

    running = (
        pipeline_process is not None
        and pipeline_process.poll() is None
    )

    return {
        "running": running
    }

@app.get("/detections")
def detections():

    conn = sqlite3.connect(settings.DB_PATH)
    cursor = conn.cursor()

    cursor.execute("""
        SELECT timestamp,
               object_class,
               person_name,
               emotion,
               confidence
        FROM detections
        ORDER BY id DESC
        LIMIT 20
    """)

    rows = cursor.fetchall()

    conn.close()

    return [
        {
            "timestamp": row[0],
            "object": row[1],
            "person": row[2],
            "emotion": row[3],
            "confidence": row[4]
        }
        for row in rows
    ]