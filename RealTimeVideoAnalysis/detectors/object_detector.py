from ultralytics import YOLO
import numpy as np

class ObjectDetector:
    """Wrapper class for YOLOv8 Object Detection"""
    
    def __init__(self, model_path: str):
        # Initializes model. Downloads weights if missing.
        self.model = YOLO(model_path)
        self.model.to("cuda")
        
    def detect(self, frame: np.ndarray, conf_threshold: float = 0.5) -> list:
        """
        Runs inference on a generic image frame.
        Returns: list of dicts with keys 'class', 'box', 'conf'.
        """
        # verbose=False suppresses frame-by-frame printouts from Ultralytics
        results = self.model.predict(frame, conf=conf_threshold, verbose=False)
        
        detections = []
        for result in results:
            boxes = result.boxes
            for box in boxes:
                x1, y1, x2, y2 = map(int, box.xyxy[0])
                conf = float(box.conf[0])
                cls_id = int(box.cls[0])
                class_name = self.model.names[cls_id]
                
                detections.append({
                    "class": class_name,
                    "box": (x1, y1, x2, y2),
                    "conf": conf
                })
                
        return detections
