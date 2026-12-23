# Shri Aarogyam | श्री आरोग्यम्

**Offline-First Personal and Family Health Record Organizer and Medication Schedule Manager**

[![Live Application](https://img.shields.io/badge/Live_App-GitHub_Pages-B45309?style=for-the-badge)](https://shriradhakrishnasharnam-informatics.github.io/shri-aarogyam/)
[![License: MIT](https://img.shields.io/badge/License-MIT-1E1B4B?style=for-the-badge)](./LICENSE)
[![Architecture: Offline-First PWA](https://img.shields.io/badge/PWA-100%25_Offline-0F766E?style=for-the-badge)](#privacy-and-local-first-architecture)
[![Localization: Trilingual](https://img.shields.io/badge/UI-Hindi_%7C_English_%7C_Sanskrit-D97706?style=for-the-badge)](#trilingual-localization)

---

## Executive Overview

**Shri Aarogyam** is an open-source, ad-free Progressive Web App (PWA) engineered to help individuals, families, and caregivers organize medical histories, prescriptions, diagnostic reports, and daily medication schedules in a single offline workspace. Designed with high-contrast typography and elderly-friendly navigation, it ensures critical health information remains immediately accessible during clinical consultations and emergencies without requiring an internet connection or cloud account.

**Live Application:** [https://shriradhakrishnasharnam-informatics.github.io/shri-aarogyam/](https://shriradhakrishnasharnam-informatics.github.io/shri-aarogyam/)

---

## Core Capabilities

* **Centralized Family Record Vault:** Local organization of prescriptions, laboratory reports, vaccination logs, and clinical consultation notes indexed by family member, date, and category.
* **Structured Medication Schedules:** Clear dosage, timing (morning, afternoon, evening, night; before/after meals), and refill tracking designed for high legibility by senior family members.
* **Readable Prescription Structuring:** Organizes entered prescription details into standardized, patient-readable summaries across Hindi, English, and Classical Sanskrit.
* **Offline Emergency Health Card:** Single-screen, zero-latency summary displaying blood group, known allergies, chronic conditions, active medications, and primary emergency contacts.
* **Accessible Reading Experience:** Built with `Noto Serif Devanagari` and `Noto Sans Devanagari` typography, Light and Dark modes, and strict high-contrast ratios that remain legible in Grayscale display mode across smartphones and tablets.

---

## Trilingual Localization

Every interface label, navigation tab, schedule marker, and system prompt switches instantaneously via a persistent top-bar selector:

* **Hindi (हिन्दी)**
* **English**
* **Classical Sanskrit (संस्कृतम्)**

---

## Privacy and Local-First Architecture

* **Zero External Telemetry:** No third-party analytics, no advertising networks, no cloud synchronization by default, and no mandatory sign-in walls.
* **Device-Only Persistence:** Sensitive health records remain strictly on the user's device inside IndexedDB (`SRK_Aarogyam_DB`) and `localStorage`.
* **Complete Data Portability:** Includes single-action **Export JSON Backup** and **Import JSON Backup** utilities for offline archiving and device migration.
* **Installable PWA:** Supports full offline execution via a versioned Service Worker (`sw.js`) and can be installed directly from Chrome, Edge, or Firefox onto mobile and desktop home screens.

---

## Medical Disclaimer

Shri Aarogyam is strictly an organizational, record-keeping, and scheduling utility. It does **not** provide medical diagnosis, clinical interpretation, drug-interaction verification, or treatment recommendations. Always consult a licensed physician or qualified healthcare professional regarding prescriptions, dosages, and medical decisions.

---

## Local Deployment

No build toolchain or backend server is required to run Shri Aarogyam locally:

```bash
git clone https://github.com/Shriradhakrishnasharnam-Informatics/shri-aarogyam.git
cd shri-aarogyam
python3 -m http.server 8000
```

Open `http://localhost:8000` in any modern web browser.

---

## License

Distributed under the [MIT License](./LICENSE). Free to audit, deploy, and share.

---

**A Shriradhakrishnasharnam Informatics Initiative**  
**श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स का एक उपक्रम**  
**श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स इत्यस्य उपक्रमः**
