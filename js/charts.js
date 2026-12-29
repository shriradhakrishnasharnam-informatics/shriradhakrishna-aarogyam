/*
 * Shriradhakrishnasharnam Informatics — Shriradhakrishna Software Ecosystem
 * Copyright (C) 2026 B. R. Shriradhakrishnasharnam & Shriradhakrishnasharnam Informatics
 *
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

window.SA = window.SA || {};

SA.Charts = (() => {
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatShortDate(isoDate, lang) {
    if (!isoDate) return '';
    const d = new Date(isoDate + (isoDate.length === 10 ? 'T12:00:00' : ''));
    if (Number.isNaN(d.getTime())) return isoDate;
    const months = {
      en: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
      hi: ['जन','फ़र','मार्च','अप्रै','मई','जून','जुला','अग','सित','अक्तू','नव','दिस'],
      sa: ['जन','फ़र','मार्च','एप्रि','मई','जून','जुलै','अग','सित','अक्तू','नव','दिस']
    };
    const mList = months[lang] || months.en;
    return `${d.getDate()} ${mList[d.getMonth()]}`;
  }

  function renderBPChart(entries, lang, t) {
    const data = entries
      .filter((e) => e.type === 'bp' && Number(e.systolic) > 0 && Number(e.diastolic) > 0)
      .sort((a, b) => (a.date + 'T' + (a.time || '00:00')).localeCompare(b.date + 'T' + (b.time || '00:00')));

    if (data.length === 0) {
      return `<div class="empty-state" style="padding:1.2rem"><p style="margin:0">${esc(t('charts.noBpData'))}</p></div>`;
    }

    const W = 680;
    const H = 250;
    const padL = 48;
    const padR = 38;
    const padT = 20;
    const padB = 42;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const allVals = data.flatMap((d) => [Number(d.systolic), Number(d.diastolic)]);
    const minY = Math.max(40, Math.floor((Math.min(...allVals, 70) - 10) / 10) * 10);
    const maxY = Math.min(240, Math.ceil((Math.max(...allVals, 140) + 10) / 10) * 10);
    const spanY = Math.max(20, maxY - minY);

    const xAt = (i) => (data.length === 1 ? padL + plotW / 2 : padL + (i / (data.length - 1)) * plotW);
    const yAt = (v) => padT + plotH - ((v - minY) / spanY) * plotH;

    let grid = '';
    const ticks = 5;
    for (let i = 0; i <= ticks; i += 1) {
      const val = Math.round(minY + (spanY * i) / ticks);
      const y = yAt(val);
      grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--chart-grid)" stroke-width="1"/>`;
      grid += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="var(--chart-axis)" font-size="11" font-variant-numeric="tabular-nums">${val}</text>`;
    }

    // Subtle educational reference lines (120 / 80 mmHg)
    let refLines = '';
    if (120 >= minY && 120 <= maxY) {
      const y120 = yAt(120);
      refLines += `<line x1="${padL}" y1="${y120}" x2="${W - padR}" y2="${y120}" stroke="var(--chart-ref)" stroke-width="1" stroke-dasharray="3 4" opacity="0.7"/>`;
      refLines += `<text x="${W - padR + 6}" y="${y120 + 3}" text-anchor="start" fill="var(--chart-ref)" font-size="9.5" opacity="0.9">120</text>`;
    }
    if (80 >= minY && 80 <= maxY) {
      const y80 = yAt(80);
      refLines += `<line x1="${padL}" y1="${y80}" x2="${W - padR}" y2="${y80}" stroke="var(--chart-ref)" stroke-width="1" stroke-dasharray="3 4" opacity="0.7"/>`;
      refLines += `<text x="${W - padR + 6}" y="${y80 + 3}" text-anchor="start" fill="var(--chart-ref)" font-size="9.5" opacity="0.9">80</text>`;
    }

    const sysPts = data.map((d, i) => `${xAt(i).toFixed(1)},${yAt(Number(d.systolic)).toFixed(1)}`).join(' ');
    const diaPts = data.map((d, i) => `${xAt(i).toFixed(1)},${yAt(Number(d.diastolic)).toFixed(1)}`).join(' ');

    const xLabelStep = Math.max(1, Math.ceil(data.length / 6));
    let xLabels = '';
    let markers = '';

    data.forEach((d, i) => {
      const x = xAt(i);
      const ySys = yAt(Number(d.systolic));
      const yDia = yAt(Number(d.diastolic));
      const tip = `${d.date} ${d.time || ''} — ${d.systolic}/${d.diastolic} mmHg${d.pulse ? ` • ${d.pulse} bpm` : ''}`;
      // Systolic: filled circle
      markers += `<circle cx="${x.toFixed(1)}" cy="${ySys.toFixed(1)}" r="4.5" fill="var(--chart-sys)" stroke="var(--bg-elev)" stroke-width="1.5"><title>${esc(tip)}</title></circle>`;
      // Diastolic: filled square (grayscale distinguishable!)
      markers += `<rect x="${(x - 4).toFixed(1)}" y="${(yDia - 4).toFixed(1)}" width="8" height="8" fill="var(--chart-dia)" stroke="var(--bg-elev)" stroke-width="1.5"><title>${esc(tip)}</title></rect>`;

      if (i % xLabelStep === 0 || i === data.length - 1) {
        xLabels += `<text x="${x.toFixed(1)}" y="${H - 16}" text-anchor="middle" fill="var(--chart-axis)" font-size="10.5">${esc(formatShortDate(d.date, lang))}</text>`;
      }
    });

    return `
      <div class="chart-container">
        <svg viewBox="0 0 ${W} ${H}" class="chart-svg" role="img" aria-label="${esc(t('charts.bpTitle'))}">
          ${grid}
          ${refLines}
          <polyline fill="none" stroke="var(--chart-sys)" stroke-width="2.6" points="${sysPts}"/>
          <polyline fill="none" stroke="var(--chart-dia)" stroke-width="2.4" stroke-dasharray="6 4" points="${diaPts}"/>
          ${markers}
          ${xLabels}
        </svg>
        <div class="chart-legend">
          <span class="legend-item"><span class="legend-line"></span> ● ${esc(t('vitals.systolic'))} (mmHg)</span>
          <span class="legend-item"><span class="legend-line dashed"></span> ■ ${esc(t('vitals.diastolic'))} (mmHg)</span>
          <span class="legend-item" style="color:var(--text-soft)">┄ 120/80 ${esc(t('charts.refNoteShort'))}</span>
        </div>
      </div>`;
  }

  function renderSingleLineChart(entries, type, valueKey, unit, colorVar, emptyMsg, ariaLabel, lang) {
    const data = entries
      .filter((e) => e.type === type && Number(e[valueKey]) > 0)
      .sort((a, b) => (a.date + 'T' + (a.time || '00:00')).localeCompare(b.date + 'T' + (b.time || '00:00')));

    if (data.length === 0) {
      return `<div class="empty-state" style="padding:1.2rem"><p style="margin:0">${esc(emptyMsg)}</p></div>`;
    }

    const W = 680;
    const H = 220;
    const padL = 56;
    const padR = 26;
    const padT = 22;
    const padB = 40;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const vals = data.map((d) => Number(d[valueKey]));
    let minY = Math.min(...vals);
    let maxY = Math.max(...vals);
    const pad = Math.max(type === 'weight' ? 1.5 : 8, (maxY - minY) * 0.15);
    minY = Math.floor((minY - pad) * 10) / 10;
    maxY = Math.ceil((maxY + pad) * 10) / 10;
    const spanY = Math.max(1, maxY - minY);

    const xAt = (i) => (data.length === 1 ? padL + plotW / 2 : padL + (i / (data.length - 1)) * plotW);
    const yAt = (v) => padT + plotH - ((v - minY) / spanY) * plotH;

    let grid = '';
    const ticks = 4;
    for (let i = 0; i <= ticks; i += 1) {
      const val = minY + (spanY * i) / ticks;
      const y = yAt(val);
      const disp = type === 'weight' ? val.toFixed(1) : Math.round(val);
      grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--chart-grid)" stroke-width="1"/>`;
      grid += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="var(--chart-axis)" font-size="11" font-variant-numeric="tabular-nums">${disp}</text>`;
    }

    const pts = data.map((d, i) => `${xAt(i).toFixed(1)},${yAt(Number(d[valueKey])).toFixed(1)}`).join(' ');
    const areaPts = `${xAt(0).toFixed(1)},${padT + plotH} ${pts} ${xAt(data.length - 1).toFixed(1)},${padT + plotH}`;

    const xLabelStep = Math.max(1, Math.ceil(data.length / 6));
    let xLabels = '';
    let markers = '';

    data.forEach((d, i) => {
      const x = xAt(i);
      const y = yAt(Number(d[valueKey]));
      const tip = `${d.date} ${d.time || ''} — ${d[valueKey]} ${unit}`;
      markers += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="${colorVar}" stroke="var(--bg-elev)" stroke-width="1.5"><title>${esc(tip)}</title></circle>`;
      if (data.length <= 10 || i === data.length - 1 || i === 0) {
        const anchor = data.length === 1 ? 'middle' : i === 0 ? 'start' : i === data.length - 1 ? 'end' : 'middle';
        markers += `<text x="${x.toFixed(1)}" y="${Math.max(13, y - 10).toFixed(1)}" text-anchor="${anchor}" fill="var(--text)" font-size="10.5" font-weight="700">${esc(d[valueKey])}</text>`;
      }
      if (i % xLabelStep === 0 || i === data.length - 1) {
        const xAnchor = data.length === 1 ? 'middle' : i === 0 ? 'start' : i === data.length - 1 ? 'end' : 'middle';
        xLabels += `<text x="${x.toFixed(1)}" y="${H - 14}" text-anchor="${xAnchor}" fill="var(--chart-axis)" font-size="10.5">${esc(formatShortDate(d.date, lang))}</text>`;
      }
    });

    return `
      <div class="chart-container">
        <svg viewBox="0 0 ${W} ${H}" class="chart-svg" role="img" aria-label="${esc(ariaLabel)}">
          ${grid}
          ${data.length > 1 ? `<polygon points="${areaPts}" fill="${colorVar}" opacity="0.1"/>` : ''}
          <polyline fill="none" stroke="${colorVar}" stroke-width="2.6" points="${pts}"/>
          ${markers}
          ${xLabels}
        </svg>
        <div class="chart-legend">
          <span class="legend-item"><span class="legend-line" style="border-top-color:${colorVar}"></span> ● ${esc(ariaLabel)} (${esc(unit)})</span>
        </div>
      </div>`;
  }

  return {
    renderBPChart,
    renderSingleLineChart
  };
})();
