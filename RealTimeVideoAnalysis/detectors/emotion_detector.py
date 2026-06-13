from deepface import DeepFace
import numpy as np

class EmotionDetector:
    """Uses DeepFace integration for real-time facial emotion categorization."""
    
    def analyze(self, frame: np.ndarray, face_box: tuple) -> str:
        """
        Extracts facial crop from current frame matrix and delegates DeepFace parsing.
        """
        top, right, bottom, left = face_box
        
        # Slices frame ndarray to retrieve exclusively the face boundaries
        face_crop = frame[top:bottom, left:right]
        
        if face_crop.size == 0:
            return "Neutral"
            
        try:
            # We enforce detection as False since our FaceRecognizer already confirmed crop contains face
            result = DeepFace.analyze(
                img_path=face_crop,
                actions=['emotion'],
                enforce_detection=False,
                silent=True 
            )
            
            # Handle DeepFace library single / multi face payload structures gracefully
            if isinstance(result, list):
                return result[0]['dominant_emotion'].title()
            return result['dominant_emotion'].title()
            
        except Exception:
            return "Neutral"
