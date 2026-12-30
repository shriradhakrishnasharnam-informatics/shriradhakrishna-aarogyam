/*
 * Shriradhakrishnasharnam Informatics — Shriradhakrishna Software Ecosystem
 * Copyright (C) 2026 Shriradhakrishnasharnam Informatics
 *
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

window.SA = window.SA || {};

SA.I18N = (() => {
  const STRINGS = {
    en: {
      appName: 'Shriradhakrishna Aarogyam',
      appSub: 'Offline Personal & Family Health Record',
      footerOrg: 'A Shriradhakrishnasharnam Informatics Initiative',
      connectHeading: 'Connect',
      officialChannel: 'Official YouTube Channel',
      officialLinkedIn: 'Official LinkedIn',
      officialX: 'Official X',
      footerSource: 'Source Code (GNU AGPLv3)',
      footerLicense: 'License',
      footerNotice: 'Notice & Trademarks',
      footerAbout: 'About & Disclaimer',
      disclaimerShort: 'Medical Disclaimer: Shriradhakrishna Aarogyam is strictly an organizational, tracking, and record-keeping utility—not a diagnostic tool, clinical advisor, or substitute for a licensed physician.',
      disclaimerTitle: 'Medical Disclaimer & Privacy Guarantee',
      disclaimerBody: 'Shriradhakrishna Aarogyam is designed solely to help individuals and families record personal vitals, symptoms, diet checklists, medications, and medical documents locally on their own device. It does NOT provide medical diagnosis, clinical interpretation, drug-interaction verification, emergency triage, or treatment advice. Always consult a licensed physician or qualified healthcare professional before starting, stopping, or changing any medication or diet.',
      privacyGuarantee: '100% Offline & Private: Zero ads, zero trackers, zero cloud uploads, and zero login walls. All data stays strictly inside IndexedDB (SRK_Aarogyam_DB) on this device.',

      // Header controls
      elderMode: 'A+ Large',
      themeLight: 'Light',
      themeDark: 'Dark',
      lockBtn: 'Lock',
      vaultBtn: 'Vault',
      emergencyBtn: 'Emergency Card',
      memberLabel: 'Profile:',
      addMember: '+ Family Member',
      manageMembers: 'Edit Profile',
      noMemberYet: 'No Profile',

      // Tabs
      tabs: {
        overview: 'Overview',
        vitals: 'Vitals',
        symptoms: 'Symptoms',
        meds: 'Medications',
        diet: 'Diet (Pathya)',
        records: 'Records & Rx',
        visits: 'Visits & Vaccines',
        tools: 'Card, PDF & Data'
      },

      // Common actions
      save: 'Save',
      cancel: 'Cancel',
      close: 'Close',
      edit: 'Edit',
      delete: 'Delete',
      add: 'Add',
      filter: 'Filter',
      search: 'Search...',
      all: 'All',
      clear: 'Clear',
      printA4: 'Print / Save A4 Report',
      loadDemo: 'Load Demo Patient',
      createFirstProfile: 'Create First Family Profile',
      exportJson: 'Export JSON Backup',
      exportEnc: 'Export Encrypted Backup',
      importBackup: 'Import Backup (JSON / Encrypted)',
      exportCsv: 'Export Vitals CSV',
      clearAllData: 'Clear All Data',
      confirmDelete: 'Are you sure you want to delete this item?',
      confirmClearAll: 'This will permanently erase all local profiles and health records from this device. Export a backup first! Continue?',
      savedToast: 'Saved locally on device.',
      deletedToast: 'Item removed.',
      errorToast: 'Please check required fields.',
      today: 'Today',
      noDataYet: 'No entries logged yet.',
      welcomeTitle: 'Welcome to Shriradhakrishna Aarogyam',
      welcomeDesc: 'No personal data is pre-filled. Create a local family profile to begin tracking vitals, symptoms, medicines, diet, and reports privately—or load a clearly labeled synthetic demo patient to explore every chart and view.',
      demoLoadedToast: 'Synthetic demo patient loaded.',
      allClearedToast: 'All local data cleared.',
      valueCol: 'Value',
      statusCol: 'Status',
      symptomCol: 'Symptom',
      severityCol: 'Severity',
      readingsWord: 'readings',
      glassesWord: 'glasses',
      downloadLabel: 'Download',
      downloadPdfLabel: 'Download PDF',
      pdfLargeWarn: 'PDF > 5 MB may slow offline storage.',
      cryptoUnavailable: 'Web Crypto API is unavailable in this browser.',

      // Profile fields
      profile: {
        modalTitleAdd: 'Add Family Member Profile',
        modalTitleEdit: 'Edit Family Member Profile',
        name: 'Full Name',
        relation: 'Relationship',
        dob: 'Date of Birth',
        age: 'Age',
        years: 'yrs',
        gender: 'Gender',
        bloodGroup: 'Blood Group',
        heightCm: 'Height (cm, for BMI)',
        allergies: 'Critical Allergies (Food / Drugs)',
        conditions: 'Chronic Conditions',
        primaryDoctor: 'Primary Doctor',
        primaryDoctorPhone: 'Doctor Phone',
        iceName: 'Emergency Contact (ICE) Name',
        iceRelation: 'Contact Relationship',
        icePhone: 'Emergency Phone',
        deleteProfile: 'Delete This Profile',
        confirmDeleteProfile: 'Delete this family member and all their records permanently?',
        relations: {
          self: 'Self',
          mother: 'Mother',
          father: 'Father',
          spouse: 'Spouse',
          child: 'Child',
          senior: 'Senior / Grandparent',
          other: 'Other'
        },
        genders: {
          unspecified: 'Prefer not to say',
          female: 'Female',
          male: 'Male',
          other: 'Other'
        }
      },

      // Overview
      overview: {
        title: 'Health Overview',
        sub: 'At-a-glance snapshot for',
        latestBp: 'Latest Blood Pressure',
        latestWeight: 'Latest Weight & BMI',
        todayMeds: "Today's Medications",
        recentSymptoms: 'Recent Symptoms (7 Days)',
        alertsTitle: 'Follow-ups & Refill Alerts',
        quickLogTitle: 'Quick Actions',
        noFollowUps: 'No upcoming follow-ups or low-stock refills right now.',
        addHeightHint: 'Add height in profile to compute BMI',
        takenOf: 'taken',
        allDoneToday: 'All scheduled doses marked!',
        refillAlert: 'Low stock — refill soon',
        followUpIn: 'Follow-up in',
        days: 'days',
        overdue: 'Overdue by',
        dueToday: 'Follow-up is Today',
        bmiLabel: 'BMI',
        openCard: 'Open Emergency Health Card',
        openReport: 'Prepare A4 Doctor Summary'
      },

      // Vitals
      vitals: {
        title: 'Vitals & Biometrics Tracker',
        sub: 'Log BP, weight, blood sugar, SpO2, temperature, and water intake with trend charts.',
        logTitle: 'Log New Reading',
        type: 'Vital Type',
        types: {
          bp: 'Blood Pressure (BP)',
          weight: 'Weight & Waist',
          sugar: 'Blood Sugar',
          spo2: 'SpO2 (Oxygen)',
          temp: 'Body Temperature',
          water: 'Water Intake'
        },
        date: 'Date',
        time: 'Time',
        context: 'Reading Context',
        contexts: {
          morning: 'Morning',
          evening: 'Evening',
          resting: 'Resting',
          after_med: 'After Medicine',
          fasting: 'Fasting',
          post_meal: 'Post-Meal (PP)',
          random: 'Random'
        },
        systolic: 'Systolic',
        diastolic: 'Diastolic',
        pulse: 'Pulse (bpm)',
        arm: 'Arm',
        arms: { left: 'Left', right: 'Right' },
        posture: 'Posture',
        postures: { seated: 'Seated', lying: 'Lying' },
        weightKg: 'Weight (kg)',
        waistCm: 'Waist (cm, optional)',
        sugarVal: 'Blood Sugar (mg/dL)',
        sugarType: 'Test Type',
        sugarTypes: { fasting: 'Fasting', pp: 'Post-Meal (PP)', random: 'Random' },
        spo2Val: 'SpO2 (%)',
        tempVal: 'Temperature',
        tempUnit: 'Unit',
        waterVal: 'Glasses (approx 250 ml each)',
        notes: 'Notes',
        historyTitle: 'Vitals History',
        refEducational: 'Educational Note: Reference lines (e.g., 120/80 mmHg) are general informational markers only—not a medical diagnosis. Your physician sets your personal target range.',
        bmiCats: {
          under: 'Below 18.5 (Low)',
          typical: '18.5–24.9 (General range)',
          over: '25.0–29.9 (Above range)',
          high: '30+ (Consult physician)'
        }
      },

      // Charts
      charts: {
        bpTitle: 'Blood Pressure Trend',
        weightTitle: 'Weight Trend',
        sugarTitle: 'Blood Sugar Trend',
        noBpData: 'Log at least one BP reading to see the chart.',
        noWtData: 'Log at least one weight reading to see the chart.',
        noSugarData: 'Log at least one blood sugar reading to see the chart.',
        refNoteShort: 'general reference',
        range7: '7D',
        range30: '30D',
        range90: '90D',
        rangeAll: 'All'
      },

      // Symptoms
      symptoms: {
        title: 'Symptom & Side-Effect Journal',
        sub: 'Track nausea, pain, acidity, dizziness, and triggers to share an accurate timeline with your doctor.',
        logTitle: 'Record Symptom',
        quickChips: 'Quick-Select Symptom',
        customLabel: 'Custom Symptom Name',
        severity: 'Severity (1 = Mild, 10 = Severe)',
        duration: 'Duration (e.g. 30 min, 2 hr)',
        trigger: 'Suspected Trigger',
        triggers: {
          food: 'Food / Meal',
          medicine: 'Medicine',
          stress: 'Stress / Anxiety',
          weather: 'Weather / Heat',
          activity: 'Physical Activity',
          unknown: 'Unknown / Other'
        },
        relief: 'Relief Action Taken',
        summaryTitle: 'Symptom Frequency (Selected View)',
        timelineTitle: 'Symptom Timeline',
        filterTrigger: 'Trigger',
        chips: {
          nausea: 'Nausea',
          vomiting: 'Vomiting',
          acidity: 'Acidity / Reflux',
          headache: 'Headache',
          dizziness: 'Dizziness / Vertigo',
          fever: 'Fever / Chills',
          fatigue: 'Fatigue / Weakness',
          pain: 'Chest / Body Pain',
          breathlessness: 'Breathlessness',
          appetite: 'Loss of Appetite',
          sleep: 'Sleep Disturbance',
          bowel: 'Bowel Changes'
        },
        sevMild: 'Mild',
        sevModerate: 'Moderate',
        sevSevere: 'Severe'
      },

      // Medications
      meds: {
        title: 'Medication Schedule & Refills',
        sub: 'Manage medicines, daily adherence, refill alerts, voice read-aloud, and prescription shorthand decoding.',
        addTitle: 'Add / Edit Medication',
        name: 'Medicine Brand / Name',
        generic: 'Generic / Salt Name',
        strength: 'Strength & Dosage (e.g. 5 mg, 1 tab)',
        code: 'Prescription Shorthand Code',
        slots: 'Timing Slots',
        slotNames: {
          morning: 'Morning',
          afternoon: 'Afternoon',
          evening: 'Evening',
          night: 'Night'
        },
        meal: 'Meal Instruction',
        meals: {
          before_meal: 'Before Meal',
          after_meal: 'After Meal',
          empty_stomach: 'Empty Stomach',
          with_food: 'With Food',
          bedtime: 'At Bedtime',
          anytime: 'As Needed / Anytime'
        },
        startDate: 'Start Date',
        endDate: 'End Date (optional)',
        doctor: 'Prescribing Doctor',
        stock: 'Remaining Stock (units)',
        lowStockAt: 'Low-Stock Alert Threshold',
        statusActive: 'Active',
        statusPaused: 'Paused',
        togglePause: 'Pause',
        toggleResume: 'Resume',
        checklistTitle: "Today's Dose Checklist",
        taken: 'Taken',
        skipped: 'Skipped',
        delayed: 'Delayed',
        pending: 'Pending',
        readAloud: 'Read Today’s Schedule Aloud',
        stopSpeech: 'Stop Audio',
        speechUnsupported: 'Speech synthesis is not available in this browser.',
        speechEmpty: 'No active medications scheduled for today.',
        speechIntro: 'Medication schedule for today.',
        decoderTitle: 'Prescription Shorthand Decoder',
        decoderHint: 'Quick patient-readable reference for common clinical abbreviations:',
        refillLeft: 'left in stock',
        lowStockBadge: 'Refill Soon',
        adherenceHistory: 'Recent Adherence Log',
        decodedLabel: 'Decoded Meaning:',
        codes: {
          OD: 'Once daily (every 24 hours)',
          BD: 'Twice daily (morning & evening)',
          BID: 'Twice daily (morning & evening)',
          TDS: 'Three times daily',
          TID: 'Three times daily',
          QID: 'Four times daily',
          HS: 'At bedtime (Hora Somni)',
          AC: 'Before meals (Ante Cibum)',
          PC: 'After meals (Post Cibum)',
          SOS: 'Only if needed (Si Opus Sit)',
          STAT: 'Immediately / Urgent single dose'
        }
      },

      // Diet
      diet: {
        title: 'Diet Rules (Pathya / Apathya) & Allergies',
        sub: 'Clear two-column personal food guide, editable starter checklists, allergy highlights, and food trigger diary.',
        allergyBanner: 'CRITICAL ALLERGIES (from Profile):',
        noAllergiesRecorded: 'No allergies recorded yet. Add them in Edit Profile if applicable.',
        allowedTitle: 'Allowed / Recommended (Pathya)',
        avoidTitle: 'Not Allowed / Avoid (Apathya)',
        moderateTitle: 'In Moderation / Conditional',
        addRuleTitle: 'Add Food Rule',
        category: 'Category',
        item: 'Food Item / Rule',
        notes: 'Portion / Timing / Reason',
        templatesTitle: 'Editable Starter Templates (Non-Prescriptive)',
        templatesNote: 'These optional checklists are general starting points—edit freely and confirm with your doctor or registered dietitian.',
        applyTemplate: 'Add Items',
        templateApplied: 'Template items added to your board.',
        diaryTitle: 'Food & Trigger Diary',
        mealTime: 'Meal Time',
        reaction: 'Any Reaction / Feeling After',
        templates: {
          lowSodium: {
            title: 'Low-Sodium / BP-Friendly',
            items: [
              ['allowed', 'Fresh steamed or lightly sautéed vegetables', 'Minimal salt; season with lemon/jeera'],
              ['allowed', 'Whole grains (oats, dalia, brown rice, millet)', 'Balanced steady energy'],
              ['allowed', 'Potassium-rich fruits (banana, papaya, orange)', 'Check with doctor if kidney issues exist'],
              ['moderate', 'Low-fat dairy (curd, paneer)', 'Moderate portion'],
              ['avoid', 'Pickles, papad, salted namkeen & canned soups', 'Very high sodium'],
              ['avoid', 'Processed meats & instant noodles', 'Hidden sodium']
            ]
          },
          lowSugar: {
            title: 'Low-Sugar / Balanced',
            items: [
              ['allowed', 'High-fiber green vegetables & dal', 'Helps keep meals balanced'],
              ['allowed', 'Unsweetened sprouts, roasted chana, nuts', 'Check allergies before nuts'],
              ['moderate', 'Whole fruits & roti (measured portion)', 'Prefer whole fruit over juice'],
              ['avoid', 'Sugary drinks, sweets & white-flour snacks', 'Rapid sugar spikes'],
              ['avoid', 'Sweetened packaged fruit juices', 'Added sugars']
            ]
          },
          nauseaSoft: {
            title: 'Gentle / Nausea-Friendly Soft Diet',
            items: [
              ['allowed', 'Warm thin moong dal khichdi or rice gruel', 'Small frequent sips/bowls'],
              ['allowed', 'Plain toast, banana, boiled potato, apple', 'Bland, gentle on stomach'],
              ['allowed', 'Small sips of warm water or mild ginger infusion', 'Avoid gulping large amounts at once'],
              ['moderate', 'Clear vegetable broth', 'Serve lukewarm, not overly spicy'],
              ['avoid', 'Deep-fried, greasy, or very spicy foods', 'May worsen nausea/acidity'],
              ['avoid', 'Strong caffeine on an empty stomach', 'Can irritate stomach lining']
            ]
          },
          sattvik: {
            title: 'Sattvik / Plant-Based',
            items: [
              ['allowed', 'Freshly cooked warm home meals', 'Simple seasonal ingredients'],
              ['allowed', 'Seasonal fruits, greens, moong dal & khichdi', 'Easy digestion'],
              ['allowed', 'Warm water & herbal caffeine-free infusions', 'Throughout the day'],
              ['moderate', 'Desi ghee & natural jaggery', 'Small measured amounts'],
              ['avoid', 'Stale, reheated packaged or ultra-processed food', 'Low freshness'],
              ['avoid', 'Excessively sour, pungent, or late-night heavy meals', 'Avoid near bedtime']
            ]
          }
        }
      },

      // Records Vault & Rx Reader
      records: {
        title: 'Prescriptions, Lab Reports & Clinical Vault',
        sub: 'Store compressed photos/PDFs strictly in IndexedDB and transcribe handwritten prescriptions into large readable cards.',
        addRecordTitle: 'Save Clinical Document',
        category: 'Document Category',
        cats: {
          prescription: 'Prescription',
          lab: 'Blood / Lab Report',
          imaging: 'Imaging / Scan',
          discharge: 'Discharge Summary',
          vaccine: 'Vaccination Record'
        },
        docTitle: 'Document Title',
        date: 'Date',
        provider: 'Doctor / Lab / Hospital',
        findings: 'Key Findings / Summary',
        tags: 'Tags (comma-separated)',
        attach: 'Attach Photo or PDF (local only)',
        attachHint: 'Images are compressed client-side to keep offline storage fast. Nothing leaves your device.',
        viewFile: 'View / Download',
        vaultListTitle: 'Stored Documents',
        rxReaderTitle: 'Structured Prescription Reader (Readable Card)',
        rxReaderSub: 'Transcribe handwritten prescriptions into a clean, large-font trilingual summary card using your saved active medications or custom lines.',
        rxAddLine: 'Add Medicine Line',
        rxCustomNotes: 'Doctor Advice / General Instructions',
        rxPatientCopy: 'Active Prescription Summary Card'
      },

      // Visits & Vaccines
      visits: {
        title: 'Doctor Visits, Follow-Up Radar & Vaccinations',
        sub: 'Track consultations, follow-up countdowns, questions for your next visit, and preventive checkups/vaccines.',
        logVisitTitle: 'Log Doctor Consultation',
        date: 'Visit Date',
        doctor: 'Doctor Name',
        specialty: 'Specialty',
        hospital: 'Hospital / Clinic',
        complaint: 'Chief Complaint',
        diagnosis: 'Diagnosis / Consultation Notes',
        followUpDate: 'Next Follow-Up Date',
        historyTitle: 'Consultation History',
        questionsTitle: 'Questions for Next Doctor Visit',
        questionPlaceholder: 'Write a question when a symptom or doubt occurs...',
        linkedTag: 'Topic Tag',
        vaccinesTitle: 'Vaccination & Preventive Checkup Log',
        vaccineName: 'Vaccine / Annual Checkup Name',
        dateGiven: 'Date Given / Done',
        nextDue: 'Next Due Date',
        provider: 'Clinic / Provider',
        notes: 'Batch / Notes',
        noFollowUp: 'No date set'
      },

      // Tools: Emergency Card, A4 PDF, Backup & Vault
      tools: {
        title: 'Emergency Card, A4 Report & Data Vault',
        sub: 'Instant offline emergency summary, print-ready A4 clinical handover sheet, encryption lock, and complete JSON/CSV ownership.',
        emergencyTitle: 'Offline Emergency Health Card',
        emergencyBadge: 'EMERGENCY HEALTH CARD',
        bloodGroup: 'BLOOD GROUP',
        criticalAllergies: 'CRITICAL ALLERGIES',
        conditions: 'CHRONIC CONDITIONS',
        activeMeds: 'ACTIVE MEDICATIONS',
        primaryDoctor: 'PRIMARY DOCTOR',
        iceContact: 'EMERGENCY CONTACT (ICE)',
        noneRecorded: 'None recorded',
        reportTitle: 'A4 Doctor Visit Summary (PDF)',
        reportDesc: 'Compiles profile, allergies, last 30 days of BP & weight averages/entries, recent symptom frequency, active medications, diet rules, upcoming follow-up, and open doctor questions into a crisp A4 print sheet.',
        backupTitle: 'Backup, Restore & Data Portability',
        passphrasePrompt: 'Enter a passphrase to encrypt this backup (remember it — it cannot be recovered):',
        passphraseDecrypt: 'Enter passphrase to decrypt this backup:',
        vaultTitle: 'Local Privacy Vault Lock (AES-256-GCM)',
        vaultDesc: 'Optionally require a local passphrase on this browser to open Shriradhakrishna Aarogyam. Zero cloud accounts involved.',
        vaultEnabled: 'Vault lock is ENABLED on this browser.',
        vaultDisabled: 'Vault lock is currently OFF.',
        enableVault: 'Enable Vault Lock',
        disableVault: 'Disable Vault Lock',
        lockNow: 'Lock Screen Now',
        unlockTitle: 'Shriradhakrishna Aarogyam Vault Locked',
        unlockPlaceholder: 'Enter local passphrase',
        unlockBtn: 'Unlock',
        wrongPassphrase: 'Incorrect passphrase. Please try again.',
        vaultMinLen: 'Passphrase must be at least 4 characters.',
        importOk: 'Backup restored successfully.',
        importFail: 'Could not import backup. Check file format or passphrase.',
        exportOk: 'Backup downloaded.'
      },

      // Print report headings
      print: {
        title: 'Clinical Visit Summary — Shriradhakrishna Aarogyam',
        generated: 'Generated locally on',
        allergies: 'CRITICAL ALLERGIES',
        vitalsSummary: 'Vitals Summary (Last 30 Days)',
        bpAvg: 'BP Average',
        wtLatest: 'Latest Weight / BMI',
        recentBp: 'Recent Blood Pressure Readings',
        symptoms: 'Recent Symptom Log (Last 30 Days)',
        meds: 'Active Medication Schedule',
        diet: 'Diet Guidelines (Pathya / Apathya)',
        allowed: 'Allowed / Recommended',
        avoid: 'Not Allowed / Avoid',
        followUp: 'Upcoming Follow-Up & Open Questions',
        footerLeft: 'Shriradhakrishna Aarogyam — A Shriradhakrishnasharnam Informatics Initiative',
        footerRight: 'Organizational record only; verify clinically with physician.'
      }
    },

    hi: {
      appName: 'श्रीराधाकृष्ण आरोग्यम्',
      appSub: 'ऑफ़लाइन व्यक्तिगत एवं परिवार स्वास्थ्य अभिलेख',
      footerOrg: 'श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स का एक उपक्रम',
      connectHeading: 'जुड़ें',
      officialChannel: 'आधिकारिक YouTube चैनल',
      officialLinkedIn: 'आधिकारिक LinkedIn',
      officialX: 'आधिकारिक X',
      footerSource: 'स्रोत कोड (GNU AGPLv3)',
      footerLicense: 'लाइसेंस',
      footerNotice: 'सूचना एवं ट्रेडमार्क',
      footerAbout: 'परिचय एवं अस्वीकरण',
      disclaimerShort: 'चिकित्सा अस्वीकरण: श्रीराधाकृष्ण आरोग्यम् केवल स्वास्थ्य रिकॉर्ड व्यवस्थित करने और ट्रैक करने का उपकरण है — यह निदान उपकरण, चिकित्सीय सलाह या लाइसेंस प्राप्त चिकित्सक का विकल्प नहीं है।',
      disclaimerTitle: 'चिकित्सा अस्वीकरण एवं गोपनीयता आश्वासन',
      disclaimerBody: 'श्रीराधाकृष्ण आरोग्यम् केवल व्यक्तियों और परिवारों को उनके अपने उपकरण पर जीवन-संकेत (BP, वजन, शर्करा), लक्षण, पथ्य-अपथ्य नियम, दवाइयाँ और मेडिकल दस्तावेज़ सुरक्षित रखने में सहायता हेतु बनाया गया है। यह रोग-निदान, औषधि-प्रतिक्रिया जाँच या उपचार सलाह नहीं देता। कोई भी दवा या आहार बदलने से पहले योग्य चिकित्सक से परामर्श अवश्य लें।',
      privacyGuarantee: '100% ऑफ़लाइन और निजी: शून्य विज्ञापन, शून्य ट्रैकर, शून्य क्लाउड अपलोड और बिना लॉगिन। सभी जानकारी केवल इसी उपकरण के IndexedDB (SRK_Aarogyam_DB) में रहती है।',

      elderMode: 'अ+ बड़ा फ़ॉन्ट',
      themeLight: 'प्रकाश',
      themeDark: 'रात्रि',
      lockBtn: 'लॉक',
      vaultBtn: 'सुरक्षा लॉक',
      emergencyBtn: 'आपातकालीन कार्ड',
      memberLabel: 'सदस्य:',
      addMember: '+ परिवार सदस्य',
      manageMembers: 'प्रोफ़ाइल बदलें',
      noMemberYet: 'कोई प्रोफ़ाइल नहीं',

      tabs: {
        overview: 'सारांश',
        vitals: 'जीवन-संकेत',
        symptoms: 'लक्षण डायरी',
        meds: 'दवाइयाँ',
        diet: 'आहार (पथ्य)',
        records: 'रिपोर्ट व पर्ची',
        visits: 'डॉक्टर व टीका',
        tools: 'कार्ड, PDF व डेटा'
      },

      save: 'सहेजें',
      cancel: 'रद्द करें',
      close: 'बंद करें',
      edit: 'संपादित करें',
      delete: 'हटाएँ',
      add: 'जोड़ें',
      filter: 'फ़िल्टर',
      search: 'खोजें...',
      all: 'सभी',
      clear: 'साफ़ करें',
      printA4: 'प्रिंट / A4 रिपोर्ट सहेजें',
      loadDemo: 'डेमो रोगी लोड करें',
      createFirstProfile: 'पहली परिवार प्रोफ़ाइल बनाएँ',
      exportJson: 'JSON बैकअप डाउनलोड करें',
      exportEnc: 'एन्क्रिप्टेड बैकअप डाउनलोड करें',
      importBackup: 'बैकअप वापस लाएँ (JSON / एन्क्रिप्टेड)',
      exportCsv: 'वाइटल्स CSV डाउनलोड करें',
      clearAllData: 'सारा डेटा मिटाएँ',
      confirmDelete: 'क्या आप वाकई इसे हटाना चाहते हैं?',
      confirmClearAll: 'इससे इस उपकरण की सभी प्रोफ़ाइलें और स्वास्थ्य रिकॉर्ड स्थायी रूप से हट जाएँगे। पहले बैकअप ले लें! जारी रखें?',
      savedToast: 'उपकरण पर सहेजा गया।',
      deletedToast: 'हटा दिया गया।',
      errorToast: 'कृपया आवश्यक जानकारी जाँचें।',
      today: 'आज',
      noDataYet: 'अभी कोई प्रविष्टि दर्ज नहीं है।',
      welcomeTitle: 'श्रीराधाकृष्ण आरोग्यम् में आपका स्वागत है',
      welcomeDesc: 'यहाँ कोई व्यक्तिगत डेटा पहले से नहीं भरा है। स्वास्थ्य रिकॉर्ड शुरू करने के लिए परिवार की प्रोफ़ाइल बनाएँ — या सभी चार्ट देखने के लिए स्पष्ट रूप से चिह्नित डेमो रोगी लोड करें।',
      demoLoadedToast: 'नमूना डेमो रोगी लोड किया गया।',
      allClearedToast: 'सारा स्थानीय डेटा साफ़ किया गया।',
      valueCol: 'मान',
      statusCol: 'स्थिति',
      symptomCol: 'लक्षण',
      severityCol: 'तीव्रता',
      readingsWord: 'रीडिंग',
      glassesWord: 'गिलास',
      downloadLabel: 'डाउनलोड करें',
      downloadPdfLabel: 'PDF डाउनलोड करें',
      pdfLargeWarn: '5 MB से बड़ी PDF ऑफ़लाइन स्टोरेज को धीमा कर सकती है।',
      cryptoUnavailable: 'इस ब्राउज़र में Web Crypto API उपलब्ध नहीं है।',

      profile: {
        modalTitleAdd: 'नया परिवार सदस्य जोड़ें',
        modalTitleEdit: 'परिवार सदस्य प्रोफ़ाइल संपादित करें',
        name: 'पूरा नाम',
        relation: 'संबंध',
        dob: 'जन्म तिथि',
        age: 'आयु',
        years: 'वर्ष',
        gender: 'लिंग',
        bloodGroup: 'रक्त समूह',
        heightCm: 'लंबाई (सेमी, BMI हेतु)',
        allergies: 'गंभीर एलर्जी (भोजन / दवा)',
        conditions: 'पुरानी बीमारियाँ / स्थितियाँ',
        primaryDoctor: 'प्रमुख चिकित्सक',
        primaryDoctorPhone: 'चिकित्सक फ़ोन',
        iceName: 'आपातकालीन संपर्क (ICE) नाम',
        iceRelation: 'संपर्क संबंध',
        icePhone: 'आपातकालीन फ़ोन',
        deleteProfile: 'यह प्रोफ़ाइल हटाएँ',
        confirmDeleteProfile: 'क्या आप इस सदस्य और उसके सभी रिकॉर्ड स्थायी रूप से हटाना चाहते हैं?',
        relations: {
          self: 'स्वयं',
          mother: 'माताजी',
          father: 'पिताजी',
          spouse: 'जीवनसाथी',
          child: 'संतान',
          senior: 'वरिष्ठ सदस्य / दादा-दादी',
          other: 'अन्य'
        },
        genders: {
          unspecified: 'निर्दिष्ट नहीं',
          female: 'महिला',
          male: 'पुरुष',
          other: 'अन्य'
        }
      },

      overview: {
        title: 'स्वास्थ्य सारांश',
        sub: 'वर्तमान झलक —',
        latestBp: 'ताज़ा रक्तचाप (BP)',
        latestWeight: 'ताज़ा वजन एवं BMI',
        todayMeds: 'आज की दवाइयाँ',
        recentSymptoms: 'हाल के लक्षण (7 दिन)',
        alertsTitle: 'फ़ॉलो-अप व रिफ़िल सूचनाएँ',
        quickLogTitle: 'त्वरित कार्य',
        noFollowUps: 'अभी कोई आगामी फ़ॉलो-अप या कम स्टॉक चेतावनी नहीं है।',
        addHeightHint: 'BMI के लिए प्रोफ़ाइल में लंबाई जोड़ें',
        takenOf: 'ली गईं',
        allDoneToday: 'आज की सभी निर्धारित खुराकें दर्ज!',
        refillAlert: 'स्टॉक कम — शीघ्र मँगाएँ',
        followUpIn: 'अगला परामर्श',
        days: 'दिन बाद',
        overdue: 'अतिदेय',
        dueToday: 'परामर्श आज है',
        bmiLabel: 'BMI',
        openCard: 'आपातकालीन कार्ड खोलें',
        openReport: 'A4 डॉक्टर सारांश बनाएँ'
      },

      vitals: {
        title: 'जीवन-संकेत ट्रैकर (BP, वजन, शर्करा)',
        sub: 'रक्तचाप, वजन, ब्लड शुगर, SpO2, तापमान और जलपान दर्ज करें एवं ट्रेंड चार्ट देखें।',
        logTitle: 'नई रीडिंग दर्ज करें',
        type: 'मापन प्रकार',
        types: {
          bp: 'रक्तचाप (BP)',
          weight: 'वजन व कमर',
          sugar: 'रक्त शर्करा (Sugar)',
          spo2: 'SpO2 (ऑक्सीजन)',
          temp: 'शरीर तापमान',
          water: 'जलपान'
        },
        date: 'तिथि',
        time: 'समय',
        context: 'समय / स्थिति',
        contexts: {
          morning: 'सुबह',
          evening: 'शाम',
          resting: 'विश्राम अवस्था',
          after_med: 'दवा के बाद',
          fasting: 'खाली पेट',
          post_meal: 'भोजन के बाद (PP)',
          random: 'सामान्य (Random)'
        },
        systolic: 'सिस्टोलिक (ऊपर)',
        diastolic: 'डायस्टोलिक (नीचे)',
        pulse: 'नाड़ी (bpm)',
        arm: 'बाँह',
        arms: { left: 'बायाँ', right: 'दायाँ' },
        posture: 'मुद्रा',
        postures: { seated: 'बैठकर', lying: 'लेटकर' },
        weightKg: 'वजन (किग्रा)',
        waistCm: 'कमर (सेमी, वैकल्पिक)',
        sugarVal: 'रक्त शर्करा (mg/dL)',
        sugarType: 'जाँच प्रकार',
        sugarTypes: { fasting: 'खाली पेट (Fasting)', pp: 'भोजन बाद (PP)', random: 'रैंडम' },
        spo2Val: 'SpO2 (%)',
        tempVal: 'तापमान',
        tempUnit: 'इकाई',
        waterVal: 'गिलास (लगभग 250 मि.ली. प्रति)',
        notes: 'टिप्पणी',
        historyTitle: 'रीडिंग इतिहास',
        refEducational: 'शैक्षिक सूचना: 120/80 mmHg जैसी संदर्भ रेखाएँ केवल सामान्य जानकारी हेतु हैं — यह रोग-निदान नहीं है। आपका व्यक्तिगत लक्ष्य आपके चिकित्सक तय करते हैं।',
        bmiCats: {
          under: '18.5 से कम (कम)',
          typical: '18.5–24.9 (सामान्य सीमा)',
          over: '25.0–29.9 (सीमा से ऊपर)',
          high: '30+ (चिकित्सक से मिलें)'
        }
      },

      charts: {
        bpTitle: 'रक्तचाप ट्रेंड चार्ट',
        weightTitle: 'वजन ट्रेंड चार्ट',
        sugarTitle: 'रक्त शर्करा ट्रेंड चार्ट',
        noBpData: 'चार्ट देखने के लिए कम से कम एक BP रीडिंग जोड़ें।',
        noWtData: 'चार्ट देखने के लिए कम से कम एक वजन रीडिंग जोड़ें।',
        noSugarData: 'चार्ट देखने के लिए कम से कम एक शुगर रीडिंग जोड़ें।',
        refNoteShort: 'सामान्य संदर्भ',
        range7: '7 दिन',
        range30: '30 दिन',
        range90: '90 दिन',
        rangeAll: 'सभी'
      },

      symptoms: {
        title: 'लक्षण एवं दुष्प्रभाव डायरी',
        sub: 'मतली, दर्द, एसिडिटी, चक्कर आदि लक्षणों और उनके संभावित कारणों को डॉक्टर को दिखाने हेतु सहेजें।',
        logTitle: 'लक्षण दर्ज करें',
        quickChips: 'त्वरित लक्षण चुनें',
        customLabel: 'अन्य लक्षण का नाम',
        severity: 'तीव्रता (1 = हल्का, 10 = अत्यधिक)',
        duration: 'अवधि (जैसे 30 मिनट, 2 घंटे)',
        trigger: 'संभावित कारण',
        triggers: {
          food: 'भोजन / आहार',
          medicine: 'दवा',
          stress: 'तनाव / चिंता',
          weather: 'मौसम / गर्मी',
          activity: 'शारीरिक गतिविधि',
          unknown: 'अज्ञात / अन्य'
        },
        relief: 'किया गया राहत उपाय',
        summaryTitle: 'लक्षण आवृत्ति (चयनित अवधि)',
        timelineTitle: 'लक्षण समयरेखा',
        filterTrigger: 'कारण',
        chips: {
          nausea: 'मतली',
          vomiting: 'उल्टी',
          acidity: 'एसिडिटी / जलन',
          headache: 'सिरदर्द',
          dizziness: 'चक्कर आना',
          fever: 'बुखार / ठंड लगना',
          fatigue: 'थकान / कमजोरी',
          pain: 'छाती / शरीर दर्द',
          breathlessness: 'साँस फूलना',
          appetite: 'भूख न लगना',
          sleep: 'नींद में बाधा',
          bowel: 'पेट / मल परिवर्तन'
        },
        sevMild: 'हल्का',
        sevModerate: 'मध्यम',
        sevSevere: 'गंभीर'
      },

      meds: {
        title: 'दवा समय-सारणी एवं रिफ़िल प्रबंधक',
        sub: 'दवाइयों का समय, दैनिक खुराक चेकलिस्ट, रिफ़िल अलर्ट, बोलकर सुनाना और पर्ची संक्षिप्ताक्षर अर्थ।',
        addTitle: 'दवा जोड़ें / संपादित करें',
        name: 'दवा का नाम',
        generic: 'जेनेरिक / साल्ट नाम',
        strength: 'मात्रा / खुराक (जैसे 5 mg, 1 गोली)',
        code: 'पर्ची संक्षिप्त कोड',
        slots: 'लेने का समय',
        slotNames: {
          morning: 'सुबह',
          afternoon: 'दोपहर',
          evening: 'शाम',
          night: 'रात'
        },
        meal: 'भोजन निर्देश',
        meals: {
          before_meal: 'भोजन से पहले',
          after_meal: 'भोजन के बाद',
          empty_stomach: 'खाली पेट',
          with_food: 'भोजन के साथ',
          bedtime: 'सोते समय',
          anytime: 'आवश्यकतानुसार / किसी भी समय'
        },
        startDate: 'प्रारंभ तिथि',
        endDate: 'समाप्ति तिथि (वैकल्पिक)',
        doctor: 'परामर्शदाता चिकित्सक',
        stock: 'शेष संख्या (स्टॉक)',
        lowStockAt: 'कम स्टॉक चेतावनी सीमा',
        statusActive: 'सक्रिय',
        statusPaused: 'स्थगित',
        togglePause: 'रोकें',
        toggleResume: 'पुनः शुरू करें',
        checklistTitle: 'आज की खुराक सूची',
        taken: 'ली गई',
        skipped: 'छोड़ी गई',
        delayed: 'विलंबित',
        pending: 'शेष',
        readAloud: 'आज की दवाएँ बोलकर सुनें',
        stopSpeech: 'आवाज़ रोकें',
        speechUnsupported: 'इस ब्राउज़र में बोलने की सुविधा उपलब्ध नहीं है।',
        speechEmpty: 'आज के लिए कोई सक्रिय दवा निर्धारित नहीं है।',
        speechIntro: 'आज की दवाइयों का समय।',
        decoderTitle: 'पर्ची संक्षिप्त कोड अनुवादक',
        decoderHint: 'चिकित्सकीय पर्चियों के सामान्य कोड का सरल अर्थ:',
        refillLeft: 'शेष स्टॉक',
        lowStockBadge: 'रिफ़िल आवश्यक',
        adherenceHistory: 'हाल का खुराक इतिहास',
        decodedLabel: 'सरल अर्थ:',
        codes: {
          OD: 'दिन में एक बार',
          BD: 'दिन में दो बार (सुबह व शाम)',
          BID: 'दिन में दो बार (सुबह व शाम)',
          TDS: 'दिन में तीन बार',
          TID: 'दिन में तीन बार',
          QID: 'दिन में चार बार',
          HS: 'रात को सोते समय',
          AC: 'भोजन से पहले',
          PC: 'भोजन के बाद',
          SOS: 'केवल ज़रूरत पड़ने पर',
          STAT: 'तुरंत एक खुराक'
        }
      },

      diet: {
        title: 'आहार नियम (पथ्य / अपथ्य) एवं एलर्जी',
        sub: 'खाने योग्य और वर्जित भोजनों का स्पष्ट दो-स्तंभ बोर्ड, संपादन योग्य टेम्पलेट और भोजन डायरी।',
        allergyBanner: 'गंभीर एलर्जी (प्रोफ़ाइल से):',
        noAllergiesRecorded: 'अभी कोई एलर्जी दर्ज नहीं है। आवश्यकता हो तो प्रोफ़ाइल में जोड़ें।',
        allowedTitle: 'खाने योग्य / पथ्य',
        avoidTitle: 'वर्जित / अपथ्य',
        moderateTitle: 'सीमित मात्रा / सशर्त',
        addRuleTitle: 'नया आहार नियम जोड़ें',
        category: 'श्रेणी',
        item: 'भोजन / नियम',
        notes: 'मात्रा / समय / कारण',
        templatesTitle: 'संपादन योग्य प्रारंभिक टेम्पलेट',
        templatesNote: 'ये सामान्य उदाहरण हैं — अपनी आवश्यकतानुसार बदलें और डॉक्टर/आहार विशेषज्ञ से पुष्टि करें।',
        applyTemplate: 'सूची में जोड़ें',
        templateApplied: 'टेम्पलेट आइटम जोड़े गए।',
        diaryTitle: 'भोजन व प्रतिक्रिया डायरी',
        mealTime: 'भोजन का समय',
        reaction: 'भोजन के बाद कोई लक्षण / अनुभव',
        templates: {
          lowSodium: {
            title: 'कम नमक / रक्तचाप अनुकूल',
            items: [
              ['allowed', 'ताज़ी उबली या हल्की पकी सब्ज़ियाँ', 'कम नमक; नींबू/जीरा का उपयोग'],
              ['allowed', 'साबुत अनाज (ओट्स, दलिया, मोटा अनाज)', 'संतुलित ऊर्जा'],
              ['allowed', 'पोटैशियम युक्त फल (केला, पपीता, संतरा)', 'किडनी समस्या होने पर डॉक्टर से पूछें'],
              ['moderate', 'कम वसा दही / पनीर', 'सीमित मात्रा'],
              ['avoid', 'अचार, पापड़, पैकेट नमकीन व डिब्बाबंद सूप', 'अधिक सोडियम'],
              ['avoid', 'प्रोसेस्ड भोजन व इंस्टेंट नूडल्स', 'छिपा हुआ नमक']
            ]
          },
          lowSugar: {
            title: 'कम शर्करा / संतुलित आहार',
            items: [
              ['allowed', 'हरी फ़ाइबर युक्त सब्ज़ियाँ व दालें', 'संतुलित भोजन'],
              ['allowed', 'अंकुरित मूंग, भुना चना', 'मेवे लेने से पहले एलर्जी जाँचें'],
              ['moderate', 'साबुत फल व मापी हुई रोटी', 'जूस के बजाय साबुत फल'],
              ['avoid', 'मीठे पेय, मिठाई व मैदा के स्नैक्स', 'शर्करा तेजी से बढ़ाएँ'],
              ['avoid', 'पैकेट वाले मीठे फलों के जूस', 'अतिरिक्त चीनी']
            ]
          },
          nauseaSoft: {
            title: 'सौम्य / मतली अनुकूल हल्का आहार',
            items: [
              ['allowed', 'गर्म पतली मूंग दाल खिचड़ी या मांड', 'थोड़ा-थोड़ा कर कई बार लें'],
              ['allowed', 'सादा टोस्ट, केला, उबला आलू, सेब', 'पेट के लिए हल्का'],
              ['allowed', 'गुनगुना पानी या हल्का अदरक पानी (घूँट-घूँट)', 'एक साथ अधिक न पिएँ'],
              ['moderate', 'हल्का सब्ज़ी सूप', 'कम मसाले वाला, गुनगुना'],
              ['avoid', 'तला-भुना, चिकना व अधिक मसालेदार भोजन', 'मतली/एसिडिटी बढ़ा सकता है'],
              ['avoid', 'खाली पेट तेज़ चाय या कॉफ़ी', 'पेट में जलन संभव']
            ]
          },
          sattvik: {
            title: 'सात्विक / शाकाहारी आहार',
            items: [
              ['allowed', 'ताज़ा पका हुआ घर का गर्म भोजन', 'मौसमी सामग्री'],
              ['allowed', 'मौसमी फल, साग, मूंग दाल व खिचड़ी', 'सुपाच्य'],
              ['allowed', 'गुनगुना जल व बिना कैफ़ीन हर्बल पेय', 'दिन भर नियमित'],
              ['moderate', 'देसी घी व प्राकृतिक गुड़', 'सीमित मात्रा में'],
              ['avoid', 'बासी, पैकेटबंद या अत्यधिक प्रोसेस्ड भोजन', 'ताज़गी का अभाव'],
              ['avoid', 'रात को देर से भारी या अधिक तीखा भोजन', 'पाचन में बाधा']
            ]
          }
        }
      },

      records: {
        title: 'पर्चियाँ, लैब रिपोर्ट व क्लिनिकल वॉल्ट',
        sub: 'फ़ोटो/PDF केवल आपके उपकरण के IndexedDB में सहेजें और हस्तलिखित पर्चियों को बड़े व स्पष्ट रूप में लिखें।',
        addRecordTitle: 'नया दस्तावेज़ सहेजें',
        category: 'श्रेणी',
        cats: {
          prescription: 'पर्ची (Prescription)',
          lab: 'रक्त / लैब रिपोर्ट',
          imaging: 'एक्स-रे / स्कैन',
          discharge: 'डिस्चार्ज सारांश',
          vaccine: 'टीकाकरण रिकॉर्ड'
        },
        docTitle: 'दस्तावेज़ शीर्षक',
        date: 'तिथि',
        provider: 'चिकित्सक / लैब / अस्पताल',
        findings: 'मुख्य निष्कर्ष / सारांश',
        tags: 'टैग (अल्पविराम से अलग)',
        attach: 'फ़ोटो या PDF जोड़ें (केवल लोकल)',
        attachHint: 'स्टोरेज तेज़ रखने हेतु छवियाँ ब्राउज़र में ही संपीड़ित (compress) होती हैं।',
        viewFile: 'देखें / डाउनलोड',
        vaultListTitle: 'सहेजे गए दस्तावेज़',
        rxReaderTitle: 'सुस्पष्ट पर्ची वाचक (बड़े फ़ॉन्ट में)',
        rxReaderSub: 'हाथ से लिखी पर्चियों को सक्रिय दवाइयों से स्वतः बड़े और पढ़ने योग्य कार्ड में देखें।',
        rxAddLine: 'दवा पंक्ति जोड़ें',
        rxCustomNotes: 'डॉक्टर के निर्देश / विशेष सलाह',
        rxPatientCopy: 'सक्रिय पर्ची सारांश कार्ड'
      },

      visits: {
        title: 'डॉक्टर परामर्श, फ़ॉलो-अप व टीकाकरण',
        sub: 'परामर्श इतिहास, आगामी तिथि उलटी गिनती, अगले विज़िट के प्रश्न और टीकाकरण रिकॉर्ड।',
        logVisitTitle: 'डॉक्टर परामर्श दर्ज करें',
        date: 'परामर्श तिथि',
        doctor: 'डॉक्टर का नाम',
        specialty: 'विशेषज्ञता',
        hospital: 'अस्पताल / क्लिनिक',
        complaint: 'मुख्य समस्या',
        diagnosis: 'निदान / परामर्श टिप्पणी',
        followUpDate: 'अगली फ़ॉलो-अप तिथि',
        historyTitle: 'परामर्श इतिहास',
        questionsTitle: 'अगले डॉक्टर विज़िट के लिए प्रश्न',
        questionPlaceholder: 'जब कोई लक्षण या प्रश्न आए तो तुरंत लिख लें...',
        linkedTag: 'विषय टैग',
        vaccinesTitle: 'टीकाकरण व वार्षिक जाँच लॉग',
        vaccineName: 'टीका / जाँच का नाम',
        dateGiven: 'दी गई तिथि',
        nextDue: 'अगली देय तिथि',
        provider: 'क्लिनिक / केंद्र',
        notes: 'बैच / टिप्पणी',
        noFollowUp: 'तिथि नहीं दी गई'
      },

      tools: {
        title: 'आपातकालीन कार्ड, A4 रिपोर्ट व डेटा सुरक्षा',
        sub: 'तुरंत ऑफ़लाइन आपातकालीन कार्ड, प्रिंट-योग्य A4 डॉक्टर सारांश, पासवर्ड लॉक और JSON/CSV बैकअप।',
        emergencyTitle: 'ऑफ़लाइन आपातकालीन स्वास्थ्य कार्ड',
        emergencyBadge: 'आपातकालीन स्वास्थ्य कार्ड',
        bloodGroup: 'रक्त समूह',
        criticalAllergies: 'गंभीर एलर्जी',
        conditions: 'पुरानी स्थितियाँ',
        activeMeds: 'वर्तमान सक्रिय दवाइयाँ',
        primaryDoctor: 'प्रमुख चिकित्सक',
        iceContact: 'आपातकालीन संपर्क (ICE)',
        noneRecorded: 'दर्ज नहीं',
        reportTitle: 'A4 डॉक्टर विज़िट सारांश (PDF)',
        reportDesc: 'प्रोफ़ाइल, एलर्जी, पिछले 30 दिन का BP व वजन औसत, लक्षण आवृत्ति, सक्रिय दवाइयाँ, पथ्य-अपथ्य नियम और आगामी प्रश्न एक साफ़ A4 प्रिंट शीट में तैयार करता है।',
        backupTitle: 'बैकअप, पुनर्स्थापन व डेटा स्वामित्व',
        passphrasePrompt: 'इस बैकअप को एन्क्रिप्ट करने के लिए पासफ़्रेज़ लिखें (इसे याद रखें):',
        passphraseDecrypt: 'बैकअप खोलने के लिए पासफ़्रेज़ दर्ज करें:',
        vaultTitle: 'लोकल गोपनीयता वॉल्ट लॉक (AES-256-GCM)',
        vaultDesc: 'चाहें तो इस ब्राउज़र में श्रीराधाकृष्ण आरोग्यम् खोलने हेतु लोकल पासफ़्रेज़ लॉक लगाएँ। किसी क्लाउड खाते की आवश्यकता नहीं।',
        vaultEnabled: 'इस ब्राउज़र पर वॉल्ट लॉक सक्रिय है।',
        vaultDisabled: 'वॉल्ट लॉक अभी बंद है।',
        enableVault: 'वॉल्ट लॉक चालू करें',
        disableVault: 'वॉल्ट लॉक बंद करें',
        lockNow: 'अभी लॉक करें',
        unlockTitle: 'श्रीराधाकृष्ण आरोग्यम् वॉल्ट लॉक है',
        unlockPlaceholder: 'लोकल पासफ़्रेज़ दर्ज करें',
        unlockBtn: 'खोलें',
        wrongPassphrase: 'गलत पासफ़्रेज़। कृपया पुनः प्रयास करें।',
        vaultMinLen: 'पासफ़्रेज़ कम से कम 4 अक्षरों का होना चाहिए।',
        importOk: 'बैकअप सफलतापूर्वक पुनर्स्थापित हुआ।',
        importFail: 'बैकअप आयात नहीं हो सका। फ़ाइल या पासफ़्रेज़ जाँचें।',
        exportOk: 'बैकअप डाउनलोड हुआ।'
      },

      print: {
        title: 'डॉक्टर विज़िट सारांश — श्रीराधाकृष्ण आरोग्यम्',
        generated: 'स्थानीय रूप से निर्मित तिथि',
        allergies: 'गंभीर एलर्जी',
        vitalsSummary: 'जीवन-संकेत सारांश (पिछले 30 दिन)',
        bpAvg: 'औसत BP',
        wtLatest: 'ताज़ा वजन / BMI',
        recentBp: 'हाल की रक्तचाप रीडिंग',
        symptoms: 'हाल के लक्षण (पिछले 30 दिन)',
        meds: 'सक्रिय दवा समय-सारणी',
        diet: 'आहार नियम (पथ्य / अपथ्य)',
        allowed: 'खाने योग्य (पथ्य)',
        avoid: 'वर्जित (अपथ्य)',
        followUp: 'आगामी फ़ॉलो-अप व प्रश्न',
        footerLeft: 'श्रीराधाकृष्ण आरोग्यम् — श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स का एक उपक्रम',
        footerRight: 'केवल व्यवस्थित रिकॉर्ड; चिकित्सक द्वारा सत्यापित करें।'
      }
    },

    sa: {
      appName: 'श्रीराधाकृष्ण आरोग्यम्',
      appSub: 'ऑफ़लाइन व्यक्तिगत-कौटुम्बिक-स्वास्थ्य-अभिलेखः',
      footerOrg: 'श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स इत्यस्य उपक्रमः',
      connectHeading: 'सम्पर्कः',
      officialChannel: 'आधिकारिकं YouTube-प्रसारणम्',
      officialLinkedIn: 'आधिकारिकं LinkedIn',
      officialX: 'आधिकारिकम् X',
      footerSource: 'मूलस्रोतसङ्केतः (GNU AGPLv3)',
      footerLicense: 'अनुज्ञापत्रम्',
      footerNotice: 'सूचना व्यापारचिह्नानि च',
      footerAbout: 'परिचयः अस्वीकरणं च',
      disclaimerShort: 'चिकित्सा-अस्वीकरणम्: श्रीराधाकृष्ण आरोग्यम् केवलं स्वास्थ्य-अभिलेख-व्यवस्थापनार्थं निर्मितम् उपकरणम् अस्ति — एतत् रोगनिदानयन्त्रं चिकित्सापरामर्शो वा चिकित्सकस्य विकल्पः नास्ति।',
      disclaimerTitle: 'चिकित्सा-अस्वीकरणं गोपनीयता-प्रतिज्ञा च',
      disclaimerBody: 'श्रीराधाकृष्ण आरोग्यम् केवलं जनानां कुटुम्बानां च कृते स्वकीये उपकरणे रक्तचाप-भार-लक्षण-पथ्यापथ्य-औषध-लेखानां रक्षणार्थम् अस्ति। एतत् रोगनिदानं चिकित्सापरामर्शं वा न ददाति। किमपि औषधं पथ्यं वा परिवर्तयितुं पूर्वम् अधिकारी चिकित्सकः अवशयम् परामर्ष्टव्यः।',
      privacyGuarantee: '100% ऑफ़लाइन गोपनीयं च: न विज्ञापनानि, न अनुवर्तकाः, न मेघसङ्ग्रहणम्, न प्रवेशबन्धनम्। सर्वं तथ्यम् अस्यैव उपकरणस्य IndexedDB (SRK_Aarogyam_DB) मध्ये सुरक्षितं तिष्ठति।',

      elderMode: 'अ+ बृहदक्षरम्',
      themeLight: 'प्रकाशः',
      themeDark: 'रात्रिः',
      lockBtn: 'तालाबन्धः',
      vaultBtn: 'रक्षाताला',
      emergencyBtn: 'आपत्कालीनपत्रम्',
      memberLabel: 'सदस्यः:',
      addMember: '+ कुटुम्बसदस्यः',
      manageMembers: 'परिचयः संपाद्यताम्',
      noMemberYet: 'न कोऽपि सदस्यः',

      tabs: {
        overview: 'सारांशः',
        vitals: 'जीवनसङ्केताः',
        symptoms: 'लक्षणपञ्जिका',
        meds: 'औषधानि',
        diet: 'पथ्यापथ्यम्',
        records: 'अभिलेखाः पत्री च',
        visits: 'परामर्शः टीका च',
        tools: 'पत्रं PDF दत्तांशः'
      },

      save: 'संरक्ष्यताम्',
      cancel: 'निरस्यताम्',
      close: 'पिधीयताम्',
      edit: 'संपाद्यताम्',
      delete: 'विलुप्यताम्',
      add: 'योज्यताम्',
      filter: 'छन्यतम्',
      search: 'अन्विष्यताम्...',
      all: 'सर्वाणि',
      clear: 'शुद्ध्यताम्',
      printA4: 'मुद्रणम् / A4 प्रतिवेदनम्',
      loadDemo: 'निदर्शनरोगी आरोप्यताम्',
      createFirstProfile: 'प्रथमः कुटुम्बपरिचयः सृज्यताम्',
      exportJson: 'JSON प्रतिलिपिः निर्गच्छतु',
      exportEnc: 'गुप्तप्रतिलिपिः निर्गच्छतु',
      importBackup: 'प्रतिलिपिः पुनरानीयताम्',
      exportCsv: 'जीवनसङ्केताः CSV',
      clearAllData: 'सर्वदत्तांशः विलुप्यताम्',
      confirmDelete: 'किम् इदं वस्तु निश्चयेन विलुप्यताम्?',
      confirmClearAll: 'अनेन सर्वे स्थानिकपरिचयाः स्वास्थ्य-अभिलेखाश्च शाश्वतं विनश्यन्ति। पूर्वं प्रतिलिपिं रक्षन्तु! अग्रे गन्तव्यम् किम्?',
      savedToast: 'उपकरणे सुरक्षितम्।',
      deletedToast: 'विलुप्तम्।',
      errorToast: 'कृपया आवश्यकानि विवरणानि परीक्ष्यन्ताम्।',
      today: 'अद्य',
      noDataYet: 'अद्यापि किमपि न लिखितम्।',
      welcomeTitle: 'श्रीराधाकृष्ण आरोग्यम् मध्ये स्वागतम्',
      welcomeDesc: 'अत्र पूर्वतः कोऽपि व्यक्तिगतदत्तांशः नास्ति। लेखनमारब्धुं कुटुम्बपरिचयं सृजन्तु — अथवा सर्वान् आलेखान् द्रष्टुं निदर्शनरोगिणम् आरोपयन्तु।',
      demoLoadedToast: 'निदर्शनरोगी आरोपितः।',
      allClearedToast: 'सर्वः स्थानिकदत्तांशः शुद्धः।',
      valueCol: 'मानम्',
      statusCol: 'स्थितिः',
      symptomCol: 'लक्षणम्',
      severityCol: 'तीव्रता',
      readingsWord: 'मापनानि',
      glassesWord: 'चषकाः',
      downloadLabel: 'अवतार्यताम्',
      downloadPdfLabel: 'PDF अवतार्यताम्',
      pdfLargeWarn: '5 MB तः अधिका PDF सञ्चिका स्थानिकसङ्ग्रहं मन्दीकुर्यात्।',
      cryptoUnavailable: 'अस्मिन् ब्राउज़र् मध्ये Web Crypto API न लभ्यते।',

      profile: {
        modalTitleAdd: 'नूतनः कुटुम्बसदस्यः योज्यताम्',
        modalTitleEdit: 'सदस्यपरिचयः संपाद्यताम्',
        name: 'पूर्णनाम',
        relation: 'सम्बन्धः',
        dob: 'जन्मतिथिः',
        age: 'वयः',
        years: 'वर्षाणि',
        gender: 'लिङ्गम्',
        bloodGroup: 'रक्तसमूहः',
        heightCm: 'उच्चता (सेमी, BMI कृते)',
        allergies: 'गम्भीर-प्रत्यूर्जता (आहारः / औषधम्)',
        conditions: 'दीर्घकालिक-रोगाः',
        primaryDoctor: 'प्रमुखचिकित्सकः',
        primaryDoctorPhone: 'चिकित्सकदूरवाणी',
        iceName: 'आपत्कालीन-सम्पर्कनाम (ICE)',
        iceRelation: 'सम्बन्धः',
        icePhone: 'आपत्कालीन-दूरवाणी',
        deleteProfile: 'अयं परिचयः विलुप्यताम्',
        confirmDeleteProfile: 'किम् अयं सदस्यः तस्य सर्वे अभिलेखाश्च विलुप्यन्ताम्?',
        relations: {
          self: 'स्वयम्',
          mother: 'माता',
          father: 'पिता',
          spouse: 'दम्पती',
          child: 'सन्तानः',
          senior: 'ज्येष्ठसदस्यः / पितामहः',
          other: 'अन्यः'
        },
        genders: {
          unspecified: 'अनिर्दिष्टम्',
          female: 'स्त्री',
          male: 'पुरुषः',
          other: 'अन्यत्'
        }
      },

      overview: {
        title: 'स्वास्थ्यसारांशः',
        sub: 'प्रस्तुतं विवरणम् —',
        latestBp: 'नवीनतमः रक्तचापः (BP)',
        latestWeight: 'नवीनतमः भारः तथा BMI',
        todayMeds: 'अद्यतनानि औषधानि',
        recentSymptoms: 'नवीनलक्षणानि (7 दिनानि)',
        alertsTitle: 'अनुसरण-पुनःपूरण-सूचनाः',
        quickLogTitle: 'त्वरितकार्याणि',
        noFollowUps: 'सम्प्रति न किमपि अनुसरणं न्यून-औषधसूचना वा।',
        addHeightHint: 'BMI गणनार्थं परिचये उच्चतां योजयन्तु',
        takenOf: 'गृहीतानि',
        allDoneToday: 'अद्यतनाः सर्वाः मात्राः अङ्किताः!',
        refillAlert: 'अल्पसङ्ग्रहः — शीघ्रं पूर्यताम्',
        followUpIn: 'आगामी परामर्शः',
        days: 'दिनानि शेषाणि',
        overdue: 'अतिक्रान्तम्',
        dueToday: 'परामर्शः अद्य वर्तते',
        bmiLabel: 'BMI',
        openCard: 'आपत्कालीनपत्रम् उद्घाट्यताम्',
        openReport: 'A4 चिकित्सक-सारांशः'
      },

      vitals: {
        title: 'जीवनसङ्केत-पञ्जिका (BP, भारः, शर्करा)',
        sub: 'रक्तचाप-भार-शर्करा-प्राणवायु-ताप-जलपान-विवरणानि आलेखसहितानि अत्र रक्ष्यन्ताम्।',
        logTitle: 'नवीनं मापनं लिख्यताम्',
        type: 'मापनप्रकारः',
        types: {
          bp: 'रक्तचापः (BP)',
          weight: 'भारः कटिमापं च',
          sugar: 'रक्तशर्करा (Sugar)',
          spo2: 'प्राणवायुः (SpO2)',
          temp: 'शरीरतापः',
          water: 'जलपानम्'
        },
        date: 'तिथिः',
        time: 'समयः',
        context: 'स्थितिः / समयः',
        contexts: {
          morning: 'प्रातः',
          evening: 'सायम्',
          resting: 'विश्रामे',
          after_med: 'औषधोत्तरम्',
          fasting: 'निराहारः',
          post_meal: 'भोजनोत्तरम् (PP)',
          random: 'अनियतम् (Random)'
        },
        systolic: 'सिस्टोलिक (ऊर्ध्वम्)',
        diastolic: 'डायस्टोलिक (अधः)',
        pulse: 'नाडीगतिः (bpm)',
        arm: 'बाहुः',
        arms: { left: 'वामः', right: 'दक्षिणः' },
        posture: 'आसनम्',
        postures: { seated: 'उपविष्टः', lying: 'शयानः' },
        weightKg: 'भारः (कि.ग्रा.)',
        waistCm: 'कटिमापम् (सेमी, ऐच्छिकम्)',
        sugarVal: 'रक्तशर्करा (mg/dL)',
        sugarType: 'परीक्षाप्रकारः',
        sugarTypes: { fasting: 'निराहारः', pp: 'भोजनोत्तरम् (PP)', random: 'अनियतम्' },
        spo2Val: 'SpO2 (%)',
        tempVal: 'तापमानम्',
        tempUnit: 'एककम्',
        waterVal: 'चषकाः (250 मि.ली. प्रायः)',
        notes: 'टिप्पणी',
        historyTitle: 'मापन-इतिहासः',
        refEducational: 'शैक्षिकसूचना: 120/80 mmHg इत्यादिकाः रेखाः केवलं सामान्यज्ञानाय सन्ति — एतत् रोगनिदानं नास्ति। व्यक्तिगतलक्ष्यं चिकित्सकः निर्धारयति।',
        bmiCats: {
          under: '18.5 तः न्यूनम्',
          typical: '18.5–24.9 (सामान्यपरिसरः)',
          over: '25.0–29.9 (अधिकम्)',
          high: '30+ (चिकित्सकपरामर्शः)'
        }
      },

      charts: {
        bpTitle: 'रक्तचाप-आलेखः',
        weightTitle: 'भार-आलेखः',
        sugarTitle: 'रक्तशर्करा-आलेखः',
        noBpData: 'आलेखार्थं न्यूनातिन्यूनम् एकं रक्तचापमापनं योजयन्तु।',
        noWtData: 'आलेखार्थं न्यूनातिन्यूनम् एकं भारमापनं योजयन्तु।',
        noSugarData: 'आलेखार्थं न्यूनातिन्यूनम् एकं शर्करामापनं योजयन्तु।',
        refNoteShort: 'सामान्यसन्दर्भः',
        range7: '7 दि.',
        range30: '30 दि.',
        range90: '90 दि.',
        rangeAll: 'सर्वम्'
      },

      symptoms: {
        title: 'लक्षण-पार्श्वप्रभाव-पञ्जिका',
        sub: 'उत्क्लेश-वेदना-अम्लपित्त-भ्रमादीनि लक्षणानि संभावितकारणानि च चिकित्सकाय दर्शयितुं रक्षन्तु।',
        logTitle: 'लक्षणं लिख्यताम्',
        quickChips: 'त्वरितलक्षणचयनम्',
        customLabel: 'अन्यलक्षणस्य नाम',
        severity: 'तीव्रता (1 = मन्दा, 10 = अत्यधिका)',
        duration: 'कालः (यथा 30 निमेषाः)',
        trigger: 'संभावितकारणम्',
        triggers: {
          food: 'भोजनम्',
          medicine: 'औषधम्',
          stress: 'मानसिकचापः',
          weather: 'ऋतुः / उष्णता',
          activity: 'शारीरिकश्रमः',
          unknown: 'अज्ञातम् / अन्यत्'
        },
        relief: 'कृतः उपशमनोपायः',
        summaryTitle: 'लक्षणावृत्तिः',
        timelineTitle: 'लक्षण-कालक्रमः',
        filterTrigger: 'कारणम्',
        chips: {
          nausea: 'उत्क्लेशः',
          vomiting: 'वमनम्',
          acidity: 'अम्लपित्तम्',
          headache: 'शिरोवेदना',
          dizziness: 'भ्रमः',
          fever: 'ज्वरः',
          fatigue: 'क्लमः / दौर्बल्यम्',
          pain: 'उरः / शरीरवेदना',
          breathlessness: 'श्वासकृच्छ्रता',
          appetite: 'अरुचिः',
          sleep: 'निद्राबाधा',
          bowel: 'कोष्ठपरिवर्तनम्'
        },
        sevMild: 'मन्दम्',
        sevModerate: 'मध्यमम्',
        sevSevere: 'तीव्रम्'
      },

      meds: {
        title: 'औषधसमयसूची तथा पुनःपूरणम्',
        sub: 'औषधसमयः, दैनिकपालनम्, अल्पसङ्ग्रहसूचना, उच्चारणवाचनं, चिकित्सकीयसङ्केतानुवादकश्च।',
        addTitle: 'औषधं योज्यताम् / संपाद्यताम्',
        name: 'औषधनाम',
        generic: 'मूलद्रव्यनाम',
        strength: 'मात्रा / प्रमाणम्',
        code: 'पत्री-संक्षिप्तसङ्केतः',
        slots: 'सेवनसमयः',
        slotNames: {
          morning: 'प्रातः',
          afternoon: 'मध्याह्ने',
          evening: 'सायम्',
          night: 'रात्रौ'
        },
        meal: 'भोजननिर्देशः',
        meals: {
          before_meal: 'भोजनात् पूर्वम्',
          after_meal: 'भोजनोत्तरम्',
          empty_stomach: 'निराहारम्',
          with_food: 'भोजनेन सह',
          bedtime: 'शयनसमये',
          anytime: 'आवश्यकतानुसारम्'
        },
        startDate: 'आरम्भतिथिः',
        endDate: 'समाप्तितिथिः (ऐच्छिकी)',
        doctor: 'परामर्शदाता चिकित्सकः',
        stock: 'अवशिष्टसङ्ग्रहः',
        lowStockAt: 'न्यूनसङ्ग्रहसीमा',
        statusActive: 'सक्रियम्',
        statusPaused: 'स्थगितम्',
        togglePause: 'स्थग्यताम्',
        toggleResume: 'पुनरारभ्यताम्',
        checklistTitle: 'अद्यतना औषधसूची',
        taken: 'गृहीतम्',
        skipped: 'त्यक्तम्',
        delayed: 'विलम्बितम्',
        pending: 'अवशिष्टम्',
        readAloud: 'अद्यतनानि औषधानि श्राव्यन्ताम्',
        stopSpeech: 'ध्वनिः स्थग्यताम्',
        speechUnsupported: 'अस्मिन् ब्राउज़र् मध्ये ध्वनिवाचनं न लभ्यते।',
        speechEmpty: 'अद्य किमपि सक्रियम् औषधं न निर्धारितम्।',
        speechIntro: 'अद्यतनः औषधसमयक्रमः।',
        decoderTitle: 'पत्री-संक्षिप्तसङ्केत-विवरणम्',
        decoderHint: 'चिकित्सकीयपत्रीणां सामान्यसङ्केतानां सरलार्थः:',
        refillLeft: 'अवशिष्टम्',
        lowStockBadge: 'पुनःपूरणम् आवश्यकम्',
        adherenceHistory: 'नवीनः पालन-इतिहासः',
        decodedLabel: 'सरलार्थः:',
        codes: {
          OD: 'दिने एकवारम्',
          BD: 'दिने द्विवारम् (प्रातः सायं च)',
          BID: 'दिने द्विवारम् (प्रातः सायं च)',
          TDS: 'दिने त्रिवारम्',
          TID: 'दिने त्रिवारम्',
          QID: 'दिने चतुर्वारम्',
          HS: 'रात्रौ शयनसमये',
          AC: 'भोजनात् पूर्वम्',
          PC: 'भोजनोत्तरम्',
          SOS: 'केवलम् आवश्यकतायाम्',
          STAT: 'तत्कालम् एका मात्रा'
        }
      },

      diet: {
        title: 'आहारनियमाः (पथ्यम् / अपथ्यम्) प्रत्यूर्जता च',
        sub: 'पथ्य-अपथ्य-स्तम्भद्वयम्, संपादनीयानि आदर्शपत्राणि, प्रत्यूर्जता-सूचना, भोजनपञ्जिका च।',
        allergyBanner: 'गम्भीर-प्रत्यूर्जता (परिचयात्):',
        noAllergiesRecorded: 'अद्यापि कापि प्रत्यूर्जता न लिखिता।',
        allowedTitle: 'पथ्यम् (सेवनीयम्)',
        avoidTitle: 'अपथ्यम् (वर्जनीयम्)',
        moderateTitle: 'संयमितम् / सशर्तम्',
        addRuleTitle: 'नवीनः आहारनियमः योज्यताम्',
        category: 'वर्गः',
        item: 'आहारद्रव्यम् / नियमः',
        notes: 'मात्रा / समयः / कारणम्',
        templatesTitle: 'संपादनीयानि आदर्शपत्राणि',
        templatesNote: 'एतानि सामान्यमार्गदर्शनपत्राणि सन्ति — चिकित्सकेन सह परामृश्य संपाद्यताम्।',
        applyTemplate: 'पट्टे योज्यताम्',
        templateApplied: 'आदर्शद्रव्याणि योजितानि।',
        diaryTitle: 'भोजन-प्रतिक्रिया-पञ्जिका',
        mealTime: 'भोजनसमयः',
        reaction: 'भोजनोत्तरः अनुभवः / लक्षणम्',
        templates: {
          lowSodium: {
            title: 'अल्पलवणः / रक्तचाप-अनुकूलः',
            items: [
              ['allowed', 'प्रत्यग्राणि स्विन्नानि शाकानि', 'अल्पलवणम्; निम्बु जीरकं वा'],
              ['allowed', 'अखण्डधान्यानि (यवः, गोधूमः, तृणधान्यानि)', 'समबलप्रदानम्'],
              ['allowed', 'फलानि (कदलीफलम्, मधुकर्कटी, नारङ्गम्)', 'वृक्करोगे चिकित्सकः पृष्टव्यः'],
              ['moderate', 'अल्पस्नेहं दधि / नवनीतम्', 'सीमितमात्रा'],
              ['avoid', 'अतिलवणयुक्तं संधानितं (अचार) शुष्कभोजनं च', 'उच्चलवणम्'],
              ['avoid', 'प्रक्रियाकृतं त्वरितभोजनम्', 'गूढलवणम्']
            ]
          },
          lowSugar: {
            title: 'अल्पशर्करा / सन्तुलितः आहारः',
            items: [
              ['allowed', 'हरितशाकानि मुद्गादिदालानि च', 'सन्तुलितम्'],
              ['allowed', 'अङ्कुरितमुद्गः भर्जितचणकः', 'प्रत्यूर्जता परीक्ष्यताम्'],
              ['moderate', 'अखण्डफलानि मितरटिका च', 'रसापेक्षया फलं वरम्'],
              ['avoid', 'मधुरपेयानि मिष्टान्नानि मैदजभोजनं च', 'तीव्रशर्करावृद्धिः'],
              ['avoid', 'शर्करायुक्ताः फलरसाः', 'अतिरिक्तशर्करा']
            ]
          },
          nauseaSoft: {
            title: 'मृदुः / उत्क्लेश-अनुकूलः लघु आहारः',
            items: [
              ['allowed', 'उष्णः लघुः मुद्ग-कृसरः (खिचडी)', 'अल्पशः पुनः पुनः सेव्यः'],
              ['allowed', 'कदलीफलं स्विन्नम् आलुकं सेवफलं च', 'लघुपाक्यम्'],
              ['allowed', 'उष्णोदकं मन्दार्द्रकजलं वा (अल्पशः)', 'शनैः पातव्यम्'],
              ['moderate', 'लघु शाकयूषः', 'अल्पमसालायुक्तः'],
              ['avoid', 'तैलपक्वं गुरु कटु भोजनं च', 'उत्क्लेशं वर्धयेत्'],
              ['avoid', 'निराहारे तीव्रं कैफ़ीनपेयम्', 'आमाशयदाहसंभवः']
            ]
          },
          sattvik: {
            title: 'सात्त्विकः / वनस्पति-आधारितः',
            items: [
              ['allowed', 'गृहे सद्यः पक्वम् उष्णं भोजनम्', 'ऋतुसात्त्विकम्'],
              ['allowed', 'ऋतुफलानि हरितशाकानि मुद्गकृसरश्च', 'सुपाच्यम्'],
              ['allowed', 'उष्णोदकं वनौषधपेयं च', 'समस्तदिने'],
              ['moderate', 'गोघृतं प्राकृतिकगुडश्च', 'अल्पमात्रायाम्'],
              ['avoid', 'पर्युषितं पैकेटबद्धं भोजनं च', 'नूतनत्वाभावः'],
              ['avoid', 'रात्रौ विलम्बेन गुरु भोजनम्', 'पाचनबाधा']
            ]
          }
        }
      },

      records: {
        title: 'चिकित्सापत्र्यः, प्रयोगशाला-प्रतिवेदनानि च',
        sub: 'चित्राणि PDF च IndexedDB मध्ये सुरक्षितं स्थापयन्तु तथा हस्तलिखितपत्रीं स्पष्टरूपेण पठन्तु।',
        addRecordTitle: 'नवीनः अभिलेखः संरक्ष्यताम्',
        category: 'वर्गः',
        cats: {
          prescription: 'औषधपत्री',
          lab: 'रक्त / प्रयोगशालाप्रतिवेदनम्',
          imaging: 'एक्स-रे / स्कैन',
          discharge: 'विमोचनसारांशः',
          vaccine: 'टीकाकरण-अभिलेखः'
        },
        docTitle: 'शीर्षकम्',
        date: 'तिथिः',
        provider: 'चिकित्सकः / प्रयोगशाला',
        findings: 'मुख्यनिष्कर्षाः',
        tags: 'अङ्काः (अल्पविरामयुक्ताः)',
        attach: 'चित्रं PDF वा योज्यताम्',
        attachHint: 'स्थानिकसङ्ग्रहार्थं चित्राणि अत्रैव संकुचितानि भवन्ति।',
        viewFile: 'पश्यतु / आनयतु',
        vaultListTitle: 'संरक्षिताः अभिलेखाः',
        rxReaderTitle: 'सुस्पष्ट-पत्रीवाचकः (बृहदक्षरपत्रम्)',
        rxReaderSub: 'सक्रिय-औषधसूचीतः स्वतः बृहदक्षरयुक्तं स्पष्टं पत्रीसारांशं पश्यन्तु।',
        rxAddLine: 'औषधपंक्तिः योज्यताम्',
        rxCustomNotes: 'चिकित्सकस्य विशेषनिर्देशाः',
        rxPatientCopy: 'सक्रिय-पत्री-सारांशः'
      },

      visits: {
        title: 'चिकित्सकपरामर्शाः टीकाकरणं च',
        sub: 'परामर्श-इतिहासः, आगामी तिथिगणना, आगामीप्रश्नसूची, टीकाकरणलेखाश्च।',
        logVisitTitle: 'परामर्शः लिख्यताम्',
        date: 'तिथिः',
        doctor: 'चिकित्सकनाम',
        specialty: 'विशेषज्ञता',
        hospital: 'चिकित्सालयः',
        complaint: 'मुख्यकष्टम्',
        diagnosis: 'निदानं टिप्पण्यश्च',
        followUpDate: 'आगामी अनुसरणतिथिः',
        historyTitle: 'परामर्श-इतिहासः',
        questionsTitle: 'आगामि-चिकित्सक-परामर्शाय प्रश्नाः',
        questionPlaceholder: 'कश्चन प्रश्नः लक्षणं वा उत्पन्ने अत्र लिख्यताम्...',
        linkedTag: 'विषयः',
        vaccinesTitle: 'टीकाकरण-वार्षिकपरीक्षा-पञ्जिका',
        vaccineName: 'टीका / परीक्षानाम',
        dateGiven: 'दत्ता तिथिः',
        nextDue: 'आगामी तिथिः',
        provider: 'केंद्रम् / चिकित्सालयः',
        notes: 'टीकासङ्ख्या / टिप्पणी',
        noFollowUp: 'अनिर्दिष्टा तिथिः'
      },

      tools: {
        title: 'आपत्कालीनपत्रम्, A4 प्रतिवेदनं दत्तांशरक्षा च',
        sub: 'सद्यः ऑफ़लाइन आपत्कालीनपत्रं, मुद्रणयोग्यं A4 प्रतिवेदनं, गुप्ततालाबन्धः, JSON/CSV प्रतिलिपिः च।',
        emergencyTitle: 'ऑफ़लाइन आपत्कालीन-स्वास्थ्यपत्रम्',
        emergencyBadge: 'आपत्कालीन-स्वास्थ्यपत्रम्',
        bloodGroup: 'रक्तसमूहः',
        criticalAllergies: 'गम्भीर-प्रत्यूर्जता',
        conditions: 'दीर्घकालिकरोगाः',
        activeMeds: 'सक्रिय-औषधानि',
        primaryDoctor: 'प्रमुखचिकित्सकः',
        iceContact: 'आपत्कालीनसम्पर्कः (ICE)',
        noneRecorded: 'न लिखितम्',
        reportTitle: 'A4 चिकित्सक-परामर्श-सारांशः (PDF)',
        reportDesc: 'परिचयः, प्रत्यूर्जता, गत-30-दिनानां रक्तचाप-भारसारांशः, लक्षणावृत्तिः, सक्रिय-औषधानि, पथ्यापथ्यं, आगामी प्रश्नाश्च एकस्मिन् A4 पत्रे सज्जीकरोति।',
        backupTitle: 'प्रतिलिपिः पुनर्स्थापनं दत्तांशस्वामित्वं च',
        passphrasePrompt: 'अस्याः प्रतिलिपेः गुप्तीकरणाय कुञ्चिकावाक्यं लिखन्तु:',
        passphraseDecrypt: 'प्रतिलिपिम उद्घाटयितुं कुञ्चिकावाक्यं लिखन्तु:',
        vaultTitle: 'स्थानिक-गोपनीयता-तालाबन्धः (AES-256-GCM)',
        vaultDesc: 'इच्छया अस्य ब्राउज़र् कृते स्थानिककुञ्चिकया श्रीराधाकृष्ण आरोग्यम् रक्ष्यताम्।',
        vaultEnabled: 'तालाबन्धः सक्रियः अस्ति।',
        vaultDisabled: 'तालाबन्धः निष्क्रियः अस्ति।',
        enableVault: 'तालाबन्धः क्रियताम्',
        disableVault: 'तालाबन्धः निरस्यताम्',
        lockNow: 'अधुना बध्यताम्',
        unlockTitle: 'श्रीराधाकृष्ण आरोग्यम् तालाबद्धम् अस्ति',
        unlockPlaceholder: 'कुञ्चिकावाक्यं लिखन्तु',
        unlockBtn: 'उद्घाट्यताम्',
        wrongPassphrase: 'अशुद्धं कुञ्चिकावाक्यम्। पुनः प्रयत्यताम्।',
        vaultMinLen: 'कुञ्चिकावाक्ये न्यूनातिन्यूनं 4 अक्षराणि स्युः।',
        importOk: 'प्रतिलिपिः सफला।',
        importFail: 'प्रतिलिपिः न आगता। सञ्चिका कुञ्चिका वा परीक्ष्यताम्।',
        exportOk: 'प्रतिलिपिः अवतारिता।'
      },

      print: {
        title: 'चिकित्सक-परामर्श-सारांशः — श्रीराधाकृष्ण आरोग्यम्',
        generated: 'स्थानिकनिर्माणतिथिः',
        allergies: 'गम्भीर-प्रत्यूर्जता',
        vitalsSummary: 'जीवनसङ्केतसारांशः (गत-30-दिनानि)',
        bpAvg: 'औसत-रक्तचापः',
        wtLatest: 'नवीनभारः / BMI',
        recentBp: 'नवीन-रक्तचापमापनानि',
        symptoms: 'नवीनलक्षणानि (गत-30-दिनानि)',
        meds: 'सक्रिय-औषधसूची',
        diet: 'पथ्यापथ्य-नियमाः',
        allowed: 'पथ्यम् (सेवनीयम्)',
        avoid: 'अपथ्यम् (वर्जनीयम्)',
        followUp: 'आगामी अनुसरणं प्रश्नाश्च',
        footerLeft: 'श्रीराधाकृष्ण आरोग्यम् — श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स इत्यस्य उपक्रमः',
        footerRight: 'केवलं व्यवस्थित-अभिलेखः; चिकित्सकेन परीक्ष्यताम्।'
      }
    }
  };

  const WEEKDAYS = {
    en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    hi: ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'],
    sa: ['रविवासरः', 'सोमवासरः', 'मङ्गलवासरः', 'बुधवासरः', 'गुरुवासरः', 'शुक्रवासरः', 'शनिवासरः']
  };

  const MONTHS = {
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    hi: ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्तूबर', 'नवंबर', 'दिसंबर'],
    sa: ['जनवरी', 'फ़रवरी', 'मार्च्', 'एप्रिल्', 'मई', 'जून्', 'जुलै', 'अगस्ट्', 'सितम्बरः', 'अक्तूबरः', 'नवम्बरः', 'दिसम्बरः']
  };

  function get(lang, path) {
    const parts = path.split('.');
    let cur = STRINGS[lang] || STRINGS.en;
    for (const p of parts) {
      if (cur && Object.prototype.hasOwnProperty.call(cur, p)) {
        cur = cur[p];
      } else {
        // Fallback to English if missing
        let fb = STRINGS.en;
        for (const q of parts) {
          fb = fb && fb[q];
        }
        return fb !== undefined ? fb : path;
      }
    }
    return cur;
  }

  function formatDate(isoDate, lang, includeWeekday = true) {
    if (!isoDate) return '';
    const d = new Date(isoDate.length === 10 ? `${isoDate}T12:00:00` : isoDate);
    if (Number.isNaN(d.getTime())) return isoDate;
    const w = (WEEKDAYS[lang] || WEEKDAYS.en)[d.getDay()];
    const m = (MONTHS[lang] || MONTHS.en)[d.getMonth()];
    const day = d.getDate();
    const yr = d.getFullYear();
    return includeWeekday ? `${w}, ${day} ${m} ${yr}` : `${day} ${m} ${yr}`;
  }

  return { STRINGS, get, formatDate, WEEKDAYS, MONTHS };
})();
