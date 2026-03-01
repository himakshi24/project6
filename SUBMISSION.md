# Project Submission: PoseNet Demo (AI-Assisted with Cursor)

This document covers all required submission criteria for the project built and configured using Cursor.

---

## 1. Agent Code

**What is included:** The project is a **real-time pose estimation demo** built with Cursor’s AI assistance. The “agent” is the combination of:

- **Project code:** `index.html`, `sketch.js` (PoseNet + p5.js + ml5.js)
- **Cursor usage:** Rules, prompts, and AI-assisted edits used while building the app

**Main components:**

| File        | Purpose                                                                 |
|------------|-------------------------------------------------------------------------|
| `index.html` | Page that loads ml5.js, p5.js, and the sketch; hosts the PoseNet demo. |
| `sketch.js`  | p5.js sketch: webcam capture, PoseNet model, keypoints/skeleton draw, crown overlay. |

**Agent configuration (Cursor):**

- Development was done in Cursor with AI assistance for structure, ml5/p5 APIs, and debugging.
- Project-specific guidance is in `.cursor/rules/posenet-project.mdc` (conventions, libraries, and patterns for this repo).

The full codebase is in the repository; no external “agent binary” is submitted—only the app code and the Cursor setup used to build it.

---

## 2. Performance Results

**What was measured:**

- **Functionality:** Pose detection runs in the browser; keypoints and skeleton are drawn in real time; crown overlay appears on the detected right eye.
- **Responsiveness:** Smooth enough for demo use (depends on device and browser; typically ~15–30 FPS with PoseNet on CPU).
- **Accuracy:** Keypoints (nose, eyes, shoulders, etc.) align visibly with the person in the webcam under normal lighting and framing.

**How it was measured:**

1. **Manual testing:** Run the app, stand in frame, and check that:
   - Keypoints (red dots) follow body joints.
   - Skeleton lines connect the correct joints.
   - Crown stays near the right eye.
2. **Browser console:** No errors when loading the model and receiving poses (`modelLoaded`, `receivedPoses` logs).
3. **Conditions:** Tested in a standard room with webcam; performance may drop in low light or with heavy background motion.

**Summary:** The agent (Cursor-assisted workflow) produced a working PoseNet demo that meets the goal of real-time pose visualization and a simple overlay (crown on right eye).

---

## 3. Comparison with Default Cursor / Claude

**Comparison focus:** Development experience and output quality when using this project’s setup vs. using default Cursor/Claude without project-specific context.

| Aspect              | Default Cursor/Claude              | With this project (rules + context)     |
|---------------------|------------------------------------|-----------------------------------------|
| **Library choice**  | May suggest generic or wrong libs  | Consistently uses ml5.js + p5.js        |
| **API usage**       | Generic snippets                   | PoseNet `poseNet()`, `on('pose')`, keypoints/skeleton |
| **Structure**       | Ad-hoc file layout                 | Clear separation: HTML shell + p5 sketch |
| **Debugging**       | Generic “add console.log”          | Targeted logs (e.g. `modelLoaded`, poses) |
| **Consistency**     | Style may vary by session          | Same patterns (setup/draw, event flow)  |

**Improvements:**

- **Faster iteration:** Project rules and existing code give the AI clear context, so suggestions match this stack (p5 + ml5 + PoseNet).
- **Fewer mistakes:** Less chance of suggesting TensorFlow.js or other backends; the agent stays within the chosen stack.
- **Easier extension:** New features (e.g. more overlays, different keypoints) are suggested in line with current `sketch.js` structure.

So compared to default Cursor/Claude, this agent setup improves relevance, consistency, and speed when working on this PoseNet demo.

---

## 4. Problem Focus

**Problem:** Build a **simple, browser-based pose estimation demo** that:

- Uses the camera to detect a person’s pose in real time.
- Shows keypoints and skeleton so users can see “what the model sees.”
- Adds a fun visual (crown) anchored to a keypoint (right eye) to demonstrate overlay use cases.

**Why it matters:**

- **Learning:** Easy way to understand how pose estimation works (keypoints, skeleton) without backend or complex setup.
- **Prototype base:** Same pattern can extend to fitness form check, sign language, AR filters, or accessibility tools.
- **Accessibility:** Runs in the browser; no install; works on devices with a webcam and modern browser.

**Why this approach:** ml5.js + p5.js + PoseNet (TensorFlow.js) are well-documented, run entirely in the browser, and are suitable for demos and prototypes. Cursor was used to generate and refine the code quickly while keeping the stack consistent.

---

## 5. Documentation

**Setup, workflow, and usage** are documented in **README.md**. Summary:

- **Setup:** Open the project in Cursor (or any editor). Use a local server (e.g. Live Server) to run `index.html` (required for camera and some browsers).
- **Dependencies:** None to install; ml5 and p5 are loaded from CDN in `index.html`.
- **Run:** Open `index.html` via the local server, allow camera access, and ensure `images/crown.png` exists if you use the crown overlay.
- **Usage:** Face the camera; the app will draw keypoints, skeleton, and crown on the right eye.

For full steps, troubleshooting, and structure, see **README.md**.

---

## 6. Security Check

**Confidential data:** Removed or never present.

| Check              | Status |
|--------------------|--------|
| API keys           | None in code; no external APIs used. |
| Passwords          | None. |
| Tokens / secrets   | None. |
| Personal data      | None; only local webcam video, not stored. |
| Environment files  | No `.env` or similar in the repo. |
| Hardcoded URLs     | Only public CDNs (unpkg, jsDelivr) for ml5 and p5. |

**Recommendation:** Before sharing or submitting, run a quick search for `api_key`, `password`, `secret`, `token`, and `.env`; this project has been checked and contains no sensitive data.

---

## Summary

- **Agent:** PoseNet demo code + Cursor project and rules used to build it.  
- **Performance:** Real-time pose detection and overlay working as intended; verified by manual testing and console.  
- **Comparison:** Project-specific Cursor setup improves relevance and consistency over default Cursor/Claude.  
- **Problem:** Browser-based pose demo for learning and prototyping overlay/keypoint applications.  
- **Documentation:** README.md describes setup, run, and usage.  
- **Security:** No API keys, passwords, or personal data; safe to submit.
