# INFO8019 Pre-Sales Discovery Simulator (v2.4 Canvas-Ready Accessible BIS Edition)

A 100% static, zero-build pre-sales discovery workbench built for **Year 4 BIS** (**INFO8019: Technology Pre-Sales Practice**). Runs directly on **GitHub Pages** with zero backend servers, zero recurring API costs, and built-in dyslexia & neurodivergent accessibility controls.

## Key v2.4 Updates

1. **First-Screen Pre-Call Client Brief:** Every Guided Practice, Exam Practice, and Summative Exam session opens straight onto a dedicated, uncluttered **Pre-Call Client Brief** screen (Company Overview, Public Drivers, 3 Buying Committee cards, and `🔊 Listen to Brief`). Your exam clock only starts ticking when you click **Begin Discovery Calls →**.
2. **40-Minute Standard Exam + 10-Minute DSS Accommodation (50 Mins Total):** Fits cleanly inside a single 1-hour lab booking even with +10 minutes extended time. Students select `Standard (40 mins)` or `Extended Time +10 mins (50 mins)` on the Start Screen; the chosen allowance is cryptographically signed into the SHA-256 audit receipt and exported to the CSV in `private-tools/lecturer-tools.html`.
3. **Built-In `Aa Reading & Voice` Accessibility Controls (Always Unlocked, Even in Exams):**
   - **Text Size:** Standard (100%), Large (115%), Extra Large (130%).
   - **Dyslexia-Friendly Typography & Spacing:** Switches to **Atkinson Hyperlegible** (with `Verdana` offline fallback), 1.75 line-height, wider letter/word spacing, no italics, and no all-caps.
   - **Low-Glare Surface Tints:** Warm Paper, Soft Cream, and Muted Sage.
   - **Zero-Cost Text-to-Speech (`🔊`):** Offline browser Web Speech API on the Client Brief, every stakeholder reply, every question card (previews aloud without clicking/submitting), and coaching cards—with `0.85x / 1.0x / 1.15x` speed controls and optional Auto-Read Replies.
   - **Chunked Replies, Reading Focus Mode & Calm Clock:** Client replies break into clean short paragraphs; Calm Clock hides ticking seconds while keeping the write-up nudge; `spellcheck="true"` and OS dictation (`Win + H`) work across the 4-Box Dossier.
4. **4-Mode Progression:** Guided Tutorial (Harbour Bakehouse POS) → Guided Practice (MunsterTech Cloud CRM) → Exam Practice (Zero-Hint Dress Rehearsal, Lee Valley Managed Cybersecurity / NIS2) → Summative Exam (`scenarios/week6-exam.enc`, demo code **`INFO8019-ERP26`** for Blackwater Cloud ERP & POS).

## Publishing to GitHub Pages

1. Copy all files into your local clone (overwriting v2.3 files).
2. Confirm `git status` keeps `private-tools/` excluded via `.gitignore`.
3. Commit and push to `main`. (`index.html` uses `?v=2.4` cache-busting.)

## Exam-Day Submission Flow (Built Into the App)

When students lock their 4-Box Discovery Dossier, an unmistakable **3-Step Canvas Submission Checklist** appears at the top of the screen (with a `🔊 Listen to Instructions` button and accidental tab-close protection until downloaded):
1. **Step 1:** Click **Download Submission File (`.html`)** to save `INFO8019_<StudentID>_DiscoveryDossier.html` to `Downloads`.
2. **Step 2:** Upload that exact `.html` file (unedited) to the **Canvas assignment created by the lecturer** and tick the confirmation box.
3. **Step 3:** Hand the printed A4 Discovery Canvas to the lecturer before leaving the lab and optionally save a PDF copy for Week 9.
