# INFO8019 Pre-Sales Discovery Simulator (v2.0 Zero-Build MVP)

A 100% static, zero-build web workbench for **INFO8019: Technology Pre-Sales Practice** (Week 6 Practical Evaluation — 30%, bridging to Week 9 Solution Presentation — 40%). Runs directly on **GitHub Pages** with zero backend servers, zero API runtime costs, and zero local Node/Python build tools required.

## Folder Contents

- `index.html`, `css/styles.css`, `js/app.js` — Student 3-pane Discovery Workbench, 4-Box Discovery Dossier builder, and printable/LMS HTML submission export.
- `js/scoring.js` — Deterministic 60-mark rubric engine (Discovery Depth `/25`, Qualification & Constraints `/20`, Stakeholder Discipline `/15`) with cross-stakeholder Layer 2 unlocks and Situation-question diminishing returns.
- `js/crypto.js` — Native Web Crypto API AES-256-GCM exam decryption and SHA-256 tamper-evident audit receipts.
- `js/storage.js` — Per-click `localStorage` crash recovery and word counters.
- `scenarios/demo-coldchain.json` — Complete Formative practice scenario (*Celtic ColdChain Logistics*, 3 stakeholders, 23 questions, calibrated to 60/60).
- `scenarios/week6-exam.enc` — Sample encrypted Summative exam file (demo Exam Access Code: **`INFO8019-DEMO`**).
- `printable-canvas.html` — Double-sided B&W A4 printable worksheet (Side 1: Pre-Call Brief & Plan; Side 2: Discovery & Synthesis Canvas).
- `private-tools/` *(gitignored — keep locally on your laptop/OneDrive!)*:
  - `lecturer-tools.html` — Self-contained offline browser tool to encrypt new exam `.json` files into `.enc` and batch-verify/grade 30–40 student `.html` submissions into an Excel/LMS CSV.
  - `sample-week6-master-key.json` — Matching private master key for the sample `week6-exam.enc`.

## Quick Start (Copy to Local Clone & Publish to GitHub Pages)

1. Unzip and copy all files into your local repository folder.
2. **Important:** `.gitignore` is pre-configured to exclude `private-tools/` so your master keys and `lecturer-tools.html` stay private on your machine.
3. Commit and push to `main`:
   ```bash
   git add .
   git commit -m "Add INFO8019 Pre-Sales Discovery Simulator v2.0 MVP"
   git push origin main
   ```
4. On GitHub, open **Settings → Pages**, set Source to **Deploy from a branch** (`main` / `/ (root)`), and save. Your live simulator URL will be ready in ~60 seconds.

## Testing Locally Before Pushing

Because modern browsers block `fetch()` and ES modules over `file://`, test locally using either:
- VS Code's **Live Server** extension (`Go Live` on `index.html`), **or**
- `python -m http.server 8000` in your repo folder and open `http://localhost:8000`.

*(Note: `private-tools/lecturer-tools.html` is completely self-contained and can be double-clicked directly from File Explorer/Finder with no server.)*

## Testing Both Modes Right Away

- **Formative Practice Mode:** Enter any Student ID and Name and click **Launch Discovery Workbench** (uses `scenarios/demo-coldchain.json`).
- **Summative Exam Mode:** Switch to **Summative Lab Exam**, enter any Student ID/Name, and use the demo code **`INFO8019-DEMO`** to decrypt `scenarios/week6-exam.enc` in browser memory.
- **Verify Grading Workflow:** After downloading a test `INFO8019_<ID>_DiscoveryDossier.html` file, double-click `private-tools/lecturer-tools.html` → Tab 2 → load `private-tools/sample-week6-master-key.json` → drop in your downloaded `.html` submission → click **Verify All Submissions** and **Mark Dossier**.
