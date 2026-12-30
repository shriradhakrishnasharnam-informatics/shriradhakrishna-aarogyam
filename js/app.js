/*
 * Shriradhakrishnasharnam Informatics — Shriradhakrishna Software Ecosystem
 * Copyright (C) 2026 Shriradhakrishnasharnam Informatics
 *
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

window.SA = window.SA || {};

SA.App = (() => {
  const LS = {
    lang: 'sa_lang',
    theme: 'sa_theme',
    elder: 'sa_elder',
    member: 'sa_active_member',
    vault: 'sa_vault_token'
  };

  const state = {
    lang: localStorage.getItem(LS.lang) || 'en',
    theme: localStorage.getItem(LS.theme) || 'light',
    elder: localStorage.getItem(LS.elder) === '1',
    activeTab: 'overview',
    profiles: [],
    activeMemberId: localStorage.getItem(LS.member) || '',
    data: emptyMemberData(),
    ui: {
      vitalFormType: 'bp',
      vitalFilterType: 'all',
      chartRange: '30',
      symptomChip: 'nausea',
      symptomSeverity: 5,
      symptomFilterCode: 'all',
      symptomFilterTrigger: 'all',
      editingMedId: null,
      recordCategory: 'all',
      recordSearch: '',
      speaking: false,
      vaultEnabled: Boolean(localStorage.getItem(LS.vault)),
      vaultLocked: Boolean(localStorage.getItem(LS.vault))
    }
  };

  const esc = (str) => String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  function emptyMemberData() {
    return {
      vitals: [],
      symptoms: [],
      medications: [],
      adherence: [],
      dietRules: [],
      foodLogs: [],
      records: [],
      visits: [],
      questions: [],
      vaccines: []
    };
  }

  function t(key) {
    return SA.I18N.get(state.lang, key);
  }

  function fmtDate(iso, lang = state.lang, weekday = true) {
    return SA.I18N.formatDate(iso, lang, weekday);
  }

  function activeProfile() {
    return state.profiles.find((p) => p.id === state.activeMemberId) || state.profiles[0] || null;
  }

  function toast(msg) {
    const host = document.getElementById('toast-container');
    if (!host) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  function applyThemeAndPrefs() {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.documentElement.classList.toggle('elder-mode', state.elder);
    document.documentElement.setAttribute('lang', state.lang);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', state.theme === 'dark' ? '#121110' : '#D84315');
  }

  async function loadProfilesAndMemberData() {
    state.profiles = await SA.DB.getAll('profiles');
    if (!state.profiles.find((p) => p.id === state.activeMemberId)) {
      state.activeMemberId = state.profiles[0] ? state.profiles[0].id : '';
      if (state.activeMemberId) localStorage.setItem(LS.member, state.activeMemberId);
      else localStorage.removeItem(LS.member);
    }
    if (!state.activeMemberId) {
      state.data = emptyMemberData();
      return;
    }
    const mid = state.activeMemberId;
    const keys = Object.keys(state.data);
    const results = await Promise.all(keys.map((k) => SA.DB.getByMember(k, mid)));
    const next = {};
    keys.forEach((k, i) => { next[k] = results[i]; });
    state.data = next;
  }

  function renderHeader() {
    document.getElementById('brand-title').textContent = t('appName');
    document.getElementById('brand-subtitle').textContent = t('appSub');

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    const elderBtn = document.getElementById('btn-elder');
    elderBtn.textContent = t('elderMode');
    elderBtn.classList.toggle('active', state.elder);
    elderBtn.setAttribute('aria-pressed', state.elder ? 'true' : 'false');

    const themeBtn = document.getElementById('btn-theme');
    themeBtn.textContent = state.theme === 'dark' ? `☀ ${t('themeLight')}` : `🌙 ${t('themeDark')}`;

    const vaultBtn = document.getElementById('btn-vault');
    vaultBtn.textContent = state.ui.vaultEnabled ? `🔒 ${t('lockBtn')}` : `🔓 ${t('vaultBtn')}`;

    document.getElementById('btn-emergency').textContent = `🚨 ${t('emergencyBtn')}`;

    document.getElementById('member-label-text').textContent = t('memberLabel');
    const sel = document.getElementById('member-select');
    if (state.profiles.length === 0) {
      sel.innerHTML = `<option value="">${esc(t('noMemberYet'))}</option>`;
      sel.disabled = true;
    } else {
      sel.disabled = false;
      sel.innerHTML = state.profiles.map((p) => {
        const rel = p.relation ? ` (${t('profile.relations.' + p.relation)})` : '';
        return `<option value="${esc(p.id)}" ${p.id === state.activeMemberId ? 'selected' : ''}>${esc(p.name)}${esc(rel)}</option>`;
      }).join('');
    }
    document.getElementById('btn-add-member').textContent = t('addMember');
    const editBtn = document.getElementById('btn-edit-member');
    editBtn.textContent = `✎ ${t('manageMembers')}`;
    editBtn.style.display = state.profiles.length > 0 ? 'inline-flex' : 'none';

    const meta = document.getElementById('member-meta-pills');
    const p = activeProfile();
    if (p) {
      const age = SA.Modules.calcAge(p.dob);
      const pills = [];
      if (p.bloodGroup) pills.push(`<span class="badge badge-danger">${esc(p.bloodGroup)}</span>`);
      if (age !== '') pills.push(`<span class="badge num">${age} ${esc(t('profile.years'))}</span>`);
      if ((p.allergies || '').trim()) pills.push(`<span class="badge badge-warn">⚠ ${esc(p.allergies.slice(0, 28))}${p.allergies.length > 28 ? '…' : ''}</span>`);
      meta.innerHTML = pills.join('');
    } else {
      meta.innerHTML = '';
    }

    const tabs = ['overview', 'vitals', 'symptoms', 'meds', 'diet', 'records', 'visits', 'tools'];
    const icons = {
      overview: '🏠', vitals: '♥', symptoms: '📝', meds: '💊',
      diet: '🥗', records: '📄', visits: '🩺', tools: '🚨'
    };
    document.getElementById('tab-nav-inner').innerHTML = tabs.map((tab) => `
      <button type="button" role="tab" class="tab-btn ${state.activeTab === tab ? 'active' : ''}" aria-selected="${state.activeTab === tab}" data-action="goto-tab" data-tab="${tab}">
        <span class="tab-icon" aria-hidden="true">${icons[tab]}</span>
        <span>${esc(t('tabs.' + tab))}</span>
      </button>`).join('');
  }

  function renderFooter() {
    const chEl = document.getElementById('connect-heading'); if (chEl) chEl.textContent = t('connectHeading');
    const cyEl = document.getElementById('connect-yt-label'); if (cyEl) cyEl.textContent = t('officialChannel');
    const clEl = document.getElementById('connect-li-label'); if (clEl) clEl.textContent = t('officialLinkedIn');
    const cxEl = document.getElementById('connect-x-label'); if (cxEl) cxEl.textContent = t('officialX');
    document.getElementById('footer-org').textContent = t('footerOrg');
    document.getElementById('footer-source').textContent = t('footerSource');
    document.getElementById('footer-license').textContent = t('footerLicense');
    document.getElementById('footer-notice').textContent = t('footerNotice');
    document.getElementById('footer-about').textContent = t('footerAbout');
    document.getElementById('footer-disclaimer').textContent = t('disclaimerShort');
  }

  function renderVaultScreen() {
    const screen = document.getElementById('vault-lock-screen');
    screen.classList.toggle('hidden', !state.ui.vaultLocked);
    if (state.ui.vaultLocked) {
      document.getElementById('vault-title').textContent = t('tools.unlockTitle');
      document.getElementById('vault-pass-input').placeholder = t('tools.unlockPlaceholder');
      document.getElementById('vault-unlock-btn').textContent = `🔓 ${t('tools.unlockBtn')}`;
    }
  }

  function renderMain() {
    const main = document.getElementById('app-main');
    const ctx = {
      profile: activeProfile(),
      data: state.data,
      ui: state.ui,
      lang: state.lang,
      t,
      fmtDate
    };
    const renderers = {
      overview: SA.Modules.renderOverview,
      vitals: SA.Modules.renderVitals,
      symptoms: SA.Modules.renderSymptoms,
      meds: SA.Modules.renderMeds,
      diet: SA.Modules.renderDiet,
      records: SA.Modules.renderRecords,
      visits: SA.Modules.renderVisits,
      tools: SA.Modules.renderTools
    };
    main.innerHTML = (renderers[state.activeTab] || SA.Modules.renderOverview)(ctx);
  }

  function renderAll() {
    applyThemeAndPrefs();
    renderHeader();
    renderFooter();
    renderVaultScreen();
    renderMain();
  }

  /* ============================================================
     Modals: Profile, Emergency Card, About/Disclaimer, File Preview
     ============================================================ */
  function openModal(title, bodyHTML, wide = false) {
    const backdrop = document.getElementById('modal-backdrop');
    const panel = document.getElementById('modal-panel');
    panel.classList.toggle('wide', wide);
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = bodyHTML;
    backdrop.classList.remove('hidden');
  }

  function closeModal() {
    document.getElementById('modal-backdrop').classList.add('hidden');
  }

  function openProfileModal(editing = null) {
    const p = editing || {};
    const html = `
      <form id="profile-form" class="form-grid">
        <input type="hidden" name="id" value="${esc(p.id || '')}">
        <div class="field field-full"><label for="p-name">${esc(t('profile.name'))}*</label><input id="p-name" name="name" required value="${esc(p.name || '')}"></div>
        <div class="field">
          <label for="p-rel">${esc(t('profile.relation'))}</label>
          <select id="p-rel" name="relation">
            ${Object.keys(t('profile.relations')).map((k) => `<option value="${k}" ${(p.relation || 'self') === k ? 'selected' : ''}>${esc(t('profile.relations.' + k))}</option>`).join('')}
          </select>
        </div>
        <div class="field"><label for="p-dob">${esc(t('profile.dob'))}</label><input id="p-dob" name="dob" type="date" value="${esc(p.dob || '')}" class="num"></div>
        <div class="field">
          <label for="p-gen">${esc(t('profile.gender'))}</label>
          <select id="p-gen" name="gender">
            ${Object.keys(t('profile.genders')).map((k) => `<option value="${k}" ${(p.gender || 'unspecified') === k ? 'selected' : ''}>${esc(t('profile.genders.' + k))}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label for="p-bg">${esc(t('profile.bloodGroup'))}</label>
          <select id="p-bg" name="bloodGroup">
            ${['', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bg) => `<option value="${bg}" ${(p.bloodGroup || '') === bg ? 'selected' : ''}>${bg || '—'}</option>`).join('')}
          </select>
        </div>
        <div class="field field-full"><label for="p-ht">${esc(t('profile.heightCm'))}</label><input id="p-ht" name="heightCm" type="number" min="40" max="250" step="0.5" value="${esc(p.heightCm || '')}" class="num"></div>
        <div class="field field-full"><label for="p-all">${esc(t('profile.allergies'))}</label><input id="p-all" name="allergies" placeholder="Penicillin, Peanuts..." value="${esc(p.allergies || '')}"></div>
        <div class="field field-full"><label for="p-cond">${esc(t('profile.conditions'))}</label><input id="p-cond" name="conditions" value="${esc(p.conditions || '')}"></div>
        <div class="field"><label for="p-doc">${esc(t('profile.primaryDoctor'))}</label><input id="p-doc" name="primaryDoctor" value="${esc(p.primaryDoctor || '')}"></div>
        <div class="field"><label for="p-dph">${esc(t('profile.primaryDoctorPhone'))}</label><input id="p-dph" name="primaryDoctorPhone" type="tel" value="${esc(p.primaryDoctorPhone || '')}" class="num"></div>
        <div class="field"><label for="p-ice">${esc(t('profile.iceName'))}</label><input id="p-ice" name="iceName" value="${esc(p.iceName || '')}"></div>
        <div class="field"><label for="p-icer">${esc(t('profile.iceRelation'))}</label><input id="p-icer" name="iceRelation" value="${esc(p.iceRelation || '')}"></div>
        <div class="field field-full"><label for="p-icep">${esc(t('profile.icePhone'))}</label><input id="p-icep" name="icePhone" type="tel" value="${esc(p.icePhone || '')}" class="num"></div>
        <div class="field field-full row" style="justify-content:space-between;margin-top:0.4rem">
          ${p.id ? `<button type="button" class="btn btn-danger" data-action="delete-profile" data-id="${esc(p.id)}">🗑 ${esc(t('profile.deleteProfile'))}</button>` : '<span></span>'}
          <div class="row">
            <button type="button" class="btn" data-action="close-modal">${esc(t('cancel'))}</button>
            <button type="submit" class="btn btn-primary">✓ ${esc(t('save'))}</button>
          </div>
        </div>
      </form>`;
    openModal(p.id ? t('profile.modalTitleEdit') : t('profile.modalTitleAdd'), html);
  }

  function openEmergencyModal() {
    const p = activeProfile();
    if (!p) {
      openProfileModal();
      return;
    }
    openModal(t('tools.emergencyTitle'), SA.Modules.renderEmergencyCardMarkup(p, state.data.medications, t), true);
  }

  function openAboutModal() {
    openModal(t('disclaimerTitle'), `
      <div class="stack">
        <div class="notice-box disclaimer"><strong>${esc(t('disclaimerBody'))}</strong></div>
        <div class="notice-box info">${esc(t('privacyGuarantee'))}</div>
        <p style="font-size:0.86rem;color:var(--text-muted)">
          <strong>${esc(t('footerOrg'))}</strong><br>
          GNU Affero General Public License v3.0 (GNU AGPLv3) ·
          <a href="./LICENSE" target="_blank" rel="noopener">LICENSE</a> ·
          <a href="./NOTICE.md" target="_blank" rel="noopener">NOTICE.md</a> ·
          <a href="https://github.com/Shriradhakrishnasharnam-Informatics/shriradhakrishna-aarogyam" target="_blank" rel="noopener">${esc(t('footerSource'))}</a>
        </p>
      </div>`);
  }

  /* ============================================================
     Image Compression (<canvas>) & File Helpers
     ============================================================ */
  function readAndCompressFile(file) {
    return new Promise((resolve, reject) => {
      if (!file) return resolve(null);
      if (file.type === 'application/pdf') {
        if (file.size > 5 * 1024 * 1024) {
          toast(t('pdfLargeWarn'));
        }
        const reader = new FileReader();
        reader.onload = () => resolve({ fileData: reader.result, fileType: file.type, fileName: file.name });
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(file);
        return;
      }
      if (!file.type.startsWith('image/')) {
        return resolve(null);
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 1280;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            const ratio = Math.min(maxDim / width, maxDim / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          resolve({
            fileData: canvas.toDataURL('image/jpeg', 0.72),
            fileType: 'image/jpeg',
            fileName: file.name
          });
        };
        img.onerror = () => resolve({ fileData: ev.target.result, fileType: file.type, fileName: file.name });
        img.src = ev.target.result;
      };
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportVitalsCSV() {
    const p = activeProfile();
    if (!p) return;
    const headers = ['Date', 'Time', 'Type', 'Context', 'Systolic', 'Diastolic', 'Pulse', 'Arm', 'Posture', 'WeightKg', 'WaistCm', 'SugarMgDl', 'SugarType', 'SpO2', 'Temp', 'TempUnit', 'WaterGlasses', 'Notes'];
    const escCsv = (v) => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;
    const rows = state.data.vitals.map((v) => [
      v.date, v.time, v.type, v.context, v.systolic, v.diastolic, v.pulse,
      v.arm, v.posture, v.weight, v.waist, v.sugar, v.sugarType,
      v.spo2, v.temp, v.tempUnit, v.waterGlasses, v.notes
    ].map(escCsv).join(','));
    const csv = [headers.join(','), ...rows].join('\n');
    downloadFile(`shriradhakrishna-aarogyam-vitals-${p.name.replace(/\s+/g, '-').toLowerCase()}.csv`, csv, 'text/csv;charset=utf-8');
    toast(t('tools.exportOk'));
  }

  function printA4Report() {
    const p = activeProfile();
    if (!p) return;
    const printArea = document.getElementById('print-area');
    printArea.innerHTML = SA.Modules.buildPrintReportHTML({
      profile: p,
      data: state.data,
      lang: state.lang,
      t,
      fmtDate
    });
    window.print();
  }

  /* ============================================================
     Voice Read-Aloud (speechSynthesis)
     ============================================================ */
  function speakMeds() {
    if (!('speechSynthesis' in window)) {
      toast(t('meds.speechUnsupported'));
      return;
    }
    if (state.ui.speaking) {
      window.speechSynthesis.cancel();
      state.ui.speaking = false;
      renderMain();
      return;
    }
    const active = state.data.medications.filter((m) => m.active !== false);
    if (active.length === 0) {
      toast(t('meds.speechEmpty'));
      return;
    }
    const lines = [t('meds.speechIntro')];
    active.forEach((m) => {
      const slotTxt = (m.slots || []).map((s) => t('meds.slotNames.' + s)).join(', ');
      lines.push(`${m.name} ${m.strength || ''}. ${slotTxt}. ${t('meds.meals.' + (m.meal || 'after_meal'))}.`);
    });
    const utter = new SpeechSynthesisUtterance(lines.join(' '));
    const langTag = state.lang === 'hi' ? 'hi-IN' : state.lang === 'sa' ? 'hi-IN' : 'en-IN';
    utter.lang = langTag;
    utter.rate = 0.9;
    utter.onend = () => { state.ui.speaking = false; renderMain(); };
    utter.onerror = () => { state.ui.speaking = false; renderMain(); };
    state.ui.speaking = true;
    renderMain();
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
  }

  /* ============================================================
     Event Handlers
     ============================================================ */
  async function handleActionClick(el, e) {
    const action = el.dataset.action;
    if (!action) return;
    e.preventDefault();

    if (action === 'goto-tab') {
      state.activeTab = el.dataset.tab;
      renderHeader();
      renderMain();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (action === 'open-add-profile') return openProfileModal(null);
    if (action === 'open-edit-profile') return openProfileModal(activeProfile());
    if (action === 'open-emergency') return openEmergencyModal();
    if (action === 'close-modal') return closeModal();
    if (action === 'open-report-tab') {
      state.activeTab = 'tools';
      renderHeader();
      renderMain();
      return;
    }
    if (action === 'print-report') return printA4Report();
    if (action === 'export-csv') return exportVitalsCSV();
    if (action === 'speak-meds') return speakMeds();

    if (action === 'load-demo') {
      const mid = await SA.DB.loadDemoData();
      state.activeMemberId = mid;
      localStorage.setItem(LS.member, mid);
      await loadProfilesAndMemberData();
      renderAll();
      toast(t('demoLoadedToast'));
      return;
    }

    if (action === 'delete-profile') {
      if (!confirm(t('profile.confirmDeleteProfile'))) return;
      await SA.DB.deleteMemberCascade(el.dataset.id);
      closeModal();
      await loadProfilesAndMemberData();
      renderAll();
      toast(t('deletedToast'));
      return;
    }

    if (action === 'delete-item') {
      if (!confirm(t('confirmDelete'))) return;
      await SA.DB.remove(el.dataset.store, el.dataset.id);
      await loadProfilesAndMemberData();
      renderAll();
      toast(t('deletedToast'));
      return;
    }

    if (action === 'set-chart-range') {
      state.ui.chartRange = el.dataset.range;
      renderMain();
      return;
    }
    if (action === 'filter-vital-type') {
      state.ui.vitalFilterType = el.dataset.vtype;
      renderMain();
      return;
    }
    if (action === 'pick-symptom') {
      state.ui.symptomChip = el.dataset.code;
      renderMain();
      return;
    }
    if (action === 'edit-med') {
      state.ui.editingMedId = el.dataset.id;
      renderMain();
      return;
    }
    if (action === 'cancel-edit-med') {
      state.ui.editingMedId = null;
      renderMain();
      return;
    }
    if (action === 'toggle-med') {
      const med = state.data.medications.find((m) => m.id === el.dataset.id);
      if (!med) return;
      await SA.DB.put('medications', { ...med, active: med.active === false });
      await loadProfilesAndMemberData();
      renderAll();
      toast(t('savedToast'));
      return;
    }
    if (action === 'mark-dose') {
      const mid = state.activeMemberId;
      const medId = el.dataset.medId;
      const slot = el.dataset.slot;
      const newStatus = el.dataset.status;
      const today = SA.Modules.todayISO();
      const existing = state.data.adherence.find((a) => a.medId === medId && a.date === today && a.slot === slot);
      const prevStatus = existing ? existing.status : 'pending';
      await SA.DB.put('adherence', {
        id: existing ? existing.id : undefined,
        memberId: mid, medId, date: today, slot, status: newStatus, ts: new Date().toISOString()
      });
      // Adjust remaining stock safely when toggling to/from "taken"
      const med = state.data.medications.find((m) => m.id === medId);
      if (med && med.stock !== '' && med.stock != null) {
        let stk = Number(med.stock);
        if (prevStatus !== 'taken' && newStatus === 'taken' && stk > 0) stk -= 1;
        else if (prevStatus === 'taken' && newStatus !== 'taken') stk += 1;
        await SA.DB.put('medications', { ...med, stock: stk });
      }
      await loadProfilesAndMemberData();
      renderAll();
      return;
    }
    if (action === 'apply-diet-template') {
      const items = t('diet.templates.' + el.dataset.template + '.items');
      if (Array.isArray(items)) {
        for (const [category, item, notes] of items) {
          await SA.DB.put('dietRules', { memberId: state.activeMemberId, category, item, notes });
        }
        await loadProfilesAndMemberData();
        renderMain();
        toast(t('diet.templateApplied'));
      }
      return;
    }
    if (action === 'filter-record-cat') {
      state.ui.recordCategory = el.dataset.cat;
      renderMain();
      return;
    }
    if (action === 'preview-record-file') {
      const rec = state.data.records.find((r) => r.id === el.dataset.id);
      if (!rec || !rec.fileData) return;
      if (rec.fileType && rec.fileType.startsWith('image/')) {
        openModal(rec.title, `<img src="${rec.fileData}" alt="${esc(rec.title)}" style="width:100%;height:auto;border-radius:8px;border:1px solid var(--border)"><div style="margin-top:0.75rem"><a class="btn btn-primary" href="${rec.fileData}" download="${esc(rec.fileName || 'record.jpg')}">⬇ ${esc(t('downloadLabel'))}</a></div>`, true);
      } else {
        openModal(rec.title, `<iframe src="${rec.fileData}" title="${esc(rec.title)}" style="width:100%;height:68vh;border:1px solid var(--border);border-radius:8px"></iframe><div style="margin-top:0.75rem"><a class="btn btn-primary" href="${rec.fileData}" download="${esc(rec.fileName || 'report.pdf')}">⬇ ${esc(t('downloadPdfLabel'))}</a></div>`, true);
      }
      return;
    }
    if (action === 'export-json') {
      const dump = await SA.DB.exportAll();
      downloadFile(`shriradhakrishna-aarogyam-backup-${SA.Modules.todayISO()}.json`, JSON.stringify(dump, null, 2), 'application/json');
      toast(t('tools.exportOk'));
      return;
    }
    if (action === 'export-enc') {
      if (!SA.Crypto.isSupported()) return toast(t('cryptoUnavailable'));
      const pass = prompt(t('tools.passphrasePrompt'));
      if (!pass || pass.length < 4) return toast(t('tools.vaultMinLen'));
      const dump = await SA.DB.exportAll();
      const env = await SA.Crypto.encryptJSON(dump, pass);
      downloadFile(`shriradhakrishna-aarogyam-encrypted-${SA.Modules.todayISO()}.json`, JSON.stringify(env, null, 2), 'application/json');
      toast(t('tools.exportOk'));
      return;
    }
    if (action === 'trigger-import') {
      const inp = document.getElementById('backup-file-input');
      if (inp) inp.click();
      return;
    }
    if (action === 'clear-all') {
      if (!confirm(t('confirmClearAll'))) return;
      await SA.DB.clearAll();
      state.activeMemberId = '';
      localStorage.removeItem(LS.member);
      await loadProfilesAndMemberData();
      renderAll();
      toast(t('allClearedToast'));
      return;
    }
    if (action === 'enable-vault') {
      const pass = prompt(t('tools.passphrasePrompt'));
      if (!pass || pass.length < 4) return toast(t('tools.vaultMinLen'));
      const token = await SA.Crypto.createVaultToken(pass);
      localStorage.setItem(LS.vault, JSON.stringify(token));
      state.ui.vaultEnabled = true;
      renderAll();
      toast(t('tools.vaultEnabled'));
      return;
    }
    if (action === 'disable-vault') {
      const raw = localStorage.getItem(LS.vault);
      if (raw) {
        const pass = prompt(t('tools.passphraseDecrypt'));
        const ok = await SA.Crypto.verifyVaultToken(JSON.parse(raw), pass || '');
        if (!ok) return toast(t('tools.wrongPassphrase'));
      }
      localStorage.removeItem(LS.vault);
      state.ui.vaultEnabled = false;
      state.ui.vaultLocked = false;
      renderAll();
      toast(t('tools.vaultDisabled'));
      return;
    }
    if (action === 'lock-now') {
      if (state.ui.vaultEnabled) {
        state.ui.vaultLocked = true;
        renderVaultScreen();
      }
    }
  }

  async function handleFormSubmit(form, e) {
    e.preventDefault();
    const fd = new FormData(form);

    if (form.id === 'profile-form') {
      const obj = Object.fromEntries(fd.entries());
      if (!obj.name.trim()) return toast(t('errorToast'));
      const saved = await SA.DB.put('profiles', {
        ...obj,
        id: obj.id || undefined,
        name: obj.name.trim(),
        heightCm: obj.heightCm ? Number(obj.heightCm) : ''
      });
      state.activeMemberId = saved.id;
      localStorage.setItem(LS.member, saved.id);
      closeModal();
      await loadProfilesAndMemberData();
      renderAll();
      toast(t('savedToast'));
      return;
    }

    const mid = state.activeMemberId;
    if (!mid) return openProfileModal();

    if (form.id === 'vital-form') {
      const obj = Object.fromEntries(fd.entries());
      await SA.DB.put('vitals', { ...obj, memberId: mid });
      await loadProfilesAndMemberData();
      renderAll();
      toast(t('savedToast'));
      return;
    }
    if (form.id === 'symptom-form') {
      const obj = Object.fromEntries(fd.entries());
      await SA.DB.put('symptoms', { ...obj, memberId: mid, severity: Number(obj.severity || 5) });
      await loadProfilesAndMemberData();
      renderAll();
      toast(t('savedToast'));
      return;
    }
    if (form.id === 'med-form') {
      const obj = Object.fromEntries(fd.entries());
      const slots = fd.getAll('slots');
      await SA.DB.put('medications', {
        ...obj,
        id: obj.id || undefined,
        memberId: mid,
        slots: slots.length ? slots : ['morning'],
        stock: obj.stock !== '' ? Number(obj.stock) : '',
        lowStockAt: obj.lowStockAt !== '' ? Number(obj.lowStockAt) : 7,
        active: true
      });
      state.ui.editingMedId = null;
      await loadProfilesAndMemberData();
      renderAll();
      toast(t('savedToast'));
      return;
    }
    if (form.id === 'diet-form') {
      const obj = Object.fromEntries(fd.entries());
      await SA.DB.put('dietRules', { ...obj, memberId: mid });
      await loadProfilesAndMemberData();
      renderMain();
      toast(t('savedToast'));
      return;
    }
    if (form.id === 'foodlog-form') {
      const obj = Object.fromEntries(fd.entries());
      await SA.DB.put('foodLogs', { ...obj, memberId: mid });
      await loadProfilesAndMemberData();
      renderMain();
      toast(t('savedToast'));
      return;
    }
    if (form.id === 'record-form') {
      const obj = Object.fromEntries(fd.entries());
      const fileInput = form.querySelector('#r-file');
      const fileObj = fileInput && fileInput.files && fileInput.files[0]
        ? await readAndCompressFile(fileInput.files[0])
        : null;
      await SA.DB.put('records', {
        category: obj.category,
        title: obj.title,
        date: obj.date,
        provider: obj.provider,
        findings: obj.findings,
        tags: obj.tags,
        ...(fileObj || {}),
        memberId: mid
      });
      await loadProfilesAndMemberData();
      renderMain();
      toast(t('savedToast'));
      return;
    }
    if (form.id === 'visit-form') {
      const obj = Object.fromEntries(fd.entries());
      await SA.DB.put('visits', { ...obj, memberId: mid });
      await loadProfilesAndMemberData();
      renderAll();
      toast(t('savedToast'));
      return;
    }
    if (form.id === 'question-form') {
      const obj = Object.fromEntries(fd.entries());
      await SA.DB.put('questions', { ...obj, memberId: mid, done: false, createdAt: SA.Modules.todayISO() });
      await loadProfilesAndMemberData();
      renderMain();
      toast(t('savedToast'));
      return;
    }
    if (form.id === 'vaccine-form') {
      const obj = Object.fromEntries(fd.entries());
      await SA.DB.put('vaccines', { ...obj, memberId: mid });
      await loadProfilesAndMemberData();
      renderMain();
      toast(t('savedToast'));
    }
  }

  function bindEvents() {
    // Top bar static controls
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lang = btn.dataset.lang;
        localStorage.setItem(LS.lang, state.lang);
        renderAll();
      });
    });

    document.getElementById('btn-elder').addEventListener('click', () => {
      state.elder = !state.elder;
      localStorage.setItem(LS.elder, state.elder ? '1' : '0');
      renderAll();
    });

    document.getElementById('btn-theme').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem(LS.theme, state.theme);
      renderAll();
    });

    document.getElementById('btn-vault').addEventListener('click', () => {
      if (state.ui.vaultEnabled) {
        state.ui.vaultLocked = true;
        renderVaultScreen();
      } else {
        state.activeTab = 'tools';
        renderHeader();
        renderMain();
      }
    });

    document.getElementById('btn-emergency').addEventListener('click', openEmergencyModal);
    document.getElementById('btn-add-member').addEventListener('click', () => openProfileModal(null));
    document.getElementById('btn-edit-member').addEventListener('click', () => openProfileModal(activeProfile()));
    document.getElementById('footer-about').addEventListener('click', (e) => {
      e.preventDefault();
      openAboutModal();
    });

    document.getElementById('member-select').addEventListener('change', async (e) => {
      state.activeMemberId = e.target.value;
      localStorage.setItem(LS.member, state.activeMemberId);
      state.ui.editingMedId = null;
      await loadProfilesAndMemberData();
      renderAll();
    });

    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
    document.getElementById('modal-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modal-backdrop') closeModal();
    });

    // Vault Unlock Form
    document.getElementById('vault-unlock-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const pass = document.getElementById('vault-pass-input').value;
      const errEl = document.getElementById('vault-error');
      const raw = localStorage.getItem(LS.vault);
      if (!raw) {
        state.ui.vaultLocked = false;
        renderVaultScreen();
        return;
      }
      const ok = await SA.Crypto.verifyVaultToken(JSON.parse(raw), pass);
      if (ok) {
        state.ui.vaultLocked = false;
        errEl.textContent = '';
        document.getElementById('vault-pass-input').value = '';
        renderVaultScreen();
      } else {
        errEl.textContent = t('tools.wrongPassphrase');
      }
    });

    // Delegated clicks inside app shell
    document.body.addEventListener('click', (e) => {
      const target = e.target.closest('[data-action]');
      if (!target) return;
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(target.tagName) && target.type !== 'button' && target.type !== 'submit') return;
      handleActionClick(target, e);
    });

    // Delegated change events
    document.body.addEventListener('change', async (e) => {
      const el = e.target;
      if (el.id === 'backup-file-input' && el.files && el.files[0]) {
        try {
          const text = await el.files[0].text();
          let parsed = JSON.parse(text);
          if (parsed && parsed.format === 'SRK_AAROGYAM_ENC_V1') {
            const pass = prompt(t('tools.passphraseDecrypt'));
            if (!pass) return;
            parsed = await SA.Crypto.decryptJSON(parsed, pass);
          }
          await SA.DB.importAll(parsed, true);
          await loadProfilesAndMemberData();
          renderAll();
          toast(t('tools.importOk'));
        } catch {
          toast(t('tools.importFail'));
        } finally {
          el.value = '';
        }
        return;
      }
      const action = el.dataset.action;
      if (action === 'change-vital-type') {
        state.ui.vitalFormType = el.value;
        renderMain();
      } else if (action === 'filter-sym-code') {
        state.ui.symptomFilterCode = el.value;
        renderMain();
      } else if (action === 'filter-sym-trig') {
        state.ui.symptomFilterTrigger = el.value;
        renderMain();
      } else if (action === 'toggle-question') {
        const q = state.data.questions.find((x) => x.id === el.dataset.id);
        if (q) {
          await SA.DB.put('questions', { ...q, done: el.checked });
          await loadProfilesAndMemberData();
          renderMain();
        }
      }
    });

    // Live input events (search & severity preview)
    document.body.addEventListener('input', (e) => {
      const el = e.target;
      if (el.dataset.action === 'update-sev-preview') {
        const val = Number(el.value || 5);
        state.ui.symptomSeverity = val;
        const readout = document.getElementById('sev-readout');
        const bar = document.getElementById('sev-bar');
        const sevLabel = val <= 3 ? t('symptoms.sevMild') : val <= 6 ? t('symptoms.sevModerate') : t('symptoms.sevSevere');
        const sevCls = val <= 3 ? 'filled-low' : val <= 6 ? 'filled-mid' : 'filled-high';
        if (readout) readout.textContent = `${val}/10 (${sevLabel})`;
        if (bar) bar.innerHTML = Array.from({ length: 10 }, (_, i) => `<span class="sev-seg ${i < val ? sevCls : ''}"></span>`).join('');
      } else if (el.dataset.action === 'search-records') {
        clearTimeout(el._searchTimer);
        el._searchTimer = setTimeout(() => {
          state.ui.recordSearch = el.value;
          const pos = el.selectionStart;
          renderMain();
          const ref = document.getElementById('record-search-input');
          if (ref) {
            ref.focus();
            try { if (pos != null) ref.setSelectionRange(pos, pos); } catch (_) {}
          }
        }, 150);
      }
    });

    // Delegated form submissions
    document.body.addEventListener('submit', (e) => {
      if (e.target && e.target.id && e.target.id !== 'vault-unlock-form') {
        handleFormSubmit(e.target, e);
      }
    });
  }

  async function init() {
    applyThemeAndPrefs();
    bindEvents();
    try {
      await SA.DB.open();
      await loadProfilesAndMemberData();
    } catch (err) {
      console.error('IndexedDB init warning:', err);
      toast('Local storage notice: unable to open database in this browser context.');
    }
    renderAll();

    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  return { init, state };
})();

document.addEventListener('DOMContentLoaded', () => SA.App.init());
