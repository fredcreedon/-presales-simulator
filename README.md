# INFO8019 Pre-Sales Discovery Simulator (v2.5)

A 100% static, zero-build pre-sales discovery workbench built for **Year 4 BIS** (**INFO8019: Technology Pre-Sales Practice**). Runs directly on **GitHub Pages** with zero backend servers, zero recurring API costs, built-in dyslexia/voice accessibility, and a clear Canvas submission flow.

## Key v2.5 Updates

1. **Viewport-Locked Discovery Layout (Fixes Large / Extra-Large Text Overflow):** The 3-pane Discovery Workbench locks cleanly to the exact viewport height (`100dvh`) with viewport-relative (`dvh`) question-deck height constraints—so scaling text to **115% (Large)** or **130% (Extra Large)** keeps both the stakeholder conversation AND the **Select Next Question** panel visible on screen at all times without outer page scrolling.
2. **Pre-Start Rules Acknowledgement & Student Check-In Pop-Up:** The Home Screen is now a clean Mode & Scenario selector. Clicking **Continue to Rules & Student Check-In** opens a mandatory modal where students:
   - Review the **Rules of Engagement** (with `🔊 Listen to Rules`).
   - Enter their **Student ID**, **Full Name**, **Timing Allowance (`40 mins` standard / `50 mins` +10m DSS)**, and (for Summative) **Exam Access Code**.
   - Tick the mandatory acknowledgement checkbox before the **Start Clock & Open Client Brief** button unlocks.
3. **Immediate Timer Start (Including Brief Reading):** The **40-minute** (or **50-minute +10m DSS**) countdown timer starts ticking the exact moment the student enters the simulator and opens the first-screen **Pre-Call Client Brief**, continuing smoothly into discovery calls and the 4-Box Write-Up.
4. **4-Mode Progression & Zero-Telegraphing Exam Mode:** Guided Tutorial (*Harbour Bakehouse POS*) → Guided Practice (*MunsterTech Cloud CRM*) → Exam Practice (*Zero-Hint Dress Rehearsal, Lee Valley Cybersecurity / NIS2*) → Summative Exam (`scenarios/week6-exam.enc`, demo code **`INFO8019-ERP26`** for *Blackwater Cloud ERP & Multi-Branch POS*).
5. **3-Step Canvas Submission Checklist & Offline Lecturer Tools:** Locking the 4-Box Dossier shows a clear 3-step Canvas upload checklist with tab-close protection until downloaded. Verify hashes and batch-mark all 30–40 student `.html` files offline using `private-tools/lecturer-tools.html` (excluded from GitHub via `.gitignore`).

## Updating Your Local Clone & Publishing

1. Copy all files into your local repository folder (overwriting v2.4 files).
2. Confirm `git status` keeps `private-tools/` excluded via `.gitignore`.
3. Commit and push to `main`. (`index.html` uses `?v=2.5` cache-busting.)
