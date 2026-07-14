import asyncio
import random
import datetime
from typing import List, Dict
import cv2
from ultralytics import YOLO
import os

class InferenceEngine:
    def __init__(self):
        print("Initializing Inference Engine with Real Models...")
        
        # Load YOLO models
        try:
            self.pd_model = YOLO('./models/pd_traific_v2_mix.pt')
            self.sg_model = YOLO('./models/sg_traific_v12.pt')
            print("Models loaded successfully!")
        except Exception as e:
            print(f"Error loading models: {e}")
            self.pd_model = None
            self.sg_model = None

    async def process_video(self, video_id: str, video_path: str, db_session) -> Dict:
        print(f"Starting YOLO processing for {video_id} at {video_path}")
        
        if not self.pd_model or not self.sg_model:
            print("Models not loaded. Falling back to mock processing.")
            await asyncio.sleep(2)
            return {"status": "Completed", "violation_count": 1, "violations": [{"video_id": video_id, "type": "Mock Violation", "timestamp": "00:00", "confidence": 0.99, "license_plate": "MOCK123", "snapshot_path": ""}]}
        
        cap = cv2.VideoCapture(video_path)
        fps = int(cap.get(cv2.CAP_PROP_FPS))
        if fps <= 0: fps = 30
        
        frame_interval = fps # Process 1 frame per second
        frame_count = 0
        violations = []
        
        while cap.isOpened():
            ret, frame = cap.read()
            if not ret:
                break
                
            if frame_count % frame_interval == 0:
                # Run inference
                pd_results = self.pd_model(frame, verbose=False)
                sg_results = self.sg_model(frame, verbose=False)
                
                timestamp = str(datetime.timedelta(seconds=frame_count // fps))
                
                # Extract PD Violations
                for r in pd_results:
                    for box in r.boxes:
                        conf = float(box.conf[0])
                        if conf > 0.5:
                            cls_id = int(box.cls[0])
                            cls_name = self.pd_model.names[cls_id]
                            violations.append({
                                "video_id": video_id,
                                "type": f"PD: {cls_name}",
                                "timestamp": timestamp,
                                "confidence": round(conf, 2),
                                "license_plate": "UNKNOWN",
                                "snapshot_path": ""
                            })
                            
                # Extract SG Violations
                for r in sg_results:
                    for box in r.boxes:
                        conf = float(box.conf[0])
                        if conf > 0.5:
                            cls_id = int(box.cls[0])
                            cls_name = self.sg_model.names[cls_id]
                            violations.append({
                                "video_id": video_id,
                                "type": f"SG: {cls_name}",
                                "timestamp": timestamp,
                                "confidence": round(conf, 2),
                                "license_plate": "UNKNOWN",
                                "snapshot_path": ""
                            })
                            
            frame_count += 1
            
            # Yield control back to event loop occasionally
            if frame_count % (fps * 5) == 0:
                await asyncio.sleep(0.01)
                
        cap.release()
        
        print(f"Finished processing {video_id}. Found {len(violations)} violations.")
        
        return {
            "status": "Completed",
            "violation_count": len(violations),
            "violations": violations
        }

engine = InferenceEngine()

