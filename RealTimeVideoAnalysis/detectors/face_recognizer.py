from insightface.app import FaceAnalysis
import numpy as np
from pathlib import Path
import cv2

class FaceRecognizer:
    def __init__(self):
        self.app = FaceAnalysis(
            providers=['CUDAExecutionProvider', 'CPUExecutionProvider']
        )
        self.app.prepare(ctx_id=0)

    def recognize(self, frame):
        faces = self.app.get(frame)

        results = []

        for face in faces:
            x1, y1, x2, y2 = face.bbox.astype(int)

            results.append({
                "name": "Detected",
                "box": (y1, x2, y2, x1)
            })

        return results