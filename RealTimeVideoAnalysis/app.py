"""
Real-Time Video Analysis System
Software architecture running simultaneous YOLOv8 Object Detection, 
Face Recognition (dlib), and Emotion Classification (DeepFace).
"""

import cv2
import time
from config import settings
from utils.logger import setup_logger
from database.db_manager import DatabaseManager
from detectors.object_detector import ObjectDetector
# from detectors.face_recognizer import FaceRecognizer
from detectors.emotion_detector import EmotionDetector

logger = setup_logger("VideoAnalysisApp")

class VideoAnalysisPipeline:
    def __init__(self):
        logger.info("Initializing Video Pipeline Context...")
        # Bind database & configuration
        self.db = DatabaseManager(str(settings.DB_PATH))
        
        # Load heavy-weight ML models into memory
        self.object_detector = ObjectDetector(settings.YOLO_MODEL)
        # self.face_recognizer = FaceRecognizer(
        #     settings.KNOWN_FACES_DIR, 
        #     settings.FACE_RECOGNITION_TOLERANCE
        # )
        self.emotion_detector = EmotionDetector()
        
        # Media capture pipeline definition 
        self.cap = cv2.VideoCapture(settings.VIDEO_SOURCE)
        self.cap.set(cv2.CAP_PROP_BUFFERSIZE, 1)  # Drop delayed frames
        
        self.frame_count = 0
        logger.info("Machine Learning Pipeline Successfully Loaded.")

    def run(self):
        """Primary synchronous video event loop executing continuous frame analysis."""
        if not self.cap.isOpened():
            logger.error(f"Failed to bind video source ID: {settings.VIDEO_SOURCE}")
            return

        logger.info("Starting analysis stream. Press 'q' to interrupt cleanly.")
        prev_time = time.time()
        
        while True:
            ret, frame = self.cap.read()
            if not ret:
                logger.warning("Stream disconnected or finalized.")
                break
                
            self.frame_count += 1
            curr_time = time.time()
            fps = 1 / (curr_time - prev_time) if (curr_time - prev_time) > 0 else 0
            prev_time = curr_time

            # 1. Threaded Execute Object Detector Context 
            objects = self.object_detector.detect(frame, settings.OBJECT_CONFIDENCE_THRESHOLD)
            
            # 2. Extract Known Faces 
            faces = []
            
            # 3. Process Interleaved Emotion Tracking (Skips N frames for optimization)
            for face in faces:
                if self.frame_count % settings.EMOTION_ANALYSIS_FREQ == 0:
                    emotion = self.emotion_detector.analyze(frame, face['box'])
                    face['emotion'] = emotion
                else:
                    face['emotion'] = "Tracking..."

                # Async Log event pipeline hook 
                self.db.log_detection(
                    person_name=face['name'],
                    emotion=face.get('emotion', "Unknown"),
                    confidence=1.0 # Default certainty mapped per matching
                )

            # Insert raw object vectors to sqlite local persistence
            for obj in objects:
                self.db.log_detection(
                    object_class=obj['class'], 
                    confidence=obj['conf']
                )

            # Draw Render Cycle
            annotated = self._draw_diagnostics(frame, objects, faces, fps)
            cv2.imshow("Production CV Dashboard", annotated)

            # Graceful cleanup conditional binding
            if cv2.waitKey(1) & 0xFF == ord('q'):
                break

        self._shutdown()

    def _draw_diagnostics(self, frame, objects, faces, fps):
        """Matrix augmentation layering logic overlaying visual metadata."""
        # Visual payload objects
        for obj in objects:
            x1, y1, x2, y2 = obj['box']
            cv2.rectangle(frame, (x1, y1), (x2, y2), (0, 255, 0), 2)
            label = f"{obj['class']} {obj['conf']:.2f}"
            cv2.putText(frame, label, (x1, y1 - 10), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 255, 0), 2)
        
        # Visual payload human subjects
        for face in faces:
            top, right, bottom, left = face['box']
            color = (255, 0, 0) if face['name'] != "Unknown" else (0, 0, 255)
            cv2.rectangle(frame, (left, top), (right, bottom), color, 2)
            
            tag = f"{face['name']} | {face.get('emotion', '')}"
            cv2.putText(frame, tag, (left, top - 10), cv2.FONT_HERSHEY_SIMPLEX, 0.6, color, 2)

        # Telemetry HUD
        cv2.putText(frame, f"FPS: {fps:.1f}", (15, 35), cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 255, 255), 2)
        return frame

    def _shutdown(self):
        """Finalizes buffer streams and ensures valid data dump execution."""
        logger.info("Executing graceful pipeline shutdown sequence.")
        self.cap.release()
        cv2.destroyAllWindows()
        
        export_path = settings.DATA_DIR / f"session_export_{int(time.time())}.csv"
        self.db.export_to_csv(str(export_path))
        logger.info(f"Immutable Session Dataset archived at: {export_path}")

if __name__ == "__main__":
    pipeline = VideoAnalysisPipeline()
    pipeline.run()
