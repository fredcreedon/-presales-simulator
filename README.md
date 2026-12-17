# INFO8019 Pre-Sales Discovery Simulator (v2.2 BIS Edition)

A 100% static, zero-build pre-sales discovery workbench built for **Year 4 BIS** (**INFO8019: Technology Pre-Sales Practice**). Runs directly on **GitHub Pages** with zero backend servers, zero recurring API costs, and zero local installs required.

## 4-Stage Learning Progression Built Into the App

1. **Guided Tutorial (5 mins)** — *Harbour Bakehouse (Cloud POS)*: 5-step interactive walkthrough teaching Problem questioning, verbatim quote pinning, cross-stakeholder Layer 2 unlocks, premature-pitch traps, and Weak vs. Strong 4-Box Dossier examples.
2. **Guided Practice (Week 4 Formative)** — Full live post-turn coaching, rapport meters, SPIN/BANT coverage tracker, pulsing Layer 2 follow-up badges, auto-routed pins, and end-of-run Debrief. Default: *MunsterTech Staffing (Cloud CRM)*.
3. **Exam Practice (Week 5 Zero-Hint Dress Rehearsal)** — Replicates exact Week 6 exam conditions: **no** live coaching, **no** rapport bars, **no** pulsing Layer 2 badges/highlights (newly unlocked follow-ups blend silently into the list), universal quote pinning with manual box assignment, and a 50-minute timer—while still unlocking the full **Automated Score & Layer 2 Audit Debrief** after submission so students learn what they missed. Default: *Lee Valley Precision (Managed Cybersecurity & NIS2)*.
4. **Summative Lab Exam (Week 6 Assessment)** — Decrypts `scenarios/week6-exam.enc` in browser memory via Exam Code (demo code: **`INFO8019-ERP26`** for *Blackwater Builders' Merchants — Cloud ERP & Multi-Branch POS*), runs with zero telegraphing, and hides automated scores upon submission.

## Key v2.2 Upgrades

- **Auto-Opening Pre-Call Client Brief:** Presents the Company Snapshot, Public Drivers, and 3-Stakeholder Buying Committee automatically at Turn 0 before calls begin.
- **Fixed Modal Close Controls:** `✕`, Close buttons, backdrop click, and `Esc` key all close modals cleanly.
- **Upgraded Printable Double-Sided A4 Canvas (`printable-canvas.html` & `INFO8019-Discovery-Canvas-Blank.pdf`):**
  - **Side 1:** Pre-Call Brief, Buying Committee hypotheses, and a **5-row Question Plan & Rationale table** where students note *why* they are choosing each opening question before clicking.
  - **Side 2:** 3 Stakeholder columns explicitly split into **Questions Chosen & Why** vs. **Clues & € Numbers Uncovered**, plus BANT (`U/P/C`), Hidden Constraints, and Verdict scratchpads.

## Updating Your Local Clone & Publishing

1. Copy all files into your local repository folder (overwriting v2.1 files).
2. Confirm `git status` keeps `private-tools/` excluded (via `.gitignore`).
3. Commit and push to `main`. Cache-busting (`?v=2.2`) is already added to `index.html`.
