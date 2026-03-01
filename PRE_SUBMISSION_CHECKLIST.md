# Pre-Submission Checklist

Use this before submitting to ensure nothing is missed.

---

## Required submission items

- [ ] **Agent code** – All project files are included (`index.html`, `sketch.js`, `.cursor/rules/` if used). See **SUBMISSION.md** §1.
- [ ] **Performance results** – You have tested the app and can describe how it performs. See **SUBMISSION.md** §2.
- [ ] **Comparison** – You can explain how using Cursor (and project rules) helped vs default Cursor/Claude. See **SUBMISSION.md** §3.
- [ ] **Problem focus** – You can state the problem (browser pose demo for learning/overlays) and why it matters. See **SUBMISSION.md** §4.
- [ ] **Documentation** – **README.md** is complete; setup and usage are clear. See **SUBMISSION.md** §5.

---

## Security (confidential data removed)

- [ ] No API keys in any file
- [ ] No passwords or secrets
- [ ] No personal data (names, emails, etc.) in code or config
- [ ] No `.env` or similar env files with secrets in the submitted folder
- [ ] Search the project for: `api_key`, `password`, `secret`, `token`, `credential` – ensure no hits (or only in docs as examples)

---

## Quick test before submit

1. Run the app via a local server (e.g. Live Server or `npx serve .`).
2. Allow camera access; confirm keypoints and skeleton appear.
3. Confirm **SUBMISSION.md** and **README.md** are in the submitted folder and read correctly.

Once all boxes are checked, the project is ready to submit.
