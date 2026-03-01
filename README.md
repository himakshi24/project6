# PoseNet Demo

A browser-based real-time pose estimation demo using **ml5.js**, **p5.js**, and **PoseNet**. The app uses your webcam to detect body keypoints, draws a skeleton, and overlays a crown on your right eye.

---

## What It Does

- Captures video from your webcam
- Runs PoseNet (TensorFlow.js) to detect body keypoints (nose, eyes, shoulders, elbows, etc.)
- Draws red dots on each keypoint and white lines for the skeleton
- Overlays a crown image on the detected right eye

---

## Setup

### 1. Get the project

Clone or download this repository and open the folder in your editor (e.g. Cursor).

### 2. No install required

Dependencies (ml5.js, p5.js) are loaded from CDN in `index.html`. You don’t need npm or Node.

### 3. Run with a local server

Browsers often block camera and some APIs when opening the file directly (`file://`). Use a local server:

**Option A – VS Code / Cursor:** Install the “Live Server” extension, right‑click `index.html` → **Open with Live Server**.

**Option B – Command line (Node):**

```bash
npx serve .
```

Then open the URL shown (e.g. `http://localhost:3000`) in your browser.

**Option C – Python:**

```bash
# Python 3
python -m http.server 8000
```

Open `http://localhost:8000` in your browser.

### 4. Crown image (optional)

The sketch expects `images/crown.png`. If you want the crown overlay:

- Create an `images` folder in the project root
- Add an image named `crown.png` (e.g. a small crown graphic)

If the file is missing, the app still runs; only the crown overlay is skipped.

---

## Usage

1. Open the app via the local server (see above).
2. When the browser asks for camera access, click **Allow**.
3. Wait for “Model Loaded!” in the browser console (F12 → Console).
4. Stand in front of the camera; you should see:
   - Red dots on your joints (keypoints)
   - White lines connecting them (skeleton)
   - A crown near your right eye (if `images/crown.png` exists)

---

## Project Structure

```
POSENET/
├── index.html    # Page that loads ml5, p5, and sketch
├── sketch.js     # p5 sketch: capture, PoseNet, drawing, crown
├── images/       # Optional: put crown.png here
├── README.md     # This file
└── SUBMISSION.md # Submission summary (agent, performance, comparison, etc.)
```

---

## How It Works (Brief)

- **setup():** Creates canvas, video capture, and PoseNet model; loads crown image.
- **receivedPoses():** Called when PoseNet outputs poses; stores the first pose and its skeleton.
- **draw():** Each frame it draws the video, then keypoints (ellipses), skeleton (lines), and the crown on the right eye.

---

## Troubleshooting

| Issue | What to try |
|-------|-------------|
| Black or frozen video | Allow camera permission; check if another app is using the webcam. |
| “Model Loaded!” never appears | Check console for errors; ensure you’re using **https** or **localhost** (not `file://`). |
| No crown | Add `images/crown.png`; if missing, the rest of the demo still runs. |
| Slow or laggy | PoseNet is CPU-heavy; close other tabs or try a lighter background. |

---

## Tech Stack

- [p5.js](https://p5js.org/) – Graphics and capture
- [ml5.js](https://ml5js.org/) – PoseNet wrapper
- PoseNet (TensorFlow.js) – Pose estimation in the browser

---

## Submission

For submission details (agent code, performance, comparison, problem focus, documentation, security), see **SUBMISSION.md**.
