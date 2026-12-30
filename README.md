<p align="center">
  <img src="./assets/icons/shriradhakrishna-aarogyam-logo.svg" width="144" height="144" alt="Shriradhakrishna Aarogyam" />
</p>

# Shriradhakrishna Aarogyam | श्रीराधाकृष्ण आरोग्यम्

**100% Offline-First Personal & Family Health Maintenance, Vitals Monitoring, Medication, Diet & Clinical Record Progressive Web App (PWA)**

[![Live Application](https://img.shields.io/badge/Live_App-GitHub_Pages-C2410C?style=for-the-badge)](https://shriradhakrishnasharnam-informatics.github.io/shriradhakrishna-aarogyam/)
[![License: GNU AGPLv3](https://img.shields.io/badge/License-GNU_AGPLv3-1E1B4B?style=for-the-badge)](./LICENSE)
[![Architecture: Offline-First PWA](https://img.shields.io/badge/PWA-100%25_Offline-0F766E?style=for-the-badge)](#privacy-and-local-first-architecture)
[![Localization: Trilingual](https://img.shields.io/badge/UI-Hindi_%7C_English_%7C_Sanskrit-D97706?style=for-the-badge)](#trilingual-localization)

---

## Overview

**Shriradhakrishna Aarogyam (श्रीराधाकृष्ण आरोग्यम्)** is an open-source, ad-free, zero-telemetry Progressive Web App (PWA) built to help individuals, families, and caregivers manage health histories, vitals, symptoms, medications, diet checklists, prescriptions, lab reports, and doctor visits in one private offline workspace. Designed with high-contrast typography, Grayscale legibility, and an Elder / Large-Text Mode, it keeps critical health context immediately accessible during hospital consultations and emergencies without requiring an internet connection or cloud account.

**Live Application:** [https://shriradhakrishnasharnam-informatics.github.io/shriradhakrishna-aarogyam/](https://shriradhakrishnasharnam-informatics.github.io/shriradhakrishna-aarogyam/)

---

## Complete Feature Suite

* **Multi-Member Family Profiles & Local Privacy Vault:** Isolate vitals, medications, symptoms, diet rules, prescriptions, and visits for unlimited local family profiles (Self, Mother, Father, Child, Senior, or custom). Includes an optional local **Passphrase Vault Lock** powered by the Web Crypto API (`AES-256-GCM` + `PBKDF2`).
* **Health Overview Dashboard:** At-a-glance cards displaying latest Blood Pressure & Pulse, Weight & auto-calculated BMI, today's medication adherence progress with 1-tap quick-check buttons, last 7 days symptom summary, upcoming doctor follow-up countdown, low-stock refill alerts, and instant Emergency Card access.
* **Vitals & Biometrics Tracker + Trend Charts:** Log Blood Pressure (Systolic, Diastolic, Pulse, Arm, Posture), Weight & Waist (with auto-BMI from profile height), Blood Sugar (Fasting / PP / Random), SpO2, Body Temperature (°F / °C), and Daily Water Intake. Pure SVG trend charts (7D / 30D / 90D / All) feature distinct line patterns for Grayscale clarity and educational non-diagnostic reference labels.
* **Symptom & Side-Effect Journal:** Rapid 1-tap trilingual symptom logging (Nausea, Vomiting, Acidity/Reflux, Headache, Dizziness, Fever, Fatigue, Pain, Breathlessness, Loss of Appetite, Sleep Disturbance, Bowel Changes, and custom entries) with 1–10 severity scale, onset time, duration, suspected trigger, relief action, and a filterable timeline for clinical review.
* **Medication Schedule, Adherence & Refill Manager:** Structured medicine cards with generic/salt name, dosage, timing slots (Morning / Afternoon / Evening / Night), meal instructions, stock count & low-stock refill alerts, 1-tap `Taken` / `Skipped` / `Delayed` tracking, **Elder-Friendly Voice Read-Aloud** (`speechSynthesis`), and a built-in trilingual **Prescription Shorthand Decoder** (`OD`, `BD/BID`, `TDS/TID`, `QID`, `HS`, `AC`, `PC`, `SOS`, `STAT`).
* **Diet Rules (Pathya / Apathya) & Allergies:** Two-column visual board separating **Allowed / Recommended** and **Not Allowed / Strictly Avoid** foods (plus Moderation/Conditional), editable starter checklists (Low-Sodium/BP-Friendly, Low-Sugar/Balanced, Gentle Nausea-Friendly Soft Diet, Sattvik/Plant-Based), prominent allergy tags, and a food trigger diary.
* **Prescriptions, Lab Reports & Clinical Vault:** Store prescriptions, blood/lab reports, imaging scans, discharge summaries, and vaccination records locally in IndexedDB with client-side `<canvas>` image compression, PDF attachments, searchable tags, and a **Structured Prescription Reader** for transcribing handwritten prescriptions into large-font printable trilingual summaries.
* **Doctor Visits, Follow-Up Radar & Vaccination Log:** Track consultations with live follow-up countdown badges, maintain a **"Questions for Next Doctor Visit"** checklist, and track vaccinations and annual preventive checkups.
* **Offline Emergency Health Card & A4 Doctor Visit Report:** Full-screen zero-latency Emergency Card (blood group, critical allergies, chronic conditions, active medicines, primary doctor, ICE contacts) plus 1-tap **Print / Save A4 Doctor Summary (PDF)** formatted strictly for A4 with zero side clipping.
* **Complete Data Portability:** 1-tap **Export JSON Backup**, **Export Encrypted Backup** (`AES-256-GCM`), **Import JSON / Encrypted Backup**, **Export Vitals CSV**, and a **Load Demo Patient / Clear All Data** control.

---

## Trilingual Localization

Every visible label, heading, tab, vital name, symptom chip, meal timing, shorthand decoder entry, diet template, toast, disclaimer, date, and weekday switches instantaneously via a persistent top-bar selector:

* **Hindi (हिन्दी)**
* **English**
* **Classical Sanskrit (संस्कृतम्)**

---

## Privacy and Local-First Architecture

* **Zero External Telemetry:** No ads, no trackers, no analytics, no cloud uploads, and no sign-in walls on first open.
* **Device-Only Persistence:** Health data remains strictly inside your browser's IndexedDB (`SRK_Aarogyam_DB`) and `localStorage`.
* **Relative Subpath PWA:** Built with relative paths (`./`), a self-contained SVG badge (`favicon.svg`), `manifest.json`, and a versioned offline-caching Service Worker (`sw.js`) for reliable GitHub Pages deployment (`/shriradhakrishna-aarogyam/`).
* **Accessible Design:** `Noto Serif Devanagari` and `Noto Sans Devanagari` fonts, tabular numerals for biometrics and dates, Light/Dark themes, an Elder / Large-Text Mode toggle, and strict high contrast legible in Grayscale mode across Smartphone, Tablet, Chromebook, Googlebook, Laptop, Desktop & Cloud.

---

## Medical Disclaimer

Shriradhakrishna Aarogyam is strictly an organizational, tracking, and record-keeping utility. It does **not** provide medical diagnosis, clinical interpretation, drug-interaction checking, or treatment recommendations. Always consult a licensed physician or qualified healthcare professional regarding prescriptions, dosages, symptoms, diet changes, and medical decisions.

---

## Local Deployment

Zero build step or backend server is required:

```bash
git clone https://github.com/Shriradhakrishnasharnam-Informatics/shriradhakrishna-aarogyam.git
cd shriradhakrishna-aarogyam
python3 -m http.server 8000
```

Open `http://localhost:8000` in any modern web browser.

---

## Legal, Licensing & Contributions

* **Open-Source License:** Distributed under the **GNU Affero General Public License, Version 3.0 (GNU AGPLv3)** or later. See [`LICENSE`](./LICENSE) for the complete verbatim license text.
* **Trademark, Commercial Dual-Licensing & Attribution Notice:** See [`NOTICE.md`](./NOTICE.md) (and [`NOTICE`](./NOTICE)) for details on commercial dual-licensing and AGPLv3 Section 7(e) trademark reservation.
* **Contributor License Agreement (CLA):** External contributions and pull requests are governed by `CLA.md` in [Shriradhakrishnasharnam-Informatics/.github](https://github.com/Shriradhakrishnasharnam-Informatics/.github).

---

**A Shriradhakrishnasharnam Informatics Initiative**  
**श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स का एक उपक्रम**  
**श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स इत्यस्य उपक्रमः**  
[Official Portal](https://shriradhakrishnasharnam-informatics.github.io/) · [Source Code (GNU AGPLv3)](https://github.com/Shriradhakrishnasharnam-Informatics/shriradhakrishna-aarogyam)

---

## Enterprise Adoption, Commercial Licensing & Custom Engineering

Using this project in a commercial product, private enterprise environment, or need custom automation or features built around it?

**Shriradhakrishnasharnam Informatics** provides **Commercial Dual-Licensing (AGPLv3 copyleft waivers)**, white-label deployments, private AI workflow automation, and dedicated engineering support.

- **[Book a 15-Min Discovery Call](https://cal.com/shriradhakrishnasharnam/15min)** — Fastest path to scope licensing, pilots, or custom builds
- **[Commercial License Terms](https://github.com/shriradhakrishnasharnam-informatics/.github/blob/main/COMMERCIAL-LICENSE.md)** — Proprietary, SaaS & OEM dual-licensing details
- **[Custom Engineering & Services](https://shriradhakrishnasharnam-informatics.github.io/#work-with-us)** — 7-day audits, 14-day sprints & enterprise engineering
- **[Direct Commercial Inquiry](mailto:shriradhakrishnasharnamji@gmail.com?subject=Commercial%20Inquiry%20-%20shriradhakrishna-aarogyam)** — `shriradhakrishnasharnamji@gmail.com`

---

<div align="center">
  <picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/shriradhakrishnasharnam-informatics/.github/main/assets/shriradhakrishnasharnam-informatics-logo-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/shriradhakrishnasharnam-informatics/.github/main/assets/shriradhakrishnasharnam-informatics-logo-light.svg" />
  <img alt="Shriradhakrishnasharnam Informatics" src="https://raw.githubusercontent.com/shriradhakrishnasharnam-informatics/.github/main/assets/shriradhakrishnasharnam-informatics-logo-light.svg" width="120" />
</picture>
  <p><strong>An Initiative of Shriradhakrishnasharnam Informatics — Shriradhakrishna Software Ecosystem</strong><br/>
  <span>श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स का एक उपक्रम • श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स इत्यस्य उपक्रमः</span><br/>
  <strong>Jai Shriradhakrishna • जय श्रीराधाकृष्णः</strong></p>
</div>
