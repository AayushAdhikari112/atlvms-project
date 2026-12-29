# ATLVMS: traffic violation detection

A college project that looks for traffic violations in uploaded video. The web app is called TrafficGuard.

## How it works

1. You upload a video in the React dashboard.
2. The FastAPI server saves it and analyses it in the background, so the upload returns straight away.
3. YOLO models check one frame per second. Detections above 50% confidence are stored in MongoDB.
4. The dashboard shows the videos, the detections and reports.

## Folders

| Folder | Contents |
| --- | --- |
| `frontend/` | React and Vite dashboard |
| `backend/` | FastAPI server and video analysis |
| `models/pd-traific/` | Notebooks for number plate detection |
| `models/sg-traific/` | Notebook for character segmentation |
| `models/char-traific/` | CNN that reads Nepali number plate characters, with its training images and trained weights |

## Run it

You need Python, Node.js and MongoDB running locally (or set `MONGO_URI` in `backend/.env`).

Server:

```bash
cd backend
pip install -r requirements.txt
python create_admin.py
uvicorn main:app --reload --port 8000
```

Dashboard, in a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The dashboard opens at http://localhost:5173.

The detection weights (`backend/models/pd_traific_v2_mix.pt` and `sg_traific_v12.pt`) are not in this repository. Without them the server returns a sample result instead of analysing the video.

## Limits

- The same violation is recorded again each second it stays in view, because vehicles are not tracked.
- The character model is not connected to the server yet, so plates show as `UNKNOWN`.
- Login is a placeholder and the server does not protect its routes. Do not put it online as it is.