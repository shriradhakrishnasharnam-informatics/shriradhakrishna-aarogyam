/*
 * Shriradhakrishnasharnam Informatics — Shriradhakrishna Software Ecosystem
 * Copyright (C) 2026 B. R. Shriradhakrishnasharnam & Shriradhakrishnasharnam Informatics
 *
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

window.SA = window.SA || {};

SA.Modules = (() => {
  const esc = (str) => String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  const todayISO = () => {
    const d = new Date();
    const off = d.getTimezoneOffset();
    return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10);
  };

  const nowTime = () => {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  function calcAge(dob) {
    if (!dob) return '';
    const d = new Date(dob + 'T12:00:00');
    if (Number.isNaN(d.getTime())) return '';
    const now = new Date();
    let age = now.getFullYear() - d.getFullYear();
    const m = now.getMonth() - d.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < d.getDate())) age -= 1;
    return age >= 0 ? age : '';
  }

  function calcBMI(weightKg, heightCm) {
    const w = Number(weightKg);
    const h = Number(heightCm) / 100;
    if (!(w > 0 && h > 0.3)) return null;
    return Math.round((w / (h * h)) * 10) / 10;
  }

  function bmiCategory(bmi, t) {
    if (bmi == null) return '';
    if (bmi < 18.5) return t('vitals.bmiCats.under');
    if (bmi < 25) return t('vitals.bmiCats.typical');
    if (bmi < 30) return t('vitals.bmiCats.over');
    return t('vitals.bmiCats.high');
  }

  function daysDiffFromToday(isoDate) {
    if (!isoDate) return null;
    const target = new Date(isoDate + 'T12:00:00');
    const now = new Date(todayISO() + 'T12:00:00');
    if (Number.isNaN(target.getTime())) return null;
    return Math.round((target.getTime() - now.getTime()) / 86400000);
  }

  function filterByRange(items, range) {
    if (range === 'all') return items;
    const days = Number(range) || 30;
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    const cutoffISO = cutoff.toISOString().slice(0, 10);
    return items.filter((it) => (it.date || '') >= cutoffISO);
  }

  function sortNewest(items) {
    return [...items].sort((a, b) =>
      ((b.date || '') + 'T' + (b.time || '00:00')).localeCompare((a.date || '') + 'T' + (a.time || '00:00'))
    );
  }

  function getTodayDoses(medications, adherence) {
    const today = todayISO();
    const active = medications.filter((m) => m.active !== false);
    const doses = [];
    active.forEach((m) => {
      if (m.endDate && m.endDate < today) return;
      const slots = Array.isArray(m.slots) && m.slots.length ? m.slots : ['morning'];
      slots.forEach((slot) => {
        const log = adherence.find((a) => a.medId === m.id && a.date === today && a.slot === slot);
        doses.push({
          med: m,
          slot,
          status: log ? log.status : 'pending',
          logId: log ? log.id : null
        });
      });
    });
    const order = { morning: 0, afternoon: 1, evening: 2, night: 3 };
    doses.sort((a, b) => (order[a.slot] ?? 9) - (order[b.slot] ?? 9));
    return doses;
  }

  function renderWelcomeEmpty(t) {
    return `
      <div class="empty-state" style="padding:2.6rem 1.2rem;margin-top:0.5rem">
        <div class="empty-state-icon">🩺</div>
        <h2 style="font-size:1.35rem;color:var(--text);margin-bottom:0.5rem">${esc(t('welcomeTitle'))}</h2>
        <p>${esc(t('welcomeDesc'))}</p>
        <div class="row" style="justify-content:center;gap:0.7rem">
          <button type="button" class="btn btn-primary" data-action="open-add-profile">➕ ${esc(t('createFirstProfile'))}</button>
          <button type="button" class="btn btn-teal" data-action="load-demo">📊 ${esc(t('loadDemo'))}</button>
        </div>
        <p class="notice-box disclaimer" style="margin:1.3rem auto 0;max-width:680px;text-align:left">${esc(t('disclaimerShort'))}</p>
      </div>`;
  }

  function renderEmergencyCardMarkup(profile, medications, t) {
    const activeMeds = medications.filter((m) => m.active !== false);
    const age = calcAge(profile.dob);
    const allergies = (profile.allergies || '').trim();
    return `
      <div class="emergency-card-view">
        <div class="emergency-banner">
          <div>
            <div style="font-size:0.78rem;font-weight:800;letter-spacing:0.06em;opacity:0.95">⚠ ${esc(t('tools.emergencyBadge'))}</div>
            <h2 style="font-size:1.55rem;color:#FFFFFF;margin-top:0.15rem">${esc(profile.name)}</h2>
            <div style="font-size:0.9rem;opacity:0.95">
              ${age !== '' ? `${esc(t('profile.age'))}: ${age} ${esc(t('profile.years'))}` : ''}
              ${profile.relation ? ` · ${esc(t('profile.relations.' + profile.relation))}` : ''}
              ${profile.gender && profile.gender !== 'unspecified' ? ` · ${esc(t('profile.genders.' + profile.gender))}` : ''}
            </div>
          </div>
          <div class="blood-group-box" aria-label="${esc(t('tools.bloodGroup'))}">
            ${esc(profile.bloodGroup || '—')}
          </div>
        </div>
        <div class="emergency-body">
          <div class="notice-box alert-danger">
            <strong>⚠ ${esc(t('tools.criticalAllergies'))}:</strong>
            <span style="font-size:1.05rem;font-weight:800"> ${esc(allergies || t('tools.noneRecorded'))}</span>
          </div>
          <div class="grid-2">
            <div class="card" style="padding:0.8rem">
              <div class="kpi-label">${esc(t('tools.conditions'))}</div>
              <div style="font-weight:700;margin-top:0.2rem">${esc(profile.conditions || t('tools.noneRecorded'))}</div>
            </div>
            <div class="card" style="padding:0.8rem">
              <div class="kpi-label">${esc(t('tools.primaryDoctor'))}</div>
              <div style="font-weight:700;margin-top:0.2rem">${esc(profile.primaryDoctor || t('tools.noneRecorded'))}</div>
              ${profile.primaryDoctorPhone ? `<a class="num" href="tel:${esc(profile.primaryDoctorPhone)}" style="font-weight:700">📞 ${esc(profile.primaryDoctorPhone)}</a>` : ''}
            </div>
          </div>
          <div class="card" style="padding:0.8rem">
            <div class="kpi-label" style="margin-bottom:0.4rem">💊 ${esc(t('tools.activeMeds'))} (${activeMeds.length})</div>
            ${activeMeds.length === 0 ? `<div class="kpi-meta">${esc(t('tools.noneRecorded'))}</div>` : `
              <ul style="margin:0;padding-left:1.15rem;display:flex;flex-direction:column;gap:0.28rem">
                ${activeMeds.map((m) => `
                  <li>
                    <strong>${esc(m.name)}</strong> ${esc(m.strength || '')}
                    ${m.code ? `— <span class="num">${esc(m.code)}</span> (${esc(t('meds.codes.' + m.code))})` : ''}
                    ${m.meal ? `· ${esc(t('meds.meals.' + m.meal))}` : ''}
                  </li>`).join('')}
              </ul>`}
          </div>
          <div class="card card-accent-danger" style="padding:0.8rem">
            <div class="kpi-label">🚨 ${esc(t('tools.iceContact'))}</div>
            <div class="row-between" style="margin-top:0.25rem">
              <div>
                <div style="font-size:1.05rem;font-weight:800">${esc(profile.iceName || t('tools.noneRecorded'))}</div>
                ${profile.iceRelation ? `<div class="kpi-meta">${esc(profile.iceRelation)}</div>` : ''}
              </div>
              ${profile.icePhone ? `<a class="btn btn-danger num" href="tel:${esc(profile.icePhone)}">📞 ${esc(profile.icePhone)}</a>` : ''}
            </div>
          </div>
        </div>
      </div>`;
  }

  /* ============================================================
     TAB 1: HEALTH OVERVIEW DASHBOARD
     ============================================================ */
  function renderOverview(ctx) {
    const { profile, data, lang, t, fmtDate } = ctx;
    if (!profile) return renderWelcomeEmpty(t);

    const bpList = sortNewest(data.vitals.filter((v) => v.type === 'bp'));
    const latestBp = bpList[0];
    const wtList = sortNewest(data.vitals.filter((v) => v.type === 'weight'));
    const latestWt = wtList[0];
    const bmi = latestWt ? calcBMI(latestWt.weight, profile.heightCm) : null;

    const doses = getTodayDoses(data.medications, data.adherence);
    const takenCount = doses.filter((d) => d.status === 'taken').length;
    const pct = doses.length ? Math.round((takenCount / doses.length) * 100) : 0;

    const last7Sym = sortNewest(filterByRange(data.symptoms, 7));
    const lowStockMeds = data.medications.filter(
      (m) => m.active !== false && m.stock !== '' && m.stock != null && Number(m.stock) <= Number(m.lowStockAt ?? 7)
    );
    const upcomingVisits = data.visits
      .filter((v) => v.followUpDate)
      .map((v) => ({ ...v, diff: daysDiffFromToday(v.followUpDate) }))
      .filter((v) => v.diff != null && v.diff >= -14)
      .sort((a, b) => a.diff - b.diff);

    return `
      <div class="section-header">
        <div>
          <h1 class="section-title">${esc(t('overview.title'))}</h1>
          <p class="section-sub">${esc(t('overview.sub'))} <strong>${esc(profile.name)}</strong> · ${esc(fmtDate(todayISO(), lang, true))}</p>
        </div>
        <div class="row">
          <button type="button" class="btn btn-danger" data-action="open-emergency">🚨 ${esc(t('overview.openCard'))}</button>
          <button type="button" class="btn" data-action="print-report">🖨 ${esc(t('printA4'))}</button>
        </div>
      </div>

      ${(profile.allergies || '').trim() ? `
        <div class="notice-box alert-danger" style="margin-bottom:1rem">
          <strong>⚠ ${esc(t('diet.allergyBanner'))}</strong> ${esc(profile.allergies)}
        </div>` : ''}

      <div class="grid-4" style="margin-bottom:1rem">
        <div class="card card-accent-brand kpi-card">
          <div class="kpi-label">♥ ${esc(t('overview.latestBp'))}</div>
          ${latestBp ? `
            <div class="kpi-value">${esc(latestBp.systolic)}/${esc(latestBp.diastolic)} <span class="kpi-unit">mmHg</span></div>
            <div class="kpi-meta num">${latestBp.pulse ? `${esc(t('vitals.pulse'))}: ${esc(latestBp.pulse)} · ` : ''}${esc(fmtDate(latestBp.date, lang, false))} ${esc(latestBp.time || '')}</div>
          ` : `<div class="kpi-value" style="color:var(--text-soft)">—</div><div class="kpi-meta">${esc(t('noDataYet'))}</div>`}
        </div>

        <div class="card card-accent-teal kpi-card">
          <div class="kpi-label">⚖ ${esc(t('overview.latestWeight'))}</div>
          ${latestWt ? `
            <div class="kpi-value">${esc(latestWt.weight)} <span class="kpi-unit">kg</span></div>
            <div class="kpi-meta num">
              ${bmi != null ? `${esc(t('overview.bmiLabel'))}: <strong>${bmi}</strong> (${esc(bmiCategory(bmi, t))})` : esc(t('overview.addHeightHint'))}
            </div>
          ` : `<div class="kpi-value" style="color:var(--text-soft)">—</div><div class="kpi-meta">${esc(t('noDataYet'))}</div>`}
        </div>

        <div class="card card-accent-ok kpi-card">
          <div class="kpi-label">💊 ${esc(t('overview.todayMeds'))}</div>
          <div class="kpi-value">${takenCount} / ${doses.length} <span class="kpi-unit">${esc(t('overview.takenOf'))}</span></div>
          <div class="progress-track" aria-label="${pct}%"><div class="progress-fill" style="width:${pct}%"></div></div>
          <div class="kpi-meta">${doses.length > 0 && takenCount === doses.length ? `✓ ${esc(t('overview.allDoneToday'))}` : `${pct}%`}</div>
        </div>

        <div class="card card-accent-warn kpi-card">
          <div class="kpi-label">📝 ${esc(t('overview.recentSymptoms'))}</div>
          <div class="kpi-value">${last7Sym.length}</div>
          <div class="kpi-meta">
            ${last7Sym.length > 0
              ? last7Sym.slice(0, 2).map((s) => esc(s.customName || t('symptoms.chips.' + s.code))).join(', ')
              : esc(t('noDataYet'))}
          </div>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:1rem">
        <div class="card">
          <div class="card-title">
            <span>💊 ${esc(t('meds.checklistTitle'))}</span>
            <button type="button" class="btn btn-sm" data-action="goto-tab" data-tab="meds">${esc(t('tabs.meds'))} →</button>
          </div>
          ${doses.length === 0 ? `<p class="kpi-meta">${esc(t('meds.speechEmpty'))}</p>` : `
            <div class="item-list">
              ${doses.map((d) => `
                <div class="list-row">
                  <div>
                    <strong>${esc(d.med.name)}</strong> <span class="kpi-meta">${esc(d.med.strength || '')}</span>
                    <div class="kpi-meta">${esc(t('meds.slotNames.' + d.slot))} · ${esc(t('meds.meals.' + d.med.meal))}</div>
                  </div>
                  <div class="row">
                    <button type="button" class="btn btn-sm btn-ok ${d.status === 'taken' ? 'active' : ''}" data-action="mark-dose" data-med-id="${esc(d.med.id)}" data-slot="${esc(d.slot)}" data-status="taken">✓ ${esc(t('meds.taken'))}</button>
                    <button type="button" class="btn btn-sm btn-danger ${d.status === 'skipped' ? 'active' : ''}" data-action="mark-dose" data-med-id="${esc(d.med.id)}" data-slot="${esc(d.slot)}" data-status="skipped">✕</button>
                  </div>
                </div>`).join('')}
            </div>`}
        </div>

        <div class="card">
          <div class="card-title">
            <span>🔔 ${esc(t('overview.alertsTitle'))}</span>
            <button type="button" class="btn btn-sm" data-action="goto-tab" data-tab="visits">${esc(t('tabs.visits'))} →</button>
          </div>
          ${upcomingVisits.length === 0 && lowStockMeds.length === 0 ? `<p class="kpi-meta">${esc(t('overview.noFollowUps'))}</p>` : `
            <div class="item-list">
              ${upcomingVisits.map((v) => {
                const badgeCls = v.diff < 0 ? 'badge-danger' : v.diff <= 3 ? 'badge-warn' : 'badge-teal';
                const label = v.diff < 0
                  ? `${t('overview.overdue')} ${Math.abs(v.diff)} ${t('overview.days')}`
                  : v.diff === 0 ? t('overview.dueToday') : `${t('overview.followUpIn')} ${v.diff} ${t('overview.days')}`;
                return `
                  <div class="list-row">
                    <div>
                      <strong>${esc(v.doctor)}</strong>
                      <div class="kpi-meta num">${esc(fmtDate(v.followUpDate, lang, false))}${v.hospital ? ` · ${esc(v.hospital)}` : ''}</div>
                    </div>
                    <span class="badge ${badgeCls}">${esc(label)}</span>
                  </div>`;
              }).join('')}
              ${lowStockMeds.map((m) => `
                <div class="list-row">
                  <div>
                    <strong>💊 ${esc(m.name)}</strong>
                    <div class="kpi-meta num">${esc(m.stock)} ${esc(t('meds.refillLeft'))}</div>
                  </div>
                  <span class="badge badge-warn">⚠ ${esc(t('overview.refillAlert'))}</span>
                </div>`).join('')}
            </div>`}
        </div>
      </div>

      <div class="card">
        <div class="card-title"><span>⚡ ${esc(t('overview.quickLogTitle'))}</span></div>
        <div class="chip-group">
          <button type="button" class="btn btn-primary" data-action="goto-tab" data-tab="vitals">♥ + ${esc(t('vitals.types.bp'))}</button>
          <button type="button" class="btn" data-action="goto-tab" data-tab="symptoms">📝 + ${esc(t('tabs.symptoms'))}</button>
          <button type="button" class="btn" data-action="goto-tab" data-tab="meds">💊 ${esc(t('tabs.meds'))}</button>
          <button type="button" class="btn" data-action="goto-tab" data-tab="diet">🥗 ${esc(t('tabs.diet'))}</button>
          <button type="button" class="btn" data-action="goto-tab" data-tab="records">📄 ${esc(t('tabs.records'))}</button>
          <button type="button" class="btn btn-teal" data-action="open-report-tab">🖨 ${esc(t('overview.openReport'))}</button>
        </div>
      </div>`;
  }

  /* ============================================================
     TAB 2: VITALS & BIOMETRICS TRACKER + SVG CHARTS
     ============================================================ */
  function renderVitals(ctx) {
    const { profile, data, ui, lang, t, fmtDate } = ctx;
    if (!profile) return renderWelcomeEmpty(t);

    const vType = ui.vitalFormType || 'bp';
    const range = ui.chartRange || '30';
    const ranged = filterByRange(data.vitals, range);
    const history = sortNewest(ui.vitalFilterType === 'all' || !ui.vitalFilterType
      ? data.vitals
      : data.vitals.filter((v) => v.type === ui.vitalFilterType));

    const chartFields = {
      bp: `
        <div class="field"><label for="v-sys">${esc(t('vitals.systolic'))} (mmHg)*</label><input id="v-sys" name="systolic" type="number" min="40" max="280" required placeholder="120" class="num"></div>
        <div class="field"><label for="v-dia">${esc(t('vitals.diastolic'))} (mmHg)*</label><input id="v-dia" name="diastolic" type="number" min="20" max="180" required placeholder="80" class="num"></div>
        <div class="field"><label for="v-pulse">${esc(t('vitals.pulse'))}</label><input id="v-pulse" name="pulse" type="number" min="25" max="240" placeholder="72" class="num"></div>
        <div class="field"><label for="v-arm">${esc(t('vitals.arm'))}</label><select id="v-arm" name="arm"><option value="left">${esc(t('vitals.arms.left'))}</option><option value="right">${esc(t('vitals.arms.right'))}</option></select></div>
        <div class="field field-full"><label for="v-posture">${esc(t('vitals.posture'))}</label><select id="v-posture" name="posture"><option value="seated">${esc(t('vitals.postures.seated'))}</option><option value="lying">${esc(t('vitals.postures.lying'))}</option></select></div>`,
      weight: `
        <div class="field"><label for="v-wt">${esc(t('vitals.weightKg'))}*</label><input id="v-wt" name="weight" type="number" step="0.1" min="1" max="350" required placeholder="65.0" class="num"></div>
        <div class="field"><label for="v-waist">${esc(t('vitals.waistCm'))}</label><input id="v-waist" name="waist" type="number" step="0.5" min="20" max="250" placeholder="82" class="num"></div>`,
      sugar: `
        <div class="field"><label for="v-sug">${esc(t('vitals.sugarVal'))}*</label><input id="v-sug" name="sugar" type="number" min="20" max="800" required placeholder="100" class="num"></div>
        <div class="field"><label for="v-st">${esc(t('vitals.sugarType'))}</label><select id="v-st" name="sugarType"><option value="fasting">${esc(t('vitals.sugarTypes.fasting'))}</option><option value="pp">${esc(t('vitals.sugarTypes.pp'))}</option><option value="random">${esc(t('vitals.sugarTypes.random'))}</option></select></div>`,
      spo2: `<div class="field field-full"><label for="v-spo2">${esc(t('vitals.spo2Val'))}*</label><input id="v-spo2" name="spo2" type="number" min="50" max="100" required placeholder="98" class="num"></div>`,
      temp: `
        <div class="field"><label for="v-temp">${esc(t('vitals.tempVal'))}*</label><input id="v-temp" name="temp" type="number" step="0.1" min="30" max="115" required placeholder="98.6" class="num"></div>
        <div class="field"><label for="v-tunit">${esc(t('vitals.tempUnit'))}</label><select id="v-tunit" name="tempUnit"><option value="F">°F</option><option value="C">°C</option></select></div>`,
      water: `<div class="field field-full"><label for="v-water">${esc(t('vitals.waterVal'))}*</label><input id="v-water" name="waterGlasses" type="number" min="1" max="30" required placeholder="8" class="num"></div>`
    };

    const formatVitalSummary = (v) => {
      if (v.type === 'bp') return `<strong>${esc(v.systolic)}/${esc(v.diastolic)}</strong> mmHg${v.pulse ? ` · ${esc(v.pulse)} bpm` : ''} <span class="kpi-meta">(${esc(t('vitals.arms.' + (v.arm || 'left')))}, ${esc(t('vitals.postures.' + (v.posture || 'seated')))})</span>`;
      if (v.type === 'weight') {
        const bmi = calcBMI(v.weight, profile.heightCm);
        return `<strong>${esc(v.weight)}</strong> kg${v.waist ? ` · ${esc(v.waist)} cm` : ''}${bmi != null ? ` · <span class="badge badge-teal">BMI ${bmi}</span>` : ''}`;
      }
      if (v.type === 'sugar') return `<strong>${esc(v.sugar)}</strong> mg/dL <span class="kpi-meta">(${esc(t('vitals.sugarTypes.' + (v.sugarType || 'fasting')))})</span>`;
      if (v.type === 'spo2') return `<strong>${esc(v.spo2)}</strong>% SpO2`;
      if (v.type === 'temp') return `<strong>${esc(v.temp)}</strong> °${esc(v.tempUnit || 'F')}`;
      if (v.type === 'water') return `<strong>${esc(v.waterGlasses)}</strong> ${esc(t('glassesWord'))} (${Math.round(Number(v.waterGlasses || 0) * 250)} ml)`;
      return '';
    };

    return `
      <div class="section-header">
        <div>
          <h1 class="section-title">${esc(t('vitals.title'))}</h1>
          <p class="section-sub">${esc(t('vitals.sub'))}</p>
        </div>
        <button type="button" class="btn" data-action="export-csv">⬇ ${esc(t('exportCsv'))}</button>
      </div>

      <div class="split-layout">
        <div class="card">
          <div class="card-title"><span>${esc(t('vitals.logTitle'))}</span></div>
          <form id="vital-form" class="form-grid">
            <div class="field field-full">
              <label for="v-type">${esc(t('vitals.type'))}</label>
              <select id="v-type" name="type" data-action="change-vital-type">
                ${Object.keys(t('vitals.types')).map((k) => `<option value="${k}" ${vType === k ? 'selected' : ''}>${esc(t('vitals.types.' + k))}</option>`).join('')}
              </select>
            </div>
            <div class="field"><label for="v-date">${esc(t('vitals.date'))}</label><input id="v-date" name="date" type="date" value="${todayISO()}" required class="num"></div>
            <div class="field"><label for="v-time">${esc(t('vitals.time'))}</label><input id="v-time" name="time" type="time" value="${nowTime()}" class="num"></div>
            <div class="field field-full">
              <label for="v-ctx">${esc(t('vitals.context'))}</label>
              <select id="v-ctx" name="context">
                ${Object.keys(t('vitals.contexts')).map((k) => `<option value="${k}">${esc(t('vitals.contexts.' + k))}</option>`).join('')}
              </select>
            </div>
            ${chartFields[vType] || chartFields.bp}
            <div class="field field-full"><label for="v-notes">${esc(t('vitals.notes'))}</label><textarea id="v-notes" name="notes" rows="2"></textarea></div>
            <div class="field field-full"><button type="submit" class="btn btn-primary btn-block">✓ ${esc(t('save'))}</button></div>
          </form>
        </div>

        <div class="stack">
          <div class="card">
            <div class="row-between" style="margin-bottom:0.65rem">
              <h2 class="card-title" style="margin:0">${esc(t('charts.bpTitle'))}</h2>
              <div class="chip-group">
                ${['7', '30', '90', 'all'].map((r) => `
                  <button type="button" class="chip ${range === r ? 'selected' : ''}" data-action="set-chart-range" data-range="${r}">${esc(t('charts.range' + (r === 'all' ? 'All' : r)))}</button>`).join('')}
              </div>
            </div>
            ${SA.Charts.renderBPChart(ranged, lang, t)}
            <p class="notice-box info" style="margin-top:0.65rem">${esc(t('vitals.refEducational'))}</p>
          </div>

          <div class="grid-2">
            <div class="card">
              <h2 class="card-title">${esc(t('charts.weightTitle'))}</h2>
              ${SA.Charts.renderSingleLineChart(ranged, 'weight', 'weight', 'kg', 'var(--chart-wt)', t('charts.noWtData'), t('charts.weightTitle'), lang)}
            </div>
            <div class="card">
              <h2 class="card-title">${esc(t('charts.sugarTitle'))}</h2>
              ${SA.Charts.renderSingleLineChart(ranged, 'sugar', 'sugar', 'mg/dL', 'var(--chart-sugar)', t('charts.noSugarData'), t('charts.sugarTitle'), lang)}
            </div>
          </div>
        </div>
      </div>

      <div class="card" style="margin-top:1rem">
        <div class="row-between" style="margin-bottom:0.65rem">
          <h2 class="card-title" style="margin:0">${esc(t('vitals.historyTitle'))} (${history.length})</h2>
          <div class="chip-group">
            <button type="button" class="chip ${!ui.vitalFilterType || ui.vitalFilterType === 'all' ? 'selected' : ''}" data-action="filter-vital-type" data-vtype="all">${esc(t('all'))}</button>
            ${Object.keys(t('vitals.types')).map((k) => `
              <button type="button" class="chip ${ui.vitalFilterType === k ? 'selected' : ''}" data-action="filter-vital-type" data-vtype="${k}">${esc(t('vitals.types.' + k))}</button>`).join('')}
          </div>
        </div>
        ${history.length === 0 ? `<p class="kpi-meta">${esc(t('noDataYet'))}</p>` : `
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${esc(t('vitals.date'))}</th>
                  <th>${esc(t('vitals.type'))}</th>
                  <th>${esc(t('valueCol'))}</th>
                  <th>${esc(t('vitals.context'))}</th>
                  <th>${esc(t('vitals.notes'))}</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                ${history.map((v) => `
                  <tr>
                    <td class="num">${esc(fmtDate(v.date, lang, false))}<br><span class="kpi-meta">${esc(v.time || '')}</span></td>
                    <td><span class="badge">${esc(t('vitals.types.' + v.type))}</span></td>
                    <td class="num">${formatVitalSummary(v)}</td>
                    <td>${esc(t('vitals.contexts.' + (v.context || 'resting')))}</td>
                    <td>${esc(v.notes || '—')}</td>
                    <td><button type="button" class="btn btn-sm btn-danger" data-action="delete-item" data-store="vitals" data-id="${esc(v.id)}" aria-label="${esc(t('delete'))}">✕</button></td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>`}
      </div>`;
  }

  /* ============================================================
     TAB 3: SYMPTOM & SIDE-EFFECT JOURNAL
     ============================================================ */
  function renderSymptoms(ctx) {
    const { profile, data, ui, lang, t, fmtDate } = ctx;
    if (!profile) return renderWelcomeEmpty(t);

    const selChip = ui.symptomChip || 'nausea';
    const sevVal = Number(ui.symptomSeverity || 5);
    const filterCode = ui.symptomFilterCode || 'all';
    const filterTrig = ui.symptomFilterTrigger || 'all';

    let list = sortNewest(data.symptoms);
    if (filterCode !== 'all') list = list.filter((s) => s.code === filterCode);
    if (filterTrig !== 'all') list = list.filter((s) => s.trigger === filterTrig);

    // Frequency counts across all entries
    const counts = {};
    data.symptoms.forEach((s) => {
      const k = s.customName || t('symptoms.chips.' + s.code);
      counts[k] = (counts[k] || 0) + 1;
    });
    const sortedCounts = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const maxCount = sortedCounts.length ? sortedCounts[0][1] : 1;

    const sevLabel = sevVal <= 3 ? t('symptoms.sevMild') : sevVal <= 6 ? t('symptoms.sevModerate') : t('symptoms.sevSevere');
    const sevCls = sevVal <= 3 ? 'filled-low' : sevVal <= 6 ? 'filled-mid' : 'filled-high';

    return `
      <div class="section-header">
        <div>
          <h1 class="section-title">${esc(t('symptoms.title'))}</h1>
          <p class="section-sub">${esc(t('symptoms.sub'))}</p>
        </div>
      </div>

      <div class="split-layout">
        <div class="card">
          <div class="card-title"><span>${esc(t('symptoms.logTitle'))}</span></div>
          <div style="margin-bottom:0.75rem">
            <div class="kpi-label" style="margin-bottom:0.4rem">${esc(t('symptoms.quickChips'))}</div>
            <div class="chip-group">
              ${Object.keys(t('symptoms.chips')).map((k) => `
                <button type="button" class="chip ${selChip === k ? 'selected' : ''}" data-action="pick-symptom" data-code="${k}">${esc(t('symptoms.chips.' + k))}</button>`).join('')}
              <button type="button" class="chip ${selChip === 'custom' ? 'selected' : ''}" data-action="pick-symptom" data-code="custom">+ ${esc(t('symptoms.customLabel'))}</button>
            </div>
          </div>

          <form id="symptom-form" class="form-grid">
            <input type="hidden" name="code" value="${esc(selChip)}">
            ${selChip === 'custom' ? `<div class="field field-full"><label for="s-custom">${esc(t('symptoms.customLabel'))}*</label><input id="s-custom" name="customName" required></div>` : ''}
            <div class="field"><label for="s-date">${esc(t('vitals.date'))}</label><input id="s-date" name="date" type="date" value="${todayISO()}" required class="num"></div>
            <div class="field"><label for="s-time">${esc(t('vitals.time'))}</label><input id="s-time" name="time" type="time" value="${nowTime()}" class="num"></div>
            <div class="field field-full">
              <label for="s-sev">${esc(t('symptoms.severity'))}: <strong id="sev-readout" class="num">${sevVal}/10 (${esc(sevLabel)})</strong></label>
              <div class="severity-wrap">
                <input id="s-sev" name="severity" type="range" min="1" max="10" value="${sevVal}" data-action="update-sev-preview">
              </div>
              <div id="sev-bar" class="severity-bar">
                ${Array.from({ length: 10 }, (_, i) => `<span class="sev-seg ${i < sevVal ? sevCls : ''}"></span>`).join('')}
              </div>
            </div>
            <div class="field"><label for="s-dur">${esc(t('symptoms.duration'))}</label><input id="s-dur" name="duration" placeholder="30 min"></div>
            <div class="field">
              <label for="s-trig">${esc(t('symptoms.trigger'))}</label>
              <select id="s-trig" name="trigger">
                ${Object.keys(t('symptoms.triggers')).map((k) => `<option value="${k}">${esc(t('symptoms.triggers.' + k))}</option>`).join('')}
              </select>
            </div>
            <div class="field field-full"><label for="s-relief">${esc(t('symptoms.relief'))}</label><input id="s-relief" name="relief"></div>
            <div class="field field-full"><label for="s-notes">${esc(t('vitals.notes'))}</label><textarea id="s-notes" name="notes" rows="2"></textarea></div>
            <div class="field field-full"><button type="submit" class="btn btn-primary btn-block">✓ ${esc(t('save'))}</button></div>
          </form>
        </div>

        <div class="stack">
          <div class="card">
            <h2 class="card-title">${esc(t('symptoms.summaryTitle'))}</h2>
            ${sortedCounts.length === 0 ? `<p class="kpi-meta">${esc(t('noDataYet'))}</p>` : `
              <div class="item-list">
                ${sortedCounts.slice(0, 6).map(([name, cnt]) => `
                  <div>
                    <div class="row-between" style="font-size:0.86rem;font-weight:700">
                      <span>${esc(name)}</span>
                      <span class="num">${cnt}×</span>
                    </div>
                    <div class="progress-track"><div class="progress-fill" style="width:${Math.round((cnt / maxCount) * 100)}%;background:var(--brand)"></div></div>
                  </div>`).join('')}
              </div>`}
          </div>

          <div class="card">
            <div class="row-between" style="margin-bottom:0.65rem">
              <h2 class="card-title" style="margin:0">${esc(t('symptoms.timelineTitle'))} (${list.length})</h2>
              <div class="row">
                <select aria-label="${esc(t('filter'))}" data-action="filter-sym-code" class="member-select">
                  <option value="all">${esc(t('all'))}</option>
                  ${Object.keys(t('symptoms.chips')).map((k) => `<option value="${k}" ${filterCode === k ? 'selected' : ''}>${esc(t('symptoms.chips.' + k))}</option>`).join('')}
                </select>
                <select aria-label="${esc(t('symptoms.filterTrigger'))}" data-action="filter-sym-trig" class="member-select">
                  <option value="all">${esc(t('all'))}</option>
                  ${Object.keys(t('symptoms.triggers')).map((k) => `<option value="${k}" ${filterTrig === k ? 'selected' : ''}>${esc(t('symptoms.triggers.' + k))}</option>`).join('')}
                </select>
              </div>
            </div>
            ${list.length === 0 ? `<p class="kpi-meta">${esc(t('noDataYet'))}</p>` : `
              <div class="item-list">
                ${list.map((s) => {
                  const sev = Number(s.severity || 1);
                  const cls = sev <= 3 ? 'sev-low' : sev <= 6 ? 'sev-mid' : 'sev-high';
                  const badgeCls = sev <= 3 ? 'badge-ok' : sev <= 6 ? 'badge-warn' : 'badge-danger';
                  return `
                    <div class="timeline-item ${cls}">
                      <div class="row-between">
                        <div>
                          <strong>${esc(s.customName || t('symptoms.chips.' + s.code))}</strong>
                          <span class="badge ${badgeCls} num">${sev}/10</span>
                          <span class="badge">${esc(t('symptoms.triggers.' + (s.trigger || 'unknown')))}</span>
                        </div>
                        <button type="button" class="btn btn-sm btn-danger" data-action="delete-item" data-store="symptoms" data-id="${esc(s.id)}">✕</button>
                      </div>
                      <div class="kpi-meta num" style="margin-top:0.25rem">
                        ${esc(fmtDate(s.date, lang, true))} · ${esc(s.time || '')}${s.duration ? ` · ${esc(s.duration)}` : ''}
                      </div>
                      ${s.relief ? `<div style="font-size:0.86rem;margin-top:0.28rem"><strong>${esc(t('symptoms.relief'))}:</strong> ${esc(s.relief)}</div>` : ''}
                      ${s.notes ? `<div style="font-size:0.86rem;margin-top:0.18rem;color:var(--text-muted)">${esc(s.notes)}</div>` : ''}
                    </div>`;
                }).join('')}
              </div>`}
          </div>
        </div>
      </div>`;
  }

  /* ============================================================
     TAB 4: MEDICATIONS, ADHERENCE, REFILLS, VOICE & DECODER
     ============================================================ */
  function renderMeds(ctx) {
    const { profile, data, ui, lang, t, fmtDate } = ctx;
    if (!profile) return renderWelcomeEmpty(t);

    const doses = getTodayDoses(data.medications, data.adherence);
    const editMed = ui.editingMedId ? data.medications.find((m) => m.id === ui.editingMedId) : null;
    const recentAdh = [...data.adherence].sort((a, b) => (b.ts || '').localeCompare(a.ts || '')).slice(0, 12);
    const medMap = Object.fromEntries(data.medications.map((m) => [m.id, m]));
    const slots = editMed && Array.isArray(editMed.slots) ? editMed.slots : ['morning'];

    return `
      <div class="section-header">
        <div>
          <h1 class="section-title">${esc(t('meds.title'))}</h1>
          <p class="section-sub">${esc(t('meds.sub'))}</p>
        </div>
        <div class="row">
          <button type="button" class="btn btn-teal" data-action="speak-meds">🔊 ${esc(ui.speaking ? t('meds.stopSpeech') : t('meds.readAloud'))}</button>
        </div>
      </div>

      <div class="card" style="margin-bottom:1rem">
        <div class="card-title"><span>✓ ${esc(t('meds.checklistTitle'))} — ${esc(fmtDate(todayISO(), lang, true))}</span></div>
        ${doses.length === 0 ? `<p class="kpi-meta">${esc(t('meds.speechEmpty'))}</p>` : `
          <div class="item-list">
            ${doses.map((d) => `
              <div class="list-row">
                <div>
                  <span class="badge badge-brand">${esc(t('meds.slotNames.' + d.slot))}</span>
                  <strong style="margin-left:0.35rem">${esc(d.med.name)}</strong>
                  <span class="kpi-meta">${esc(d.med.strength || '')} · ${esc(t('meds.meals.' + d.med.meal))}</span>
                </div>
                <div class="row">
                  <button type="button" class="btn btn-sm btn-ok ${d.status === 'taken' ? 'active' : ''}" data-action="mark-dose" data-med-id="${esc(d.med.id)}" data-slot="${esc(d.slot)}" data-status="taken">✓ ${esc(t('meds.taken'))}</button>
                  <button type="button" class="btn btn-sm btn-warn ${d.status === 'delayed' ? 'active' : ''}" data-action="mark-dose" data-med-id="${esc(d.med.id)}" data-slot="${esc(d.slot)}" data-status="delayed">◔ ${esc(t('meds.delayed'))}</button>
                  <button type="button" class="btn btn-sm btn-danger ${d.status === 'skipped' ? 'active' : ''}" data-action="mark-dose" data-med-id="${esc(d.med.id)}" data-slot="${esc(d.slot)}" data-status="skipped">✕ ${esc(t('meds.skipped'))}</button>
                </div>
              </div>`).join('')}
          </div>`}
      </div>

      <div class="split-layout">
        <div class="card">
          <div class="card-title">
            <span>${esc(t('meds.addTitle'))}</span>
            ${editMed ? `<button type="button" class="btn btn-sm" data-action="cancel-edit-med">${esc(t('cancel'))}</button>` : ''}
          </div>
          <form id="med-form" class="form-grid">
            <input type="hidden" name="id" value="${esc(editMed ? editMed.id : '')}">
            <div class="field field-full"><label for="m-name">${esc(t('meds.name'))}*</label><input id="m-name" name="name" required value="${esc(editMed ? editMed.name : '')}"></div>
            <div class="field field-full"><label for="m-gen">${esc(t('meds.generic'))}</label><input id="m-gen" name="generic" value="${esc(editMed ? editMed.generic : '')}"></div>
            <div class="field"><label for="m-str">${esc(t('meds.strength'))}</label><input id="m-str" name="strength" placeholder="5 mg, 1 tablet" value="${esc(editMed ? editMed.strength : '')}"></div>
            <div class="field">
              <label for="m-code">${esc(t('meds.code'))}</label>
              <select id="m-code" name="code">
                ${Object.keys(t('meds.codes')).map((c) => `<option value="${c}" ${(editMed ? editMed.code : 'OD') === c ? 'selected' : ''}>${c} — ${esc(t('meds.codes.' + c))}</option>`).join('')}
              </select>
            </div>
            <div class="field field-full">
              <label>${esc(t('meds.slots'))}</label>
              <div class="checkbox-row">
                ${['morning', 'afternoon', 'evening', 'night'].map((sl) => `
                  <label class="check-pill">
                    <input type="checkbox" name="slots" value="${sl}" ${slots.includes(sl) ? 'checked' : ''}>
                    ${esc(t('meds.slotNames.' + sl))}
                  </label>`).join('')}
              </div>
            </div>
            <div class="field field-full">
              <label for="m-meal">${esc(t('meds.meal'))}</label>
              <select id="m-meal" name="meal">
                ${Object.keys(t('meds.meals')).map((k) => `<option value="${k}" ${(editMed ? editMed.meal : 'after_meal') === k ? 'selected' : ''}>${esc(t('meds.meals.' + k))}</option>`).join('')}
              </select>
            </div>
            <div class="field"><label for="m-start">${esc(t('meds.startDate'))}</label><input id="m-start" name="startDate" type="date" value="${esc(editMed ? editMed.startDate : todayISO())}" class="num"></div>
            <div class="field"><label for="m-end">${esc(t('meds.endDate'))}</label><input id="m-end" name="endDate" type="date" value="${esc(editMed ? editMed.endDate : '')}" class="num"></div>
            <div class="field"><label for="m-stock">${esc(t('meds.stock'))}</label><input id="m-stock" name="stock" type="number" min="0" value="${esc(editMed && editMed.stock !== '' ? editMed.stock : 30)}" class="num"></div>
            <div class="field"><label for="m-low">${esc(t('meds.lowStockAt'))}</label><input id="m-low" name="lowStockAt" type="number" min="0" value="${esc(editMed && editMed.lowStockAt !== '' ? editMed.lowStockAt : 7)}" class="num"></div>
            <div class="field field-full"><label for="m-doc">${esc(t('meds.doctor'))}</label><input id="m-doc" name="doctor" value="${esc(editMed ? editMed.doctor : '')}"></div>
            <div class="field field-full"><label for="m-notes">${esc(t('vitals.notes'))}</label><textarea id="m-notes" name="notes" rows="2">${esc(editMed ? editMed.notes : '')}</textarea></div>
            <div class="field field-full"><button type="submit" class="btn btn-primary btn-block">✓ ${esc(t('save'))}</button></div>
          </form>
        </div>

        <div class="stack">
          ${data.medications.length === 0 ? `<div class="empty-state"><p style="margin:0">${esc(t('noDataYet'))}</p></div>` : `
            <div class="item-list">
              ${data.medications.map((m) => {
                const isLow = m.active !== false && m.stock !== '' && m.stock != null && Number(m.stock) <= Number(m.lowStockAt ?? 7);
                return `
                  <div class="med-card ${m.active === false ? 'paused' : ''}">
                    <div class="row-between">
                      <div>
                        <strong style="font-size:1.05rem">${esc(m.name)}</strong>
                        ${m.generic ? `<div class="kpi-meta">${esc(m.generic)}</div>` : ''}
                      </div>
                      <div class="row">
                        <span class="badge ${m.active === false ? '' : 'badge-ok'}">${esc(m.active === false ? t('meds.statusPaused') : t('meds.statusActive'))}</span>
                        ${isLow ? `<span class="badge badge-warn">⚠ ${esc(t('meds.lowStockBadge'))}</span>` : ''}
                      </div>
                    </div>
                    <div class="row">
                      ${m.strength ? `<span class="badge">${esc(m.strength)}</span>` : ''}
                      ${(m.slots || []).map((sl) => `<span class="badge badge-teal">${esc(t('meds.slotNames.' + sl))}</span>`).join('')}
                      <span class="badge">${esc(t('meds.meals.' + (m.meal || 'after_meal')))}</span>
                      ${m.stock !== '' && m.stock != null ? `<span class="badge num">${esc(m.stock)} ${esc(t('meds.refillLeft'))}</span>` : ''}
                    </div>
                    ${m.code ? `
                      <div class="med-decoder-box">
                        <strong>${esc(t('meds.decodedLabel'))}</strong>
                        <span class="badge badge-teal" style="margin:0 0.25rem">${esc(m.code)}</span>
                        ${esc(t('meds.codes.' + m.code))}
                      </div>` : ''}
                    ${m.doctor || m.notes ? `<div class="kpi-meta">${m.doctor ? `👨‍⚕️ ${esc(m.doctor)}` : ''}${m.doctor && m.notes ? ' · ' : ''}${esc(m.notes || '')}</div>` : ''}
                    <div class="row">
                      <button type="button" class="btn btn-sm" data-action="edit-med" data-id="${esc(m.id)}">✎ ${esc(t('edit'))}</button>
                      <button type="button" class="btn btn-sm" data-action="toggle-med" data-id="${esc(m.id)}">${esc(m.active === false ? t('meds.toggleResume') : t('meds.togglePause'))}</button>
                      <button type="button" class="btn btn-sm btn-danger" data-action="delete-item" data-store="medications" data-id="${esc(m.id)}">✕ ${esc(t('delete'))}</button>
                    </div>
                  </div>`;
              }).join('')}
            </div>`}

          <div class="card">
            <h2 class="card-title">📖 ${esc(t('meds.decoderTitle'))}</h2>
            <p class="kpi-meta" style="margin-bottom:0.6rem">${esc(t('meds.decoderHint'))}</p>
            <div class="grid-2" style="gap:0.45rem">
              ${Object.keys(t('meds.codes')).map((c) => `
                <div class="list-row" style="padding:0.45rem 0.65rem">
                  <strong class="num" style="color:var(--teal)">${esc(c)}</strong>
                  <span style="font-size:0.83rem">${esc(t('meds.codes.' + c))}</span>
                </div>`).join('')}
            </div>
          </div>

          ${recentAdh.length > 0 ? `
            <div class="card">
              <h2 class="card-title">${esc(t('meds.adherenceHistory'))}</h2>
              <div class="table-wrap">
                <table class="data-table">
                  <thead><tr><th>${esc(t('vitals.date'))}</th><th>${esc(t('meds.name'))}</th><th>${esc(t('meds.slots'))}</th><th>${esc(t('statusCol'))}</th></tr></thead>
                  <tbody>
                    ${recentAdh.map((a) => `
                      <tr>
                        <td class="num">${esc(fmtDate(a.date, lang, false))}</td>
                        <td>${esc((medMap[a.medId] && medMap[a.medId].name) || '—')}</td>
                        <td>${esc(t('meds.slotNames.' + a.slot))}</td>
                        <td><span class="badge ${a.status === 'taken' ? 'badge-ok' : a.status === 'delayed' ? 'badge-warn' : 'badge-danger'}">${esc(t('meds.' + a.status))}</span></td>
                      </tr>`).join('')}
                  </tbody>
                </table>
              </div>
            </div>` : ''}
        </div>
      </div>`;
  }

  /* ============================================================
     TAB 5: DIET RULES (PATHYA / APATHYA) & ALLERGIES
     ============================================================ */
  function renderDiet(ctx) {
    const { profile, data, lang, t, fmtDate } = ctx;
    if (!profile) return renderWelcomeEmpty(t);

    const allowed = data.dietRules.filter((r) => r.category === 'allowed');
    const avoid = data.dietRules.filter((r) => r.category === 'avoid');
    const moderate = data.dietRules.filter((r) => r.category === 'moderate');
    const diary = sortNewest(data.foodLogs);

    const renderDietCol = (cls, icon, title, items, badgeCls) => `
      <div class="diet-col ${cls}">
        <h2 class="card-title"><span>${icon} ${esc(title)}</span><span class="badge ${badgeCls} num">${items.length}</span></h2>
        ${items.length === 0 ? `<p class="kpi-meta">${esc(t('noDataYet'))}</p>` : `
          <div class="item-list">
            ${items.map((r) => `
              <div class="diet-item">
                <div>
                  <strong>${esc(r.item)}</strong>
                  ${r.notes ? `<div class="kpi-meta">${esc(r.notes)}</div>` : ''}
                </div>
                <button type="button" class="btn btn-sm btn-danger" data-action="delete-item" data-store="dietRules" data-id="${esc(r.id)}">✕</button>
              </div>`).join('')}
          </div>`}
      </div>`;

    return `
      <div class="section-header">
        <div>
          <h1 class="section-title">${esc(t('diet.title'))}</h1>
          <p class="section-sub">${esc(t('diet.sub'))}</p>
        </div>
      </div>

      <div class="notice-box ${(profile.allergies || '').trim() ? 'alert-danger' : 'info'}" style="margin-bottom:1rem">
        <strong>⚠ ${esc(t('diet.allergyBanner'))}</strong>
        ${(profile.allergies || '').trim() ? ` <span style="font-weight:800">${esc(profile.allergies)}</span>` : ` ${esc(t('diet.noAllergiesRecorded'))}`}
        <button type="button" class="btn btn-sm" style="margin-left:0.6rem" data-action="open-edit-profile">${esc(t('manageMembers'))}</button>
      </div>

      <div class="grid-2" style="margin-bottom:1rem">
        ${renderDietCol('allowed', '✓', t('diet.allowedTitle'), allowed, 'badge-ok')}
        ${renderDietCol('avoid', '✕', t('diet.avoidTitle'), avoid, 'badge-danger')}
      </div>

      <div class="grid-2" style="margin-bottom:1rem">
        ${renderDietCol('moderate', '◔', t('diet.moderateTitle'), moderate, 'badge-warn')}
        <div class="card">
          <div class="card-title"><span>+ ${esc(t('diet.addRuleTitle'))}</span></div>
          <form id="diet-form" class="form-grid">
            <div class="field field-full">
              <label for="d-cat">${esc(t('diet.category'))}</label>
              <select id="d-cat" name="category">
                <option value="allowed">✓ ${esc(t('diet.allowedTitle'))}</option>
                <option value="avoid">✕ ${esc(t('diet.avoidTitle'))}</option>
                <option value="moderate">◔ ${esc(t('diet.moderateTitle'))}</option>
              </select>
            </div>
            <div class="field field-full"><label for="d-item">${esc(t('diet.item'))}*</label><input id="d-item" name="item" required></div>
            <div class="field field-full"><label for="d-notes">${esc(t('diet.notes'))}</label><input id="d-notes" name="notes"></div>
            <div class="field field-full"><button type="submit" class="btn btn-primary btn-block">✓ ${esc(t('save'))}</button></div>
          </form>
        </div>
      </div>

      <div class="card" style="margin-bottom:1rem">
        <div class="card-title"><span>📋 ${esc(t('diet.templatesTitle'))}</span></div>
        <p class="kpi-meta" style="margin-bottom:0.75rem">${esc(t('diet.templatesNote'))}</p>
        <div class="grid-4">
          ${Object.keys(t('diet.templates')).map((tk) => `
            <div class="card" style="padding:0.75rem;display:flex;flex-direction:column;justify-content:space-between;gap:0.5rem">
              <strong>${esc(t('diet.templates.' + tk + '.title'))}</strong>
              <button type="button" class="btn btn-sm btn-teal" data-action="apply-diet-template" data-template="${tk}">+ ${esc(t('diet.applyTemplate'))}</button>
            </div>`).join('')}
        </div>
      </div>

      <div class="card">
        <h2 class="card-title">🍽 ${esc(t('diet.diaryTitle'))}</h2>
        <form id="foodlog-form" class="form-grid" style="margin-bottom:0.9rem">
          <div class="field"><label for="fl-date">${esc(t('vitals.date'))}</label><input id="fl-date" name="date" type="date" value="${todayISO()}" required class="num"></div>
          <div class="field"><label for="fl-time">${esc(t('diet.mealTime'))}</label><input id="fl-time" name="time" type="time" value="${nowTime()}" class="num"></div>
          <div class="field"><label for="fl-meal">${esc(t('diet.item'))}*</label><input id="fl-meal" name="meal" required></div>
          <div class="field"><label for="fl-react">${esc(t('diet.reaction'))}</label><input id="fl-react" name="reaction"></div>
          <div class="field field-full"><button type="submit" class="btn btn-primary">✓ ${esc(t('add'))}</button></div>
        </form>
        ${diary.length === 0 ? `<p class="kpi-meta">${esc(t('noDataYet'))}</p>` : `
          <div class="item-list">
            ${diary.map((fl) => `
              <div class="list-row">
                <div>
                  <strong>${esc(fl.meal)}</strong>
                  <div class="kpi-meta num">${esc(fmtDate(fl.date, lang, false))} ${esc(fl.time || '')}${fl.reaction ? ` · <strong>${esc(fl.reaction)}</strong>` : ''}</div>
                </div>
                <button type="button" class="btn btn-sm btn-danger" data-action="delete-item" data-store="foodLogs" data-id="${esc(fl.id)}">✕</button>
              </div>`).join('')}
          </div>`}
      </div>`;
  }

  /* ============================================================
     TAB 6: PRESCRIPTIONS, LAB REPORTS & CLINICAL VAULT
     ============================================================ */
  function renderRecords(ctx) {
    const { profile, data, ui, lang, t, fmtDate } = ctx;
    if (!profile) return renderWelcomeEmpty(t);

    const catFilter = ui.recordCategory || 'all';
    const query = (ui.recordSearch || '').trim().toLowerCase();
    let list = sortNewest(data.records);
    if (catFilter !== 'all') list = list.filter((r) => r.category === catFilter);
    if (query) {
      list = list.filter((r) =>
        `${r.title || ''} ${r.provider || ''} ${r.findings || ''} ${r.tags || ''}`.toLowerCase().includes(query)
      );
    }

    const activeMeds = data.medications.filter((m) => m.active !== false);

    return `
      <div class="section-header">
        <div>
          <h1 class="section-title">${esc(t('records.title'))}</h1>
          <p class="section-sub">${esc(t('records.sub'))}</p>
        </div>
      </div>

      <div class="split-layout">
        <div class="card">
          <div class="card-title"><span>${esc(t('records.addRecordTitle'))}</span></div>
          <form id="record-form" class="form-grid">
            <div class="field field-full">
              <label for="r-cat">${esc(t('records.category'))}</label>
              <select id="r-cat" name="category">
                ${Object.keys(t('records.cats')).map((k) => `<option value="${k}">${esc(t('records.cats.' + k))}</option>`).join('')}
              </select>
            </div>
            <div class="field field-full"><label for="r-title">${esc(t('records.docTitle'))}*</label><input id="r-title" name="title" required></div>
            <div class="field"><label for="r-date">${esc(t('records.date'))}</label><input id="r-date" name="date" type="date" value="${todayISO()}" required class="num"></div>
            <div class="field"><label for="r-prov">${esc(t('records.provider'))}</label><input id="r-prov" name="provider"></div>
            <div class="field field-full"><label for="r-find">${esc(t('records.findings'))}</label><textarea id="r-find" name="findings" rows="3"></textarea></div>
            <div class="field field-full"><label for="r-tags">${esc(t('records.tags'))}</label><input id="r-tags" name="tags" placeholder="CBC, lipid, BP"></div>
            <div class="field field-full">
              <label for="r-file">${esc(t('records.attach'))}</label>
              <input id="r-file" name="file" type="file" accept="image/*,application/pdf">
              <span class="kpi-meta">${esc(t('records.attachHint'))}</span>
            </div>
            <div class="field field-full"><button type="submit" class="btn btn-primary btn-block">✓ ${esc(t('save'))}</button></div>
          </form>
        </div>

        <div class="stack">
          <div class="card">
            <div class="row-between" style="margin-bottom:0.65rem">
              <h2 class="card-title" style="margin:0">${esc(t('records.vaultListTitle'))} (${list.length})</h2>
              <input type="search" id="record-search-input" class="member-select" placeholder="${esc(t('search'))}" value="${esc(ui.recordSearch || '')}" data-action="search-records">
            </div>
            <div class="chip-group" style="margin-bottom:0.75rem">
              <button type="button" class="chip ${catFilter === 'all' ? 'selected' : ''}" data-action="filter-record-cat" data-cat="all">${esc(t('all'))}</button>
              ${Object.keys(t('records.cats')).map((k) => `
                <button type="button" class="chip ${catFilter === k ? 'selected' : ''}" data-action="filter-record-cat" data-cat="${k}">${esc(t('records.cats.' + k))}</button>`).join('')}
            </div>
            ${list.length === 0 ? `<p class="kpi-meta">${esc(t('noDataYet'))}</p>` : `
              <div class="item-list">
                ${list.map((r) => `
                  <div class="list-row" style="align-items:flex-start">
                    <div class="row" style="align-items:flex-start;flex:1;min-width:220px">
                      ${r.fileData && r.fileType && r.fileType.startsWith('image/')
                        ? `<img class="record-thumb" src="${r.fileData}" alt="${esc(r.title)}">`
                        : `<div class="record-thumb" style="display:flex;align-items:center;justify-content:center;font-size:1.6rem">${r.fileType === 'application/pdf' ? '📕' : '📄'}</div>`}
                      <div style="flex:1;min-width:0">
                        <span class="badge badge-teal">${esc(t('records.cats.' + (r.category || 'lab')))}</span>
                        <strong style="display:block;margin-top:0.2rem">${esc(r.title)}</strong>
                        <div class="kpi-meta num">${esc(fmtDate(r.date, lang, false))}${r.provider ? ` · ${esc(r.provider)}` : ''}</div>
                        ${r.findings ? `<p style="font-size:0.86rem;margin-top:0.28rem">${esc(r.findings)}</p>` : ''}
                        ${r.tags ? `<div class="chip-group" style="margin-top:0.35rem">${r.tags.split(',').map((tg) => tg.trim()).filter(Boolean).map((tg) => `<span class="badge">${esc(tg)}</span>`).join('')}</div>` : ''}
                      </div>
                    </div>
                    <div class="row">
                      ${r.fileData ? `<button type="button" class="btn btn-sm btn-teal" data-action="preview-record-file" data-id="${esc(r.id)}">${esc(t('records.viewFile'))}</button>` : ''}
                      <button type="button" class="btn btn-sm btn-danger" data-action="delete-item" data-store="records" data-id="${esc(r.id)}">✕</button>
                    </div>
                  </div>`).join('')}
              </div>`}
          </div>

          <div class="rx-summary-card">
            <div class="row-between" style="margin-bottom:0.45rem">
              <h2 class="card-title" style="margin:0;font-size:1.2rem">📋 ${esc(t('records.rxReaderTitle'))}</h2>
              <button type="button" class="btn btn-sm" data-action="print-report">🖨 ${esc(t('printA4'))}</button>
            </div>
            <p class="kpi-meta" style="margin-bottom:0.75rem">${esc(t('records.rxReaderSub'))}</p>
            <div style="font-size:1.02rem;line-height:1.65">
              <div style="margin-bottom:0.5rem"><strong>${esc(t('profile.name'))}:</strong> ${esc(profile.name)} ${profile.bloodGroup ? `· <span class="badge badge-danger">${esc(profile.bloodGroup)}</span>` : ''}</div>
              ${activeMeds.length === 0 ? `<p class="kpi-meta">${esc(t('meds.speechEmpty'))}</p>` : `
                <ol style="margin:0;padding-left:1.3rem;display:flex;flex-direction:column;gap:0.55rem">
                  ${activeMeds.map((m) => `
                    <li>
                      <strong style="font-size:1.08rem">${esc(m.name)}</strong> ${esc(m.strength || '')}
                      ${m.generic ? `<span class="kpi-meta">(${esc(m.generic)})</span>` : ''}
                      <br>
                      <span class="badge badge-teal">${esc(m.code || '—')}</span>
                      <strong>${esc(t('meds.codes.' + (m.code || 'OD')))}</strong> ·
                      ${esc((m.slots || []).map((s) => t('meds.slotNames.' + s)).join(', '))} ·
                      ${esc(t('meds.meals.' + (m.meal || 'after_meal')))}
                    </li>`).join('')}
                </ol>`}
            </div>
          </div>
        </div>
      </div>`;
  }

  /* ============================================================
     TAB 7: DOCTOR VISITS, FOLLOW-UP RADAR & VACCINATIONS
     ============================================================ */
  function renderVisits(ctx) {
    const { profile, data, lang, t, fmtDate } = ctx;
    if (!profile) return renderWelcomeEmpty(t);

    const visits = sortNewest(data.visits);
    const vaccines = sortNewest(data.vaccines);
    const questions = [...data.questions].sort((a, b) => Number(a.done) - Number(b.done));

    return `
      <div class="section-header">
        <div>
          <h1 class="section-title">${esc(t('visits.title'))}</h1>
          <p class="section-sub">${esc(t('visits.sub'))}</p>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:1rem">
        <div class="card">
          <div class="card-title"><span>+ ${esc(t('visits.logVisitTitle'))}</span></div>
          <form id="visit-form" class="form-grid">
            <div class="field"><label for="vi-date">${esc(t('visits.date'))}</label><input id="vi-date" name="date" type="date" value="${todayISO()}" required class="num"></div>
            <div class="field"><label for="vi-fu">${esc(t('visits.followUpDate'))}</label><input id="vi-fu" name="followUpDate" type="date" class="num"></div>
            <div class="field"><label for="vi-doc">${esc(t('visits.doctor'))}*</label><input id="vi-doc" name="doctor" required></div>
            <div class="field"><label for="vi-spec">${esc(t('visits.specialty'))}</label><input id="vi-spec" name="specialty"></div>
            <div class="field field-full"><label for="vi-hosp">${esc(t('visits.hospital'))}</label><input id="vi-hosp" name="hospital"></div>
            <div class="field field-full"><label for="vi-comp">${esc(t('visits.complaint'))}</label><input id="vi-comp" name="complaint"></div>
            <div class="field field-full"><label for="vi-diag">${esc(t('visits.diagnosis'))}</label><textarea id="vi-diag" name="diagnosis" rows="2"></textarea></div>
            <div class="field field-full"><button type="submit" class="btn btn-primary btn-block">✓ ${esc(t('save'))}</button></div>
          </form>
        </div>

        <div class="card">
          <div class="card-title"><span>❓ ${esc(t('visits.questionsTitle'))}</span></div>
          <form id="question-form" class="form-grid" style="margin-bottom:0.8rem">
            <div class="field field-full"><input id="q-text" name="text" required placeholder="${esc(t('visits.questionPlaceholder'))}"></div>
            <div class="field"><input id="q-tag" name="linkedTag" placeholder="${esc(t('visits.linkedTag'))} (e.g. nausea, BP)"></div>
            <div class="field"><button type="submit" class="btn btn-teal btn-block">+ ${esc(t('add'))}</button></div>
          </form>
          ${questions.length === 0 ? `<p class="kpi-meta">${esc(t('noDataYet'))}</p>` : `
            <div class="item-list">
              ${questions.map((q) => `
                <div class="list-row">
                  <label style="display:flex;align-items:flex-start;gap:0.5rem;flex:1;cursor:pointer">
                    <input type="checkbox" ${q.done ? 'checked' : ''} data-action="toggle-question" data-id="${esc(q.id)}" style="margin-top:0.25rem">
                    <span style="${q.done ? 'text-decoration:line-through;color:var(--text-soft)' : ''}">
                      ${esc(q.text)}
                      ${q.linkedTag ? ` <span class="badge">${esc(q.linkedTag)}</span>` : ''}
                    </span>
                  </label>
                  <button type="button" class="btn btn-sm btn-danger" data-action="delete-item" data-store="questions" data-id="${esc(q.id)}">✕</button>
                </div>`).join('')}
            </div>`}
        </div>
      </div>

      <div class="card" style="margin-bottom:1rem">
        <h2 class="card-title">${esc(t('visits.historyTitle'))} (${visits.length})</h2>
        ${visits.length === 0 ? `<p class="kpi-meta">${esc(t('noDataYet'))}</p>` : `
          <div class="item-list">
            ${visits.map((v) => {
              const diff = daysDiffFromToday(v.followUpDate);
              const badgeCls = diff == null ? '' : diff < 0 ? 'badge-danger' : diff <= 3 ? 'badge-warn' : 'badge-teal';
              return `
                <div class="timeline-item">
                  <div class="row-between">
                    <div>
                      <strong>${esc(v.doctor)}</strong> ${v.specialty ? `<span class="kpi-meta">(${esc(v.specialty)})</span>` : ''}
                      ${v.hospital ? `<div class="kpi-meta">🏥 ${esc(v.hospital)}</div>` : ''}
                    </div>
                    <div class="row">
                      ${v.followUpDate ? `<span class="badge ${badgeCls} num">${esc(t('visits.followUpDate'))}: ${esc(fmtDate(v.followUpDate, lang, false))}</span>` : ''}
                      <button type="button" class="btn btn-sm btn-danger" data-action="delete-item" data-store="visits" data-id="${esc(v.id)}">✕</button>
                    </div>
                  </div>
                  <div class="kpi-meta num" style="margin-top:0.25rem">${esc(fmtDate(v.date, lang, true))}</div>
                  ${v.complaint ? `<div style="font-size:0.88rem;margin-top:0.28rem"><strong>${esc(t('visits.complaint'))}:</strong> ${esc(v.complaint)}</div>` : ''}
                  ${v.diagnosis ? `<div style="font-size:0.88rem;margin-top:0.18rem;color:var(--text-muted)">${esc(v.diagnosis)}</div>` : ''}
                </div>`;
            }).join('')}
          </div>`}
      </div>

      <div class="card">
        <h2 class="card-title">💉 ${esc(t('visits.vaccinesTitle'))}</h2>
        <form id="vaccine-form" class="form-grid" style="margin-bottom:0.85rem">
          <div class="field"><label for="va-name">${esc(t('visits.vaccineName'))}*</label><input id="va-name" name="name" required></div>
          <div class="field"><label for="va-prov">${esc(t('visits.provider'))}</label><input id="va-prov" name="provider"></div>
          <div class="field"><label for="va-date">${esc(t('visits.dateGiven'))}</label><input id="va-date" name="date" type="date" value="${todayISO()}" class="num"></div>
          <div class="field"><label for="va-due">${esc(t('visits.nextDue'))}</label><input id="va-due" name="nextDue" type="date" class="num"></div>
          <div class="field field-full"><label for="va-notes">${esc(t('visits.notes'))}</label><input id="va-notes" name="notes"></div>
          <div class="field field-full"><button type="submit" class="btn btn-primary">+ ${esc(t('save'))}</button></div>
        </form>
        ${vaccines.length === 0 ? `<p class="kpi-meta">${esc(t('noDataYet'))}</p>` : `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>${esc(t('visits.vaccineName'))}</th><th>${esc(t('visits.dateGiven'))}</th><th>${esc(t('visits.nextDue'))}</th><th>${esc(t('visits.provider'))}</th><th></th></tr></thead>
              <tbody>
                ${vaccines.map((va) => `
                  <tr>
                    <td><strong>${esc(va.name)}</strong>${va.notes ? `<br><span class="kpi-meta">${esc(va.notes)}</span>` : ''}</td>
                    <td class="num">${esc(fmtDate(va.date, lang, false))}</td>
                    <td class="num">${va.nextDue ? esc(fmtDate(va.nextDue, lang, false)) : esc(t('visits.noFollowUp'))}</td>
                    <td>${esc(va.provider || '—')}</td>
                    <td><button type="button" class="btn btn-sm btn-danger" data-action="delete-item" data-store="vaccines" data-id="${esc(va.id)}">✕</button></td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>`}
      </div>`;
  }

  /* ============================================================
     TAB 8: EMERGENCY CARD, A4 REPORT, VAULT & BACKUP
     ============================================================ */
  function renderTools(ctx) {
    const { profile, data, ui, t } = ctx;
    return `
      <div class="section-header">
        <div>
          <h1 class="section-title">${esc(t('tools.title'))}</h1>
          <p class="section-sub">${esc(t('tools.sub'))}</p>
        </div>
      </div>

      ${profile ? `
        <div style="margin-bottom:1rem">
          <div class="row-between" style="margin-bottom:0.55rem">
            <h2 class="card-title" style="margin:0">🚨 ${esc(t('tools.emergencyTitle'))}</h2>
            <button type="button" class="btn btn-danger btn-sm" data-action="open-emergency">⛶ ${esc(t('overview.openCard'))}</button>
          </div>
          ${renderEmergencyCardMarkup(profile, data.medications, t)}
        </div>` : renderWelcomeEmpty(t)}

      <div class="grid-2" style="margin-bottom:1rem">
        <div class="card card-accent-teal">
          <h2 class="card-title">🖨 ${esc(t('tools.reportTitle'))}</h2>
          <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:0.85rem">${esc(t('tools.reportDesc'))}</p>
          <button type="button" class="btn btn-teal" data-action="print-report" ${profile ? '' : 'disabled'}>🖨 ${esc(t('printA4'))}</button>
        </div>

        <div class="card card-accent-brand">
          <h2 class="card-title">🔐 ${esc(t('tools.vaultTitle'))}</h2>
          <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:0.65rem">${esc(t('tools.vaultDesc'))}</p>
          <p style="font-size:0.88rem;font-weight:700;margin-bottom:0.7rem">
            ${ui.vaultEnabled ? `🔒 ${esc(t('tools.vaultEnabled'))}` : `🔓 ${esc(t('tools.vaultDisabled'))}`}
          </p>
          <div class="row">
            ${ui.vaultEnabled
              ? `<button type="button" class="btn btn-primary" data-action="lock-now">🔒 ${esc(t('tools.lockNow'))}</button>
                 <button type="button" class="btn btn-danger" data-action="disable-vault">${esc(t('tools.disableVault'))}</button>`
              : `<button type="button" class="btn btn-primary" data-action="enable-vault">🔒 ${esc(t('tools.enableVault'))}</button>`}
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom:1rem">
        <h2 class="card-title">💾 ${esc(t('tools.backupTitle'))}</h2>
        <div class="chip-group">
          <button type="button" class="btn btn-primary" data-action="export-json">⬇ ${esc(t('exportJson'))}</button>
          <button type="button" class="btn btn-teal" data-action="export-enc">🔐 ${esc(t('exportEnc'))}</button>
          <button type="button" class="btn" data-action="trigger-import">⬆ ${esc(t('importBackup'))}</button>
          <button type="button" class="btn" data-action="export-csv" ${profile ? '' : 'disabled'}>📊 ${esc(t('exportCsv'))}</button>
          <button type="button" class="btn" data-action="load-demo">🧪 ${esc(t('loadDemo'))}</button>
          <button type="button" class="btn btn-danger" data-action="clear-all">🗑 ${esc(t('clearAllData'))}</button>
        </div>
        <input type="file" id="backup-file-input" accept=".json,application/json" style="display:none">
      </div>

      <div class="notice-box disclaimer">
        <strong>${esc(t('disclaimerTitle'))}:</strong> ${esc(t('disclaimerBody'))}
        <br><br><strong>${esc(t('privacyGuarantee'))}</strong>
      </div>`;
  }

  /* ============================================================
     A4 PRINTABLE DOCTOR VISIT SUMMARY HTML
     ============================================================ */
  function buildPrintReportHTML(ctx) {
    const { profile, data, lang, t, fmtDate } = ctx;
    if (!profile) return '';
    const age = calcAge(profile.dob);
    const bp30 = sortNewest(filterByRange(data.vitals.filter((v) => v.type === 'bp'), 30));
    const wt30 = sortNewest(data.vitals.filter((v) => v.type === 'weight'));
    const latestWt = wt30[0];
    const bmi = latestWt ? calcBMI(latestWt.weight, profile.heightCm) : null;
    const avgSys = bp30.length ? Math.round(bp30.reduce((s, x) => s + Number(x.systolic || 0), 0) / bp30.length) : null;
    const avgDia = bp30.length ? Math.round(bp30.reduce((s, x) => s + Number(x.diastolic || 0), 0) / bp30.length) : null;

    const sym30 = sortNewest(filterByRange(data.symptoms, 30));
    const activeMeds = data.medications.filter((m) => m.active !== false);
    const allowed = data.dietRules.filter((d) => d.category === 'allowed');
    const avoid = data.dietRules.filter((d) => d.category === 'avoid');
    const openQuestions = data.questions.filter((q) => !q.done);
    const nextVisit = data.visits
      .filter((v) => v.followUpDate && daysDiffFromToday(v.followUpDate) >= 0)
      .sort((a, b) => a.followUpDate.localeCompare(b.followUpDate))[0];

    return `
      <div class="print-header">
        <div>
          <h1>${esc(t('print.title'))}</h1>
          <div>${esc(t('print.generated'))}: ${esc(fmtDate(todayISO(), lang, true))}</div>
        </div>
        <div style="text-align:right">
          <div style="font-size:13pt;font-weight:700">${esc(profile.name)}</div>
          <div>${esc(t('tools.bloodGroup'))}: <strong>${esc(profile.bloodGroup || '—')}</strong></div>
        </div>
      </div>

      <div class="print-meta-grid">
        <div><strong>${esc(t('profile.age'))}:</strong> ${age !== '' ? `${age} ${esc(t('profile.years'))}` : '—'}</div>
        <div><strong>${esc(t('profile.relation'))}:</strong> ${esc(t('profile.relations.' + (profile.relation || 'self')))}</div>
        <div><strong>${esc(t('tools.primaryDoctor'))}:</strong> ${esc(profile.primaryDoctor || '—')}</div>
        <div><strong>${esc(t('tools.conditions'))}:</strong> ${esc(profile.conditions || '—')}</div>
        <div><strong>${esc(t('tools.iceContact'))}:</strong> ${esc(profile.iceName || '—')} ${esc(profile.icePhone || '')}</div>
        <div><strong>${esc(t('profile.heightCm'))}:</strong> ${profile.heightCm ? `${esc(profile.heightCm)} cm` : '—'}</div>
      </div>

      <div class="print-allergy-box">
        ⚠ ${esc(t('print.allergies'))}: ${esc((profile.allergies || '').trim() || t('tools.noneRecorded'))}
      </div>

      <div class="print-section">
        <h2>${esc(t('print.vitalsSummary'))}</h2>
        <div class="print-two-col" style="margin-bottom:3mm">
          <div><strong>${esc(t('print.bpAvg'))}:</strong> ${avgSys != null ? `${avgSys}/${avgDia} mmHg (${bp30.length} ${esc(t('readingsWord'))})` : '—'}</div>
          <div><strong>${esc(t('print.wtLatest'))}:</strong> ${latestWt ? `${esc(latestWt.weight)} kg` : '—'}${bmi != null ? ` / BMI ${bmi}` : ''}</div>
        </div>
        ${bp30.length > 0 ? `
          <table class="print-table">
            <thead><tr><th>${esc(t('vitals.date'))}</th><th>${esc(t('vitals.context'))}</th><th>BP (mmHg)</th><th>${esc(t('vitals.pulse'))}</th><th>${esc(t('vitals.notes'))}</th></tr></thead>
            <tbody>
              ${bp30.slice(0, 12).map((b) => `<tr><td>${esc(b.date)} ${esc(b.time || '')}</td><td>${esc(t('vitals.contexts.' + (b.context || 'resting')))}</td><td>${esc(b.systolic)}/${esc(b.diastolic)}</td><td>${esc(b.pulse || '—')}</td><td>${esc(b.notes || '')}</td></tr>`).join('')}
            </tbody>
          </table>` : `<div>${esc(t('noDataYet'))}</div>`}
      </div>

      <div class="print-section">
        <h2>${esc(t('print.symptoms'))}</h2>
        ${sym30.length === 0 ? `<div>${esc(t('noDataYet'))}</div>` : `
          <table class="print-table">
            <thead><tr><th>${esc(t('vitals.date'))}</th><th>${esc(t('symptomCol'))}</th><th>${esc(t('severityCol'))}</th><th>${esc(t('symptoms.trigger'))}</th><th>${esc(t('vitals.notes'))}</th></tr></thead>
            <tbody>
              ${sym30.slice(0, 14).map((s) => `<tr><td>${esc(s.date)} ${esc(s.time || '')}</td><td>${esc(s.customName || t('symptoms.chips.' + s.code))}</td><td>${esc(s.severity)}/10</td><td>${esc(t('symptoms.triggers.' + (s.trigger || 'unknown')))}</td><td>${esc(s.notes || s.relief || '')}</td></tr>`).join('')}
            </tbody>
          </table>`}
      </div>

      <div class="print-section">
        <h2>${esc(t('print.meds'))}</h2>
        ${activeMeds.length === 0 ? `<div>${esc(t('noDataYet'))}</div>` : `
          <table class="print-table">
            <thead><tr><th>${esc(t('meds.name'))}</th><th>${esc(t('meds.strength'))}</th><th>${esc(t('meds.code'))}</th><th>${esc(t('meds.meal'))}</th><th>${esc(t('meds.stock'))}</th></tr></thead>
            <tbody>
              ${activeMeds.map((m) => `<tr><td><strong>${esc(m.name)}</strong>${m.generic ? `<br>${esc(m.generic)}` : ''}</td><td>${esc(m.strength || '')}</td><td>${esc(m.code || '')} — ${esc(t('meds.codes.' + (m.code || 'OD')))}</td><td>${esc(t('meds.meals.' + (m.meal || 'after_meal')))}</td><td>${esc(m.stock ?? '—')}</td></tr>`).join('')}
            </tbody>
          </table>`}
      </div>

      <div class="print-section">
        <h2>${esc(t('print.diet'))}</h2>
        <div class="print-two-col">
          <div>
            <strong>✓ ${esc(t('print.allowed'))}</strong>
            <ul style="margin:1.5mm 0 0;padding-left:4mm">${allowed.map((d) => `<li>${esc(d.item)}${d.notes ? ` (${esc(d.notes)})` : ''}</li>`).join('') || '<li>—</li>'}</ul>
          </div>
          <div>
            <strong>✕ ${esc(t('print.avoid'))}</strong>
            <ul style="margin:1.5mm 0 0;padding-left:4mm">${avoid.map((d) => `<li>${esc(d.item)}${d.notes ? ` (${esc(d.notes)})` : ''}</li>`).join('') || '<li>—</li>'}</ul>
          </div>
        </div>
      </div>

      <div class="print-section">
        <h2>${esc(t('print.followUp'))}</h2>
        ${nextVisit ? `<div style="margin-bottom:2mm"><strong>${esc(t('visits.followUpDate'))}:</strong> ${esc(fmtDate(nextVisit.followUpDate, lang, true))} (${esc(nextVisit.doctor)})</div>` : ''}
        ${openQuestions.length > 0 ? `<ol style="margin:0;padding-left:5mm">${openQuestions.map((q) => `<li>${esc(q.text)}</li>`).join('')}</ol>` : `<div>${esc(t('noDataYet'))}</div>`}
      </div>

      <div class="print-footer">
        <span>${esc(t('print.footerLeft'))}</span>
        <span>${esc(t('print.footerRight'))}</span>
      </div>`;
  }

  return {
    todayISO,
    calcAge,
    renderEmergencyCardMarkup,
    renderOverview,
    renderVitals,
    renderSymptoms,
    renderMeds,
    renderDiet,
    renderRecords,
    renderVisits,
    renderTools,
    buildPrintReportHTML
  };
})();
