/*
 * Shriradhakrishnasharnam Informatics — Shriradhakrishna Software Ecosystem
 * Copyright (C) 2026 Shriradhakrishnasharnam Informatics
 *
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

window.SA = window.SA || {};

SA.DB = (() => {
  const DB_NAME = 'SRK_Aarogyam_DB';
  const DB_VERSION = 1;
  const STORES = [
    'profiles',
    'vitals',
    'symptoms',
    'medications',
    'adherence',
    'dietRules',
    'foodLogs',
    'records',
    'visits',
    'questions',
    'vaccines'
  ];

  let dbPromise = null;

  function uid(prefix = 'id') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  }

  function open() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        STORES.forEach((name) => {
          if (!db.objectStoreNames.contains(name)) {
            const store = db.createObjectStore(name, { keyPath: 'id' });
            if (name !== 'profiles') {
              store.createIndex('memberId', 'memberId', { unique: false });
            }
          }
        });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return dbPromise;
  }

  async function getAll(storeName) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async function getByMember(storeName, memberId) {
    if (!memberId) return [];
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const idx = tx.objectStore(storeName).index('memberId');
      const req = idx.getAll(memberId);
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async function put(storeName, item) {
    const db = await open();
    const record = { ...item, id: item.id || uid(storeName.slice(0, 3)) };
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).put(record);
      tx.oncomplete = () => resolve(record);
      tx.onerror = () => reject(tx.error);
    });
  }

  async function remove(storeName, id) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).delete(id);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }

  async function deleteMemberCascade(memberId) {
    const db = await open();
    const childStores = STORES.filter((s) => s !== 'profiles');
    for (const storeName of childStores) {
      const items = await getByMember(storeName, memberId);
      await new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, 'readwrite');
        const store = tx.objectStore(storeName);
        items.forEach((it) => store.delete(it.id));
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => reject(tx.error);
      });
    }
    await remove('profiles', memberId);
  }

  async function exportAll() {
    const data = {};
    for (const s of STORES) {
      data[s] = await getAll(s);
    }
    return {
      app: 'Shriradhakrishna Aarogyam',
      schemaVersion: 1,
      dbName: DB_NAME,
      exportedAt: new Date().toISOString(),
      data
    };
  }

  async function clearAll() {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORES, 'readwrite');
      STORES.forEach((s) => tx.objectStore(s).clear());
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }

  async function importAll(payload, replaceExisting = true) {
    const source = payload && payload.data ? payload.data : payload;
    if (!source || typeof source !== 'object' || Array.isArray(source)) {
      throw new Error('INVALID_BACKUP');
    }
    const hasRecognizedStore = STORES.some((s) => Array.isArray(source[s]));
    if (!hasRecognizedStore) {
      throw new Error('INVALID_BACKUP_SCHEMA');
    }
    if (replaceExisting) {
      await clearAll();
    }
    const db = await open();
    for (const s of STORES) {
      const rows = Array.isArray(source[s]) ? source[s] : [];
      if (rows.length === 0) continue;
      await new Promise((resolve, reject) => {
        const tx = db.transaction(s, 'readwrite');
        const store = tx.objectStore(s);
        rows.forEach((row) => {
          if (row && typeof row === 'object') {
            store.put({ ...row, id: row.id || uid(s.slice(0, 3)) });
          }
        });
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error || new Error('TX_ABORTED'));
      });
    }
    return true;
  }

  function daysAgoISO(n) {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return d.toISOString().slice(0, 10);
  }

  function daysAheadISO(n) {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return d.toISOString().slice(0, 10);
  }

  // Clearly synthetic sample dataset — ONLY loaded when user clicks "Load Demo Patient"
  async function loadDemoData() {
    const memberId = uid('demo');
    const today = daysAgoISO(0);

    await put('profiles', {
      id: memberId,
      name: 'Demo Patient (Sample Profile)',
      relation: 'self',
      dob: '1962-05-14',
      gender: 'female',
      bloodGroup: 'B+',
      heightCm: 158,
      allergies: 'Sulfa drugs, Peanuts',
      conditions: 'Mild Hypertension (sample), Acidity sensitivity',
      primaryDoctor: 'Dr. A. Sharma (Sample)',
      primaryDoctorPhone: '+91-90000-00001',
      iceName: 'Family Caregiver (Sample)',
      iceRelation: 'Son / Daughter',
      icePhone: '+91-90000-00002',
      isDemo: true
    });

    const bpSeries = [
      [25, 138, 86, 78, 'morning'],
      [21, 136, 85, 76, 'morning'],
      [18, 134, 84, 74, 'evening'],
      [14, 132, 82, 75, 'morning'],
      [11, 129, 82, 72, 'after_med'],
      [8, 131, 83, 74, 'morning'],
      [5, 128, 80, 72, 'resting'],
      [2, 126, 79, 71, 'morning'],
      [0, 124, 78, 70, 'morning']
    ];
    for (const [ago, sys, dia, pulse, ctx] of bpSeries) {
      await put('vitals', {
        id: uid('vit'), memberId, type: 'bp',
        date: daysAgoISO(ago), time: ctx === 'evening' ? '19:30' : '07:45',
        context: ctx, systolic: sys, diastolic: dia, pulse,
        arm: 'left', posture: 'seated', notes: ago === 0 ? 'Feeling rested' : ''
      });
    }

    const wtSeries = [
      [25, 68.4], [18, 67.9], [11, 67.5], [5, 67.1], [0, 66.8]
    ];
    for (const [ago, weight] of wtSeries) {
      await put('vitals', {
        id: uid('vit'), memberId, type: 'weight',
        date: daysAgoISO(ago), time: '07:30', context: 'fasting',
        weight, waist: 84, notes: ''
      });
    }

    await put('vitals', {
      id: uid('vit'), memberId, type: 'sugar',
      date: daysAgoISO(3), time: '07:20', context: 'fasting',
      sugar: 98, sugarType: 'fasting', notes: 'Routine home glucometer check'
    });
    await put('vitals', {
      id: uid('vit'), memberId, type: 'sugar',
      date: daysAgoISO(1), time: '14:30', context: 'post_meal',
      sugar: 134, sugarType: 'pp', notes: '2 hours after lunch'
    });
    await put('vitals', {
      id: uid('vit'), memberId, type: 'spo2',
      date: today, time: '08:00', context: 'resting',
      spo2: 98, notes: ''
    });
    await put('vitals', {
      id: uid('vit'), memberId, type: 'water',
      date: today, time: '11:00', context: 'resting',
      waterGlasses: 6, notes: 'Warm water in morning'
    });

    const symptoms = [
      { ago: 6, code: 'acidity', severity: 4, duration: '45 min', trigger: 'food', relief: 'Warm water & rest', notes: 'Mild after spicy lunch' },
      { ago: 3, code: 'nausea', severity: 5, duration: '30 min', trigger: 'medicine', relief: 'Small sip of ginger water', notes: 'Occurred 20 min after empty-stomach tablet — ask doctor' },
      { ago: 1, code: 'fatigue', severity: 3, duration: '2 hr', trigger: 'weather', relief: 'Short afternoon nap', notes: 'Warm humid afternoon' }
    ];
    for (const s of symptoms) {
      await put('symptoms', {
        id: uid('sym'), memberId, code: s.code, customName: '',
        date: daysAgoISO(s.ago), time: '10:30',
        severity: s.severity, duration: s.duration, trigger: s.trigger,
        relief: s.relief, notes: s.notes
      });
    }

    const m1 = await put('medications', {
      id: uid('med'), memberId,
      name: 'Amlodipine (Sample)', generic: 'Amlodipine Besylate',
      strength: '5 mg — 1 tablet', code: 'OD',
      slots: ['morning'], meal: 'after_meal',
      startDate: daysAgoISO(60), endDate: '',
      doctor: 'Dr. A. Sharma (Sample)', stock: 18, lowStockAt: 7,
      active: true, notes: 'Check BP weekly before visit'
    });
    const m2 = await put('medications', {
      id: uid('med'), memberId,
      name: 'Pantoprazole (Sample)', generic: 'Pantoprazole Sodium',
      strength: '40 mg — 1 capsule', code: 'AC',
      slots: ['morning'], meal: 'empty_stomach',
      startDate: daysAgoISO(20), endDate: daysAheadISO(10),
      doctor: 'Dr. A. Sharma (Sample)', stock: 5, lowStockAt: 7,
      active: true, notes: '30 minutes before breakfast'
    });
    const m3 = await put('medications', {
      id: uid('med'), memberId,
      name: 'Calcium + Vitamin D3 (Sample)', generic: 'Calcium Carbonate + Cholecalciferol',
      strength: '500 mg — 1 tablet', code: 'PC',
      slots: ['night'], meal: 'after_meal',
      startDate: daysAgoISO(90), endDate: '',
      doctor: 'Dr. A. Sharma (Sample)', stock: 24, lowStockAt: 7,
      active: true, notes: 'With warm water after dinner'
    });

    await put('adherence', {
      id: uid('adh'), memberId, medId: m1.id, date: today, slot: 'morning', status: 'taken', ts: new Date().toISOString()
    });
    await put('adherence', {
      id: uid('adh'), memberId, medId: m2.id, date: today, slot: 'morning', status: 'taken', ts: new Date().toISOString()
    });

    const dietItems = [
      ['allowed', 'Warm moong dal khichdi & light vegetable soup', 'Easy to digest; dinner or mild nausea days'],
      ['allowed', 'Seasonal fruits (banana, papaya, apple)', '1–2 servings mid-morning'],
      ['allowed', 'Home-cooked low-salt vegetables & oats', 'Measure oil & salt'],
      ['moderate', 'Dairy / curd (fresh, non-sour)', 'Prefer daytime; observe acidity'],
      ['avoid', 'Pickles, papad, packaged chips & high-salt snacks', 'High sodium may raise BP'],
      ['avoid', 'Deep-fried & very spicy late-night food', 'Triggers acidity and nausea'],
      ['avoid', 'Peanuts (Allergy Alert)', 'Listed allergy in profile']
    ];
    for (const [cat, item, notes] of dietItems) {
      await put('dietRules', { id: uid('die'), memberId, category: cat, item, notes });
    }

    await put('visits', {
      id: uid('vis'), memberId,
      date: daysAgoISO(14), doctor: 'Dr. A. Sharma (Sample)',
      specialty: 'General Physician', hospital: 'City Clinic (Sample)',
      complaint: 'Routine BP check & mild morning acidity',
      diagnosis: 'BP improving; continue home log', followUpDate: daysAheadISO(16)
    });

    await put('questions', {
      id: uid('que'), memberId,
      text: 'I noticed mild nausea 20 min after the morning tablet — should I adjust meal timing?',
      linkedTag: 'nausea', done: false, createdAt: daysAgoISO(3)
    });
    await put('questions', {
      id: uid('que'), memberId,
      text: 'Is my current morning BP average acceptable to continue the same dose?',
      linkedTag: 'bp', done: false, createdAt: daysAgoISO(1)
    });

    await put('vaccines', {
      id: uid('vac'), memberId,
      name: 'Annual Influenza Vaccine (Sample)', date: daysAgoISO(120),
      nextDue: daysAheadISO(245), provider: 'City Clinic', notes: 'No side effects'
    });

    return memberId;
  }

  return {
    DB_NAME,
    STORES,
    uid,
    open,
    getAll,
    getByMember,
    put,
    remove,
    deleteMemberCascade,
    exportAll,
    importAll,
    clearAll,
    loadDemoData
  };
})();
