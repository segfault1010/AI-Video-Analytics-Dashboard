import sqlite3
import pandas as pd
import threading
from typing import Optional

class DatabaseManager:
    """Thread-safe SQLite manager for logging detections."""
    
    def __init__(self, db_path: str):
        self.db_path = db_path
        self.lock = threading.Lock()
        self._init_db()

    def _init_db(self):
        """Initializes the database schema."""
        with self.lock:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute('''
                    CREATE TABLE IF NOT EXISTS detections (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
                        object_class TEXT,
                        person_name TEXT,
                        emotion TEXT,
                        confidence REAL
                    )
                ''')
                conn.commit()

    def log_detection(self, 
                      object_class: Optional[str] = None, 
                      person_name: Optional[str] = None, 
                      emotion: Optional[str] = None, 
                      confidence: float = 0.0):
        """Asynchronously insert a detection event into the log."""
        with self.lock:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute('''
                    INSERT INTO detections (object_class, person_name, emotion, confidence)
                    VALUES (?, ?, ?, ?)
                ''', (object_class, person_name, emotion, float(confidence)))
                conn.commit()

    def export_to_csv(self, output_path: str):
        """Dumps the current SQLite tables sequence to CSV for Pandas analysis."""
        with self.lock:
            with sqlite3.connect(self.db_path) as conn:
                df = pd.read_sql_query("SELECT * FROM detections", conn)
                df.to_csv(output_path, index=False)
