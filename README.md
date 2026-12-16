# INFO8019 Pre-Sales Discovery Simulator (v2.1 BIS Edition)

A 100% static, zero-build pre-sales workbench tailored for **Year 4 BIS** students (**INFO8019: Technology Pre-Sales Practice**). Built around concrete software domains that mirror real BIS placements and graduate careers—**Cloud POS, B2B Cloud CRM, Cloud ERP & Multi-Branch POS, and Managed Cybersecurity (NIS2)**.

## What's Included

- **Pre-Flight Rules of Engagement + 5-Minute Guided Tutorial (`scenarios/tutorial-pos.json`)**
  - *Harbour Bakehouse (Cloud POS Upgrade)*: Interactive 5-step on-screen walkthrough teaching Problem questioning, verbatim quote pinning, cross-stakeholder Layer 2 unlocks, premature-pitch traps, and a **Weak vs. Strong** 4-Box Dossier comparison.
- **Week 4 Formative Practice (`scenarios/formative-crm.json`)**
  - *MunsterTech Staffing — Cloud CRM & Pipeline Analytics*: 45-staff Cork/Limerick firm outgrowing personal Excel/Outlook trackers, facing GDPR Subject Access risks, WCAG accessibility needs, and Xero integration constraints.
- **Week 5 Dress Rehearsal (`scenarios/formative-cybersecurity.json`)**
  - *Lee Valley Precision Components — Managed Cybersecurity & NIS2 Readiness*: 80-staff Cork med-tech supplier facing enterprise NIS2 supply-chain questionnaires, flat IT/OT networks, phone-free factory MFA, and cyber-insurance renewal deadlines.
- **Week 6 Summative Lab Exam Demo (`scenarios/week6-exam.enc`)**
  - *Blackwater Builders' Merchants — Cloud ERP & Multi-Branch POS*: 65-staff, 3-branch Munster trade & retail supplier outgrowing Sage 50 and disconnected branch tills.
  - **Demo Exam Access Code:** `INFO8019-ERP26`
  - Matching private master key: `private-tools/week6-erp-master-key.json`
- **Printable Double-Sided A4 Discovery Canvas (`printable-canvas.html`)**
  - Fill Side 1 from any built-in scenario or load `private-tools/week6-erp-master-key.json` locally before exam day to print the Week 6 Student Brief + reusable Side 2 Canvas.
- **Offline Lecturer Tools (`private-tools/lecturer-tools.html`, gitignored)**
  - Double-click locally with no server to encrypt any future `.json` exam scenario or batch-verify/grade 30–40 student `.html` submissions into a 60/40 CSV.

## Publishing to GitHub Pages

1. Copy all files into your local clone (replacing any v2.0 files; delete `scenarios/demo-coldchain.json` if still present).
2. Confirm `git status` does **not** include `private-tools/` (protected by `.gitignore`).
3. Commit and push to `main` — GitHub Pages updates automatically.
