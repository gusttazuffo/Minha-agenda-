/* Minha Agenda — Interface Mobile-First, Telas, Modais, Clima e Widgets */
(function () {
  'use strict';

  const C = window.AgendaCore;
  const PDF = window.AgendaPDF;

  const ICONS = {
    hoje: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    semana: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="3"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    mes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="3"/><line x1="3" y1="10" x2="21" y2="10"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"/></svg>',
    calendario: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="3"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><circle cx="12" cy="15" r="1" fill="currentColor"/></svg>',
    lembretes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    extras: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1 0-2-.5-2.5-1.5"/><path d="M12 6.5v11"/></svg>',
    widget: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    definicoes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6m4-6v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    chevLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
    chevRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    pdf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="14" y2="17"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    undo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>',
    folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2Z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg>'
  };

  let state = C.loadState();
  const initialSP = C.getSaoPauloParts(new Date());

  const ui = {
    view: 'hoje', // 'hoje' | 'semana' | 'mes' | 'lembretes' | 'extras' | 'widget' | 'definicoes' | 'avisos'
    selectedDate: initialSP.dateStr,
    calYear: initialSP.year,
    calMonth: initialSP.month,
    showMonthSummary: false,
    activeFolderId: state.folders[0] ? state.folders[0].id : 'folder-hospital',
    showReceivedExtras: false,
    widgetTestNightBRT: false,
    weatherByDate: {}, // dateStr -> { min, max, label, icon, rainProb }
    weatherLoaded: false,
    weatherFailed: false,
    pdfPreviewOpen: false
  };

  const mainEl = document.getElementById('main-content');
  const modalRoot = document.getElementById('modal-root');
  const toastRoot = document.getElementById('toast-root');
  const sidebarNav = document.getElementById('sidebar-nav');
  const bottomNav = document.getElementById('bottom-nav');

  function esc(str) {
    return String(str === null || str === undefined ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getRefDate() {
    // Normal mode uses real current time. Widget test toggle simulates 22:30 BRT (01:30 UTC next day!)
    return new Date();
  }

  function getWidgetRefDate() {
    if (!ui.widgetTestNightBRT) return new Date();
    const p = C.getSaoPauloParts(new Date());
    // 22:30 America/Sao_Paulo = 01:30 UTC the next day
    const utcMs = Date.UTC(p.year, p.month - 1, p.day + 1, 1, 30, 0);
    return new Date(utcMs);
  }

  function persistAndCheck() {
    C.saveState(state);
    const created = C.runSchedulerCheck(state, getRefDate());
    if (created.length > 0) {
      C.saveState(state);
      dispatchBrowserNotifications(created);
    }
  }

  function dispatchBrowserNotifications(notifs) {
    if (!state.settings.notificacoes_browser) return;
    if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
    for (const n of notifs) {
      try {
        new Notification(n.title, { body: n.body, tag: n.id, icon: './icon.svg' });
      } catch (_) { /* ignore */ }
    }
  }

  /* ==================== Weather (Open-Meteo, Graceful Hide on Error) ==================== */

  function mapWeatherCode(code) {
    if (code === 0) return { label: 'Sol', icon: '☀️' };
    if (code === 1 || code === 2) return { label: 'Sol com nuvens', icon: '🌤️' };
    if (code === 3) return { label: 'Nublado', icon: '☁️' };
    if (code === 45 || code === 48) return { label: 'Neblina', icon: '🌫️' };
    if (code >= 51 && code <= 67) return { label: 'Chuva', icon: '🌧️' };
    if (code >= 71 && code <= 77) return { label: 'Frio intenso', icon: '🌨️' };
    if (code >= 80 && code <= 82) return { label: 'Pancadas de chuva', icon: '🌦️' };
    if (code >= 95) return { label: 'Tempestade', icon: '⛈️' };
    return { label: 'Nublado', icon: '⛅' };
  }

  async function fetchWeather() {
    try {
      const lat = state.settings.cidade_lat;
      const lon = state.settings.cidade_lon;
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
        ui.weatherFailed = true;
        return;
      }
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=America%2FSao_Paulo&forecast_days=10`;
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error('weather-http');
      const data = await res.json();
      const daily = data.daily;
      if (!daily || !Array.isArray(daily.time)) throw new Error('weather-shape');

      const map = {};
      for (let i = 0; i < daily.time.length; i++) {
        const mapped = mapWeatherCode(daily.weathercode[i]);
        map[daily.time[i]] = {
          min: Math.round(daily.temperature_2m_min[i]),
          max: Math.round(daily.temperature_2m_max[i]),
          rainProb: Math.round(daily.precipitation_probability_max[i] || 0),
          label: mapped.label,
          icon: mapped.icon
        };
      }
      ui.weatherByDate = map;
      ui.weatherLoaded = true;
      ui.weatherFailed = false;
      if (ui.view === 'hoje') render();
    } catch (_) {
      // Spec: if forecast fails to load, hide weather block cleanly without breaking layout
      ui.weatherByDate = {};
      ui.weatherFailed = true;
      if (ui.view === 'hoje') render();
    }
  }

  function renderWeatherBlock(dateStr) {
    const w = ui.weatherByDate[dateStr];
    if (!w) return '';
    const umbrella = w.rainProb > 50
      ? `<span class="umbrella-badge">☔ Leva o guarda-chuva</span>`
      : '';
    return `
      <div class="weather-card" aria-label="Previsão do tempo">
        <div class="weather-main">
          <div class="weather-icon" aria-hidden="true">${w.icon}</div>
          <div>
            <div class="weather-city">${esc(state.settings.cidade_clima || 'Francisco Beltrão, PR')}</div>
            <div class="weather-desc">${w.min}° / ${w.max}° · ${esc(w.label)}</div>
          </div>
        </div>
        <div class="weather-right">
          <span class="weather-rain">Chuva: ${w.rainProb}%</span>
          ${umbrella}
        </div>
      </div>
    `;
  }

  /* ==================== Toast ==================== */

  function showToast(message, undoFn) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span>${esc(message)}</span>`;
    if (typeof undoFn === 'function') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'toast-undo';
      btn.textContent = 'Desfazer';
      btn.onclick = () => {
        undoFn();
        el.remove();
      };
      el.appendChild(btn);
    }
    toastRoot.appendChild(el);
    setTimeout(() => {
      if (el.parentNode) el.remove();
    }, undoFn ? 5200 : 3200);
  }

  /* ==================== Navigation ==================== */

  function renderNav() {
    const pendingExtras = C.getGlobalPendingExtras(state.records).items.length;
    const unreadNotifs = state.notifications.filter((n) => !n.read).length;

    const sideItems = [
      { id: 'hoje', label: 'Hoje', icon: ICONS.hoje },
      { id: 'semana', label: 'Semana', icon: ICONS.semana },
      { id: 'mes', label: 'Mês e resumo', icon: ICONS.mes },
      { id: 'lembretes', label: 'Lembretes', icon: ICONS.lembretes },
      { id: 'extras', label: 'Extras a receber', icon: ICONS.extras, count: pendingExtras },
      { id: 'avisos', label: 'Avisos (canal único)', icon: ICONS.lembretes, count: unreadNotifs, countClass: 'red' },
      { id: 'widget', label: 'Widget iPhone', icon: ICONS.widget },
      { id: 'definicoes', label: 'Definições', icon: ICONS.definicoes }
    ];

    sidebarNav.innerHTML = sideItems.map((it) => `
      <button type="button" class="sidebar-btn ${ui.view === it.id ? 'active' : ''}" data-nav="${it.id}">
        ${it.icon}
        <span>${it.label}</span>
        ${it.count ? `<span class="sidebar-count ${it.countClass || ''}">${it.count}</span>` : ''}
      </button>
    `).join('');

    const bottomItems = [
      { id: 'hoje', label: 'Hoje', icon: ICONS.hoje },
      { id: 'semana', label: 'Semana', icon: ICONS.semana },
      { id: 'mes', label: 'Mês', icon: ICONS.mes },
      { id: 'calendario', label: 'Calendário', icon: ICONS.calendario },
      { id: 'lembretes', label: 'Lembretes', icon: ICONS.lembretes },
      { id: 'extras', label: 'Extras', icon: ICONS.extras, count: pendingExtras }
    ];

    bottomNav.innerHTML = bottomItems.map((it) => `
      <button type="button" class="nav-item ${ui.view === it.id ? 'active' : ''}" data-nav="${it.id}">
        ${it.icon}
        <span>${it.label}</span>
        ${it.count ? `<span class="nav-pill-count">${it.count}</span>` : ''}
      </button>
    `).join('');

    const mBadge = document.getElementById('mobile-notif-badge');
    if (mBadge) {
      if (unreadNotifs > 0) {
        mBadge.textContent = String(unreadNotifs);
        mBadge.classList.remove('hidden');
      } else {
        mBadge.classList.add('hidden');
      }
    }

    document.getElementById('btn-mobile-notifs').classList.toggle('active', ui.view === 'avisos');
    document.getElementById('btn-mobile-widget').classList.toggle('active', ui.view === 'widget');
    document.getElementById('btn-mobile-settings').classList.toggle('active', ui.view === 'definicoes');

    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.onclick = () => navigate(btn.dataset.nav);
    });
  }

  function navigate(view) {
    ui.view = view;
    if (view === 'avisos') {
      state.notifications.forEach((n) => { n.read = true; });
      C.saveState(state);
    }
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ==================== Event Card Component ==================== */

  function renderEventCard(item, opts = {}) {
    const colorKey = C.getEffectiveColorKey(item);
    const c = C.COLORS[colorKey] || C.COLORS.compromisso;
    const isOverdue = Boolean(opts.overdue);
    const crossNight = C.isCrossMidnight(item.hora_inicio, item.hora_fim);
    const timeText = item.hora_inicio
      ? `${item.hora_inicio}${item.hora_fim ? ' – ' + item.hora_fim : ''}${crossNight ? ' (+1 dia)' : ''}`
      : (item.tipo === 'folga' ? 'Dia inteiro' : 'Sem horário');

    const extraBadges = [];
    if (item.tipo === 'extra') {
      if (item.recebido) {
        const val = item.valor_recebido !== null && item.valor_recebido !== undefined ? item.valor_recebido : item.valor_previsto;
        extraBadges.push(`<span class="type-badge extra">Recebido: ${esc(C.formatBRL(val))}</span>`);
      } else if (item.valor_previsto !== null && item.valor_previsto !== undefined) {
        extraBadges.push(`<span class="type-badge extra">A receber: ${esc(C.formatBRL(item.valor_previsto))}</span>`);
      } else {
        extraBadges.push(`<span class="type-badge extra">Sem valor</span>`);
      }
    }
    if (item.tipo === 'lembrete' && item.pasta_id) {
      const folder = state.folders.find((f) => f.id === item.pasta_id);
      if (folder) extraBadges.push(`<span class="type-badge lembrete">📁 ${esc(folder.nome)}</span>`);
    }

    const doneBadge = item.tipo === 'compromisso' && item.feito
      ? `<span class="type-badge feito">✓ Feito</span>`
      : '';

    const actions = [];
    if (item.virtual) {
      actions.push(`<button type="button" class="btn btn-soft btn-sm" data-action="mark-folga" data-date="${item.data}">🌴 Marcar folga neste dia</button>`);
      actions.push(`<button type="button" class="btn btn-soft btn-sm" data-action="override-scale" data-date="${item.data}">${ICONS.edit} Ajustar horário</button>`);
    } else {
      if (item.tipo !== 'folga') {
        actions.push(
          `<button type="button" class="btn ${item.feito ? 'btn-done-active' : 'btn-soft'} btn-sm" data-action="toggle-done" data-id="${item.id}">
            ${ICONS.check} ${item.feito ? 'Feito (desmarcar)' : 'Marcar feito'}
          </button>`
        );
      }
      if (item.tipo === 'extra' && !item.recebido) {
        if (item.valor_previsto !== null && item.valor_previsto !== undefined) {
          actions.push(`<button type="button" class="btn btn-extra btn-sm" data-action="mark-received" data-id="${item.id}">Marcar recebido</button>`);
        } else {
          actions.push(`<button type="button" class="btn btn-extra btn-sm" data-action="launch-receipt" data-id="${item.id}">Lançar recebimento</button>`);
        }
      } else if (item.tipo === 'extra' && item.recebido) {
        actions.push(`<button type="button" class="btn btn-soft btn-sm" data-action="undo-received" data-id="${item.id}">${ICONS.undo} Desfazer recebimento</button>`);
      }
      actions.push(`<button type="button" class="btn btn-soft btn-sm" data-action="edit" data-id="${item.id}">${ICONS.edit} Editar</button>`);
      actions.push(`<button type="button" class="btn btn-danger btn-sm" data-action="delete" data-id="${item.id}">${ICONS.trash} Excluir</button>`);
    }

    return `
      <article class="event-card type-${item.tipo} ${item.feito ? 'is-done' : ''}">
        <div class="event-card-top">
          <div class="event-icon-box" aria-hidden="true">${c.icon}</div>
          <div class="event-body">
            <div class="event-badges">
              <span class="type-badge ${colorKey}"><span class="dot dot-${colorKey}"></span>${item.tipo === 'compromisso' && item.feito ? 'Compromisso' : C.COLORS[item.tipo].label}</span>
              ${item.isScale ? '<span class="type-badge scale">Escala 12x36</span>' : ''}
              ${isOverdue ? '<span class="type-badge overdue">Atrasado</span>' : ''}
              ${doneBadge}
              ${extraBadges.join('')}
            </div>
            <h3 class="event-title">${esc(item.titulo)}</h3>
            <div class="event-meta">
              ${opts.showDate && item.data ? `<span>${ICONS.semana} ${esc(C.formatDateShortBR(item.data))}</span>` : ''}
              <span>${ICONS.clock} ${esc(timeText)}</span>
              ${item.local ? `<span>${ICONS.pin} ${esc(item.local)}</span>` : ''}
            </div>
            ${item.observacao && !item.isScale ? `<p class="event-note">${esc(item.observacao)}</p>` : ''}
          </div>
        </div>
        <div class="event-actions">${actions.join('')}</div>
      </article>
    `;
  }

  /* ==================== Screen 1: Hoje ==================== */

  function renderHoje() {
    const ref = getRefDate();
    const sp = C.getSaoPauloParts(ref);
    const today = sp.dateStr;
    const greeting = C.getGreetingByHour(sp.hour);
    const dateLabel = C.formatDateFullPT(today);
    const items = C.getItemsForDate(today, state);
    const emenda = C.detectEmenda(today, state);
    const overdue = items.filter((it) => C.isRecordOverdue(it, ref));
    const regular = items.filter((it) => !C.isRecordOverdue(it, ref));
    const hasFolga = items.some((r) => r.tipo === 'folga');
    const hasShift = items.some((r) => r.tipo === 'plantao');
    const nn = C.getNowAndNext(state, ref);

    let dayChip = '';
    if (hasFolga) dayChip = `<span class="status-chip"><span class="dot dot-folga"></span>Folga marcada</span>`;
    else if (hasShift) dayChip = `<span class="status-chip"><span class="dot dot-plantao"></span>Dia de plantão</span>`;
    else dayChip = `<span class="status-chip">Dia livre de plantão</span>`;

    const hasBoth = Boolean(nn.current && nn.next);
    const nowSlot = nn.current ? `
      <div class="now-next-slot">
        <div class="slot-label"><span class="dot dot-${C.getEffectiveColorKey(nn.current.item)}"></span>Acontecendo agora</div>
        <p class="slot-title">${esc(nn.current.item.titulo)}</p>
        <span class="slot-meta">${esc(nn.current.item.hora_inicio)}${nn.current.item.hora_fim ? ' – ' + esc(nn.current.item.hora_fim) : ''}${nn.current.item.local ? ' · ' + esc(nn.current.item.local) : ''}</span>
        <span class="countdown-pill">Termina ${C.formatCountdown(nn.current.minutesLeft)}</span>
      </div>
    ` : '';

    let nextSlot = '';
    if (nn.next) {
      const nextDateHint = nn.next.isToday ? 'Hoje' : C.formatDateShortBR(nn.next.dateStr);
      nextSlot = `
        <div class="now-next-slot">
          <div class="slot-label"><span class="dot dot-${C.getEffectiveColorKey(nn.next.item)}"></span>Próximo · ${esc(nextDateHint)}</div>
          <p class="slot-title">${esc(nn.next.item.titulo)}</p>
          <span class="slot-meta">${esc(nn.next.item.hora_inicio)}${nn.next.item.local ? ' · ' + esc(nn.next.item.local) : ''}</span>
          <span class="countdown-pill">Começa ${C.formatCountdown(nn.next.minutesUntil)}</span>
        </div>
      `;
    } else {
      nextSlot = `
        <div class="now-next-slot">
          <div class="slot-label">Agora e próximo</div>
          <p class="slot-title">Tudo tranquilo por aqui</p>
          <span class="slot-meta">Nenhum próximo registro com horário agendado.</span>
        </div>
      `;
    }

    const anchorBanner = !state.settings.data_ancora ? `
      <div class="info-banner">
        <div>
          <strong>Escala 12x36 ainda não configurada.</strong><br/>
          Defina a data âncora para que os plantões apareçam automaticamente dia sim, dia não.
        </div>
        <button type="button" class="btn btn-soft btn-sm" id="btn-go-anchor">Configurar</button>
      </div>
    ` : '';

    mainEl.innerHTML = `
      <div class="stack">
        <section class="greeting-card">
          <div class="greeting-top">
            <div>
              <h1 class="greeting-title">${greeting}</h1>
              <p class="greeting-date">${esc(dateLabel)}</p>
            </div>
            <span class="tz-pill">${sp.timeStr} · SP</span>
          </div>
          <div class="greeting-status">
            ${dayChip}
            <span class="status-chip">${items.filter((i) => i.tipo !== 'folga').length} ${items.filter((i) => i.tipo !== 'folga').length === 1 ? 'registro' : 'registros'} hoje</span>
          </div>
          ${renderWeatherBlock(today)}
        </section>

        <section class="now-next-card" aria-label="Agora e próximo">
          <div class="now-next-grid ${hasBoth ? 'has-both' : ''}">
            ${nowSlot}
            ${nextSlot}
          </div>
        </section>

        ${anchorBanner}

        ${emenda.detected ? `
          <div class="emenda-alert" role="status">
            ${ICONS.alert}
            <span>${esc(emenda.message)}</span>
          </div>
        ` : ''}

        ${overdue.length > 0 ? `
          <section class="overdue-section" aria-label="Itens atrasados">
            <div class="section-heading">
              <h2 class="section-title overdue-title">${ICONS.alert} Atrasados</h2>
              <span class="count-tag">${overdue.length}</span>
            </div>
            <div class="event-list">
              ${overdue.map((it) => renderEventCard(it, { overdue: true })).join('')}
            </div>
          </section>
        ` : ''}

        <section class="stack" style="gap:10px">
          <div class="section-heading">
            <h2 class="section-title">Agenda de hoje</h2>
            <span class="count-tag">${regular.length}</span>
          </div>
          ${regular.length > 0
            ? `<div class="event-list">${regular.map((it) => renderEventCard(it)).join('')}</div>`
            : `<div class="empty-state">
                <div class="empty-icon">☀️</div>
                <p class="empty-title">Nenhum registro para hoje</p>
                <p class="empty-text">Toque no botão <strong>+</strong> para adicionar um plantão, extra, folga, compromisso ou lembrete.</p>
                <button type="button" class="btn btn-primary btn-sm" id="btn-empty-add">${ICONS.plus} Criar primeiro registro</button>
              </div>`
          }
        </section>
      </div>
    `;

    const goAnchor = document.getElementById('btn-go-anchor');
    if (goAnchor) goAnchor.onclick = () => navigate('definicoes');
    const emptyAdd = document.getElementById('btn-empty-add');
    if (emptyAdd) emptyAdd.onclick = () => openRecordModal({ defaultDate: today });
    bindCardActions();
  }

  /* ==================== Screen 2: Semana ==================== */

  function renderSemana() {
    const today = C.getSaoPauloToday(getRefDate());
    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = C.addDays(today, i);
      days.push(d);
    }

    const stripHtml = days.map((d) => {
      const p = C.parseDateStr(d);
      const wd = C.WEEKDAYS_SHORT_PT[C.getWeekday(d)];
      const dots = C.getDotsForDate(d, state);
      return `
        <button type="button" class="week-day-pill ${d === today ? 'is-today' : ''} ${ui.selectedDate === d ? 'is-selected' : ''}" data-week-day="${d}">
          <span class="week-day-name">${wd}</span>
          <span class="week-day-num">${C.pad2(p.day)}</span>
          <span class="dots-row">
            ${dots.map((k) => `<span class="dot dot-${k}"></span>`).join('')}
          </span>
        </button>
      `;
    }).join('');

    const groupsHtml = days.map((d) => {
      const items = C.getItemsForDate(d, state);
      const emenda = C.detectEmenda(d, state);
      return `
        <section class="day-group" id="week-group-${d}">
          <div class="day-group-header">
            <h2 class="day-group-title">
              ${esc(C.formatDateDayLabelPT(d, today))}
              ${d === today ? '<span class="today-badge">Hoje</span>' : ''}
            </h2>
            <button type="button" class="btn btn-soft btn-sm" data-add-date="${d}">${ICONS.plus} Novo</button>
          </div>
          ${emenda.detected ? `<div class="emenda-alert">${ICONS.alert}<span>${esc(emenda.message)}</span></div>` : ''}
          ${items.length > 0
            ? `<div class="event-list">${items.map((it) => renderEventCard(it)).join('')}</div>`
            : `<div class="card" style="padding:12px 14px; color:var(--text-muted); font-size:13px;">Dia livre.</div>`
          }
        </section>
      `;
    }).join('');

    mainEl.innerHTML = `
      <div class="stack">
        <div class="view-header">
          <div>
            <h1 class="view-title">Semana</h1>
            <p class="view-subtitle">Faixa colorida e próximos 7 dias</p>
          </div>
        </div>
        <div class="week-strip" role="tablist" aria-label="Próximos 7 dias">${stripHtml}</div>
        <div class="stack" style="gap:18px; margin-top:4px">${groupsHtml}</div>
      </div>
    `;

    document.querySelectorAll('[data-week-day]').forEach((btn) => {
      btn.onclick = () => {
        ui.selectedDate = btn.dataset.weekDay;
        const target = document.getElementById(`week-group-${ui.selectedDate}`);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        renderNav();
        document.querySelectorAll('[data-week-day]').forEach((b) =>
          b.classList.toggle('is-selected', b.dataset.weekDay === ui.selectedDate)
        );
      };
    });
    document.querySelectorAll('[data-add-date]').forEach((btn) => {
      btn.onclick = () => openRecordModal({ defaultDate: btn.dataset.addDate });
    });
    bindCardActions();
  }

  /* ==================== Screen 3: Mês & Resumo ==================== */

  function renderMonthSummaryCard() {
    const sum = C.getMonthSummary(ui.calYear, ui.calMonth, state);
    const monthLabel = C.formatMonthYearPT(ui.calYear, ui.calMonth);
    return `
      <section class="card stack" style="gap:14px" aria-label="Resumo do mês">
        <div class="view-header" style="margin-bottom:0">
          <div>
            <h2 class="settings-title" style="font-size:18px; text-transform:capitalize;">Resumo · ${esc(monthLabel)}</h2>
            <p class="view-subtitle">Extras contabilizados pela data do extra (mês de referência).</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="btn-generate-pdf">${ICONS.pdf} Gerar PDF</button>
        </div>

        <div class="summary-grid five">
          <div class="stat-tile tint-plantao">
            <span class="stat-label">Plantões</span>
            <span class="stat-value">${sum.plantoesCount}</span>
          </div>
          <div class="stat-tile tint-extra">
            <span class="stat-label">Extras</span>
            <span class="stat-value">${sum.extrasCount}</span>
          </div>
          <div class="stat-tile tint-folga">
            <span class="stat-label">Folgas</span>
            <span class="stat-value">${sum.folgasCount}</span>
          </div>
          <div class="stat-tile tint-compromisso">
            <span class="stat-label">Compromissos</span>
            <span class="stat-value">${sum.compromissosCount}</span>
          </div>
          <div class="stat-tile tint-lembrete">
            <span class="stat-label">Lembretes</span>
            <span class="stat-value">${sum.lembretesCount}</span>
          </div>
        </div>

        <div class="summary-grid four">
          <div class="stat-tile tint-extra">
            <span class="stat-label">Extras no mês</span>
            <span class="stat-value">${sum.extrasCount}</span>
          </div>
          <div class="stat-tile tint-extra">
            <span class="stat-label">Total recebido</span>
            <span class="stat-value" style="font-size:17px">${esc(C.formatBRL(sum.extrasRecebido))}</span>
          </div>
          <div class="stat-tile tint-extra">
            <span class="stat-label">Ainda a receber</span>
            <span class="stat-value" style="font-size:17px">${esc(C.formatBRL(sum.extrasAReceber))}</span>
          </div>
          <div class="stat-tile tint-extra">
            <span class="stat-label">Sem valor</span>
            <span class="stat-value">${sum.extrasSemValor}</span>
          </div>
        </div>

        <div class="folga-note-box">${esc(sum.folgaText)}</div>
      </section>
    `;
  }

  function renderMes() {
    const today = C.getSaoPauloToday(getRefDate());
    const year = ui.calYear;
    const month = ui.calMonth;
    const firstDateStr = `${year}-${C.pad2(month)}-01`;
    const firstWeekday = C.getWeekday(firstDateStr);
    const totalDays = C.getDaysInMonth(year, month);

    const cells = [];
    for (let i = 0; i < firstWeekday; i++) {
      cells.push('<div class="cal-cell empty"></div>');
    }
    for (let d = 1; d <= totalDays; d++) {
      const dateStr = `${year}-${C.pad2(month)}-${C.pad2(d)}`;
      const dots = C.getDotsForDate(dateStr, state);
      const isToday = dateStr === today;
      const isSel = dateStr === ui.selectedDate;
      cells.push(`
        <button type="button" class="cal-cell ${isToday ? 'is-today' : ''} ${isSel ? 'is-selected' : ''}" data-cal-date="${dateStr}">
          <span class="cal-cell-num">${d}</span>
          <span class="dots-row">${dots.map((k) => `<span class="dot dot-${k}"></span>`).join('')}</span>
        </button>
      `);
    }

    const selItems = C.getItemsForDate(ui.selectedDate, state);
    const selEmenda = C.detectEmenda(ui.selectedDate, state);
    const selWeather = renderWeatherBlock(ui.selectedDate);

    mainEl.innerHTML = `
      <div class="stack">
        <div class="view-header">
          <div>
            <h1 class="view-title">Mês</h1>
            <p class="view-subtitle">Toque em um dia para ver ou adicionar itens</p>
          </div>
          <button type="button" class="btn btn-soft btn-sm" id="btn-toggle-summary">
            ${ICONS.pdf} ${ui.showMonthSummary ? 'Ocultar resumo' : 'Resumo e PDF'}
          </button>
        </div>

        ${ui.showMonthSummary ? renderMonthSummaryCard() : ''}

        <section class="calendar-card">
          <div class="calendar-nav">
            <button type="button" class="icon-btn" id="btn-prev-month" aria-label="Mês anterior">${ICONS.chevLeft}</button>
            <h2 class="calendar-month-label">${esc(C.formatMonthYearPT(year, month))}</h2>
            <button type="button" class="icon-btn" id="btn-next-month" aria-label="Próximo mês">${ICONS.chevRight}</button>
          </div>
          <div class="calendar-weekdays">
            ${C.WEEKDAYS_INITIAL_PT.map((w) => `<span>${w}</span>`).join('')}
          </div>
          <div class="calendar-grid">${cells.join('')}</div>
          <div class="cal-legend">
            <span><i class="dot dot-plantao"></i>Plantão</span>
            <span><i class="dot dot-extra"></i>Extra</span>
            <span><i class="dot dot-folga"></i>Folga (só em dia de plantão)</span>
            <span><i class="dot dot-compromisso"></i>Compromisso</span>
            <span><i class="dot dot-feito"></i>Feito</span>
            <span><i class="dot dot-lembrete"></i>Lembrete</span>
          </div>
        </section>

        ${!ui.showMonthSummary ? renderMonthSummaryCard() : ''}

        <section class="stack" style="gap:10px">
          <div class="section-heading">
            <h2 class="section-title" style="text-transform:capitalize;">${esc(C.formatDateDayLabelPT(ui.selectedDate, today))}</h2>
            <button type="button" class="btn btn-primary btn-sm" id="btn-add-selected">${ICONS.plus} Adicionar neste dia</button>
          </div>
          ${selWeather}
          ${selEmenda.detected ? `<div class="emenda-alert">${ICONS.alert}<span>${esc(selEmenda.message)}</span></div>` : ''}
          ${selItems.length > 0
            ? `<div class="event-list">${selItems.map((it) => renderEventCard(it)).join('')}</div>`
            : `<div class="card" style="padding:18px; text-align:center; color:var(--text-muted); font-size:13px;">Nenhum registro neste dia.</div>`
          }
        </section>
      </div>
    `;

    document.getElementById('btn-prev-month').onclick = () => {
      if (ui.calMonth === 1) { ui.calMonth = 12; ui.calYear -= 1; }
      else ui.calMonth -= 1;
      ui.selectedDate = `${ui.calYear}-${C.pad2(ui.calMonth)}-01`;
      render();
    };
    document.getElementById('btn-next-month').onclick = () => {
      if (ui.calMonth === 12) { ui.calMonth = 1; ui.calYear += 1; }
      else ui.calMonth += 1;
      ui.selectedDate = `${ui.calYear}-${C.pad2(ui.calMonth)}-01`;
      render();
    };
    document.getElementById('btn-toggle-summary').onclick = () => {
      ui.showMonthSummary = !ui.showMonthSummary;
      render();
    };
    document.getElementById('btn-add-selected').onclick = () => openRecordModal({ defaultDate: ui.selectedDate });
    const pdfBtn = document.getElementById('btn-generate-pdf');
    if (pdfBtn) pdfBtn.onclick = () => openPdfModal(ui.calYear, ui.calMonth);

    document.querySelectorAll('[data-cal-date]').forEach((btn) => {
      btn.onclick = () => {
        ui.selectedDate = btn.dataset.calDate;
        render();
      };
    });
    bindCardActions();
  }

  /* ==================== Screen 4: Lembretes (Pastas) ==================== */

  function renderLembretes() {
    if (!state.folders.some((f) => f.id === ui.activeFolderId) && state.folders.length > 0) {
      ui.activeFolderId = state.folders[0].id;
    }
    const activeFolder = state.folders.find((f) => f.id === ui.activeFolderId);
    const items = state.records
      .filter((r) => r.tipo === 'lembrete' && r.pasta_id === ui.activeFolderId)
      .sort((a, b) => {
        if (a.feito !== b.feito) return a.feito ? 1 : -1;
        const da = a.data || '9999-99-99';
        const db = b.data || '9999-99-99';
        if (da !== db) return da.localeCompare(db);
        return (a.hora_inicio || '').localeCompare(b.hora_inicio || '');
      });

    const foldersHtml = state.folders.map((f) => {
      const count = state.records.filter((r) => r.tipo === 'lembrete' && r.pasta_id === f.id && !r.feito).length;
      return `
        <button type="button" class="folder-chip ${f.id === ui.activeFolderId ? 'active' : ''}" data-folder="${f.id}">
          ${ICONS.folder} ${esc(f.nome)} <span class="count-tag">${count}</span>
        </button>
      `;
    }).join('');

    mainEl.innerHTML = `
      <div class="stack">
        <div class="view-header">
          <div>
            <h1 class="view-title">Lembretes</h1>
            <p class="view-subtitle">Aviso automático 45 min antes · canal único</p>
          </div>
          <div class="folder-header-actions">
            <button type="button" class="btn btn-soft btn-sm" id="btn-new-folder">${ICONS.plus} Nova pasta</button>
            <button type="button" class="btn btn-primary btn-sm" id="btn-new-reminder">${ICONS.plus} Novo lembrete</button>
          </div>
        </div>

        <div class="folders-bar">${foldersHtml}</div>

        ${activeFolder ? `
          <div class="section-heading">
            <h2 class="section-title"><span class="dot dot-lembrete"></span>${esc(activeFolder.nome)}</h2>
            <div style="display:flex; gap:6px">
              <button type="button" class="btn btn-soft btn-sm" id="btn-rename-folder">${ICONS.edit} Renomear</button>
              <button type="button" class="btn btn-danger btn-sm" id="btn-delete-folder">${ICONS.trash} Excluir pasta</button>
            </div>
          </div>
        ` : ''}

        ${items.length > 0
          ? `<div class="event-list">${items.map((it) => renderEventCard(it, { showDate: Boolean(it.data) })).join('')}</div>`
          : `<div class="empty-state">
              <div class="empty-icon">🔔</div>
              <p class="empty-title">Nenhum lembrete nesta pasta</p>
              <p class="empty-text">Crie um lembrete solto ou com data e hora (para entrar no resumo do dia e no aviso de 45 minutos).</p>
              <button type="button" class="btn btn-primary btn-sm" id="btn-empty-reminder">${ICONS.plus} Adicionar lembrete</button>
            </div>`
        }
      </div>
    `;

    document.querySelectorAll('[data-folder]').forEach((b) => {
      b.onclick = () => {
        ui.activeFolderId = b.dataset.folder;
        render();
      };
    });
    document.getElementById('btn-new-folder').onclick = () => openFolderModal();
    document.getElementById('btn-new-reminder').onclick = () => openRecordModal({ defaultType: 'lembrete', defaultFolderId: ui.activeFolderId });
    const er = document.getElementById('btn-empty-reminder');
    if (er) er.onclick = () => openRecordModal({ defaultType: 'lembrete', defaultFolderId: ui.activeFolderId });
    const rf = document.getElementById('btn-rename-folder');
    if (rf && activeFolder) rf.onclick = () => openFolderModal(activeFolder);
    const df = document.getElementById('btn-delete-folder');
    if (df && activeFolder) {
      df.onclick = () => {
        const hasItems = state.records.some((r) => r.tipo === 'lembrete' && r.pasta_id === activeFolder.id);
        if (hasItems) {
          showToast('Só é possível excluir pastas vazias. Remova ou mova os lembretes primeiro.');
          return;
        }
        if (state.folders.length <= 1) {
          showToast('Mantenha pelo menos uma pasta de lembretes.');
          return;
        }
        openConfirmModal({
          title: 'Excluir pasta?',
          message: `Deseja excluir a pasta vazia "${activeFolder.nome}"?`,
          confirmLabel: 'Excluir pasta',
          danger: true,
          onConfirm: () => {
            state.folders = state.folders.filter((f) => f.id !== activeFolder.id);
            ui.activeFolderId = state.folders[0].id;
            persistAndCheck();
            showToast('Pasta excluída.');
            render();
          }
        });
      };
    }
    bindCardActions();
  }

  /* ==================== Screen 5: Extras a receber (GLOBAL — Bug 1 Fixed!) ==================== */

  function renderExtras() {
    const global = C.getGlobalPendingExtras(state.records);
    const received = C.getRecentReceivedExtras(state.records);

    mainEl.innerHTML = `
      <div class="stack">
        <div class="view-header">
          <div>
            <h1 class="view-title">Extras a receber</h1>
            <p class="view-subtitle">Lista global de todos os meses (independente do mês aberto no calendário)</p>
          </div>
          <button type="button" class="btn btn-extra btn-sm" id="btn-new-extra">${ICONS.plus} Novo extra</button>
        </div>

        <section class="extras-hero">
          <div>
            <div class="extras-hero-label">Total devido (com valor lançado)</div>
            <p class="extras-hero-amount">${esc(C.formatBRL(global.totalDevido))}</p>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:8px;">
            <span class="status-chip">${global.comValorCount} com valor</span>
            <span class="status-chip">${global.semValorCount} sem valor</span>
          </div>
        </section>

        ${global.items.length > 0
          ? `<div class="event-list">${global.items.map((it) => renderEventCard(it, { showDate: true })).join('')}</div>`
          : `<div class="empty-state">
              <div class="empty-icon">🪙</div>
              <p class="empty-title">Nenhum extra pendente</p>
              <p class="empty-text">Quando você cadastrar um extra ainda não recebido (em qualquer mês), ele aparece aqui ordenado do mais antigo para o mais recente.</p>
            </div>`
        }

        ${received.length > 0 ? `
          <section class="stack" style="gap:10px; margin-top:8px">
            <div class="section-heading">
              <h2 class="section-title">Recebidos (${received.length})</h2>
              <button type="button" class="btn btn-soft btn-sm" id="btn-toggle-received">${ui.showReceivedExtras ? 'Ocultar' : 'Mostrar'}</button>
            </div>
            ${ui.showReceivedExtras
              ? `<div class="event-list">${received.map((it) => renderEventCard(it, { showDate: true })).join('')}</div>`
              : ''
            }
          </section>
        ` : ''}
      </div>
    `;

    document.getElementById('btn-new-extra').onclick = () => openRecordModal({ defaultType: 'extra' });
    const tr = document.getElementById('btn-toggle-received');
    if (tr) {
      tr.onclick = () => {
        ui.showReceivedExtras = !ui.showReceivedExtras;
        render();
      };
    }
    bindCardActions();
  }

  /* ==================== Screen 6: Widget iPhone (Solid #1f1f23) ==================== */

  function renderCalendario() {
    const today = C.getSaoPauloToday(getRefDate());
    const year = ui.calYear;
    const month = ui.calMonth;
    const firstDateStr = `${year}-${C.pad2(month)}-01`;
    const firstWeekday = C.getWeekday(firstDateStr);
    const totalDays = C.getDaysInMonth(year, month);

    const cells = [];
    for (let i = 0; i < firstWeekday; i++) {
      cells.push('<div class="w-day"></div>');
    }
    for (let d = 1; d <= totalDays; d++) {
      const ds = `${year}-${C.pad2(month)}-${C.pad2(d)}`;
      const dots = C.getDotsForDate(ds, state);
      cells.push(`
        <button type="button" class="w-day ${ds === today ? 'is-today' : ''}" data-cal-date="${ds}" style="background:none;border:none;cursor:pointer;font:inherit;color:inherit;">
          <span class="w-num">${d}</span>
          <span class="w-dots">
            ${dots.map((k) => `<span class="w-dot" style="background:${C.COLORS[k].main}"></span>`).join('')}
          </span>
        </button>
      `);
    }

    mainEl.innerHTML = `
      <div class="stack">
        <div class="view-header">
          <div>
            <h1 class="view-title">Calendário</h1>
            <p class="view-subtitle">Toque em um dia para abrir aquele dia no Mês</p>
          </div>
        </div>

        <section class="calendar-card">
          <div class="calendar-nav">
            <button type="button" class="icon-btn" id="btn-cal-prev" aria-label="Mês anterior">${ICONS.chevLeft}</button>
            <h2 class="calendar-month-label">${esc(C.formatMonthYearPT(year, month))}</h2>
            <button type="button" class="icon-btn" id="btn-cal-next" aria-label="Próximo mês">${ICONS.chevRight}</button>
          </div>
          <div style="display:flex; justify-content:center; padding:8px 0 4px;">
            <div class="ios-widget size-large">
              <p class="widget-month-title">${esc(C.MONTHS_PT[month - 1])}</p>
              <div class="widget-weekdays">
                ${C.WEEKDAYS_INITIAL_PT.map((w) => `<span>${w}</span>`).join('')}
              </div>
              <div class="widget-days">${cells.join('')}</div>
            </div>
          </div>
          <div class="cal-legend">
            <span><i class="dot dot-plantao"></i>Plantão</span>
            <span><i class="dot dot-extra"></i>Extra</span>
            <span><i class="dot dot-folga"></i>Folga (só em dia de plantão)</span>
            <span><i class="dot dot-compromisso"></i>Compromisso</span>
            <span><i class="dot dot-feito"></i>Feito</span>
            <span><i class="dot dot-lembrete"></i>Lembrete</span>
          </div>
        </section>
      </div>
    `;

    document.getElementById('btn-cal-prev').onclick = () => {
      if (ui.calMonth === 1) { ui.calMonth = 12; ui.calYear -= 1; }
      else { ui.calMonth -= 1; }
      render();
    };
    document.getElementById('btn-cal-next').onclick = () => {
      if (ui.calMonth === 12) { ui.calMonth = 1; ui.calYear += 1; }
      else { ui.calMonth += 1; }
      render();
    };
    document.querySelectorAll('[data-cal-date]').forEach((btn) => {
      btn.onclick = () => {
        ui.selectedDate = btn.dataset.calDate;
        navigate('mes');
      };
    });
  }

  function renderIosCalendarWidget(size) {
    const ref = getWidgetRefDate();
    const sp = C.getSaoPauloParts(ref);
    const year = sp.year;
    const month = sp.month;
    const todayStr = sp.dateStr;
    const firstWeekday = C.getWeekday(`${year}-${C.pad2(month)}-01`);
    const totalDays = C.getDaysInMonth(year, month);

    const cells = [];
    for (let i = 0; i < firstWeekday; i++) {
      cells.push('<div class="w-day"></div>');
    }
    for (let d = 1; d <= totalDays; d++) {
      const ds = `${year}-${C.pad2(month)}-${C.pad2(d)}`;
      const dots = C.getDotsForDate(ds, state);
      cells.push(`
        <div class="w-day ${ds === todayStr ? 'is-today' : ''}">
          <span class="w-num">${d}</span>
          <span class="w-dots">
            ${dots.map((k) => `<span class="w-dot" style="background:${C.COLORS[k].main}"></span>`).join('')}
          </span>
        </div>
      `);
    }

    return `
      <div class="ios-widget size-${size}" data-open-agenda title="Toque para abrir a agenda completa">
        <p class="widget-month-title">${esc(C.MONTHS_PT[month - 1])}</p>
        <div class="widget-weekdays">
          ${C.WEEKDAYS_INITIAL_PT.map((w) => `<span>${w}</span>`).join('')}
        </div>
        <div class="widget-days">${cells.join('')}</div>
      </div>
    `;
  }

  function renderWidget() {
    const ref = getWidgetRefDate();
    const sp = C.getSaoPauloParts(ref);
    const nn = C.getNowAndNext(state, ref);
    const todayItems = C.getItemsForDate(sp.dateStr, state);

    const todayRows = todayItems.slice(0, 3).map((it) => {
      const ck = C.getEffectiveColorKey(it);
      return `
        <div class="widget-today-row">
          <span class="dot dot-${ck}"></span>
          <span style="font-variant-numeric:tabular-nums; color:#A6A6B0;">${esc(it.hora_inicio || 'Dia')}</span>
          <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${esc(it.titulo)}</span>
        </div>
      `;
    }).join('');

    mainEl.innerHTML = `
      <div class="stack widget-showcase">
        <div class="view-header">
          <div>
            <h1 class="view-title">Widget do iPhone</h1>
            <p class="view-subtitle">Calendário da agenda · Fundo sólido #1f1f23 · Atualiza a cada 15 min</p>
          </div>
          <button type="button" class="btn ${ui.widgetTestNightBRT ? 'btn-primary' : 'btn-soft'} btn-sm" id="btn-test-night">
            ${ui.widgetTestNightBRT ? 'Voltar para hora real' : 'Simular 22:30 BRT (pós-21h)'}
          </button>
        </div>

        <div class="info-banner">
          <div>
            <strong>Hoje no widget:</strong> ${esc(C.formatDateBR(sp.dateStr))} às ${sp.timeStr} (<code>America/Sao_Paulo</code>).
            ${ui.widgetTestNightBRT ? ' (Simulação ativa: em UTC já é o dia seguinte, mas a pílula branca permanece no dia correto de São Paulo!)' : ''}
          </div>
        </div>

        <div class="widget-grid">
          <div>
            <div class="widget-label">Pequeno</div>
            ${renderIosCalendarWidget('small')}
          </div>
          <div>
            <div class="widget-label">Médio</div>
            ${renderIosCalendarWidget('medium')}
          </div>
        </div>

        <div class="widget-grid">
          <div>
            <div class="widget-label">Grande</div>
            ${renderIosCalendarWidget('large')}
          </div>
          <div>
            <div class="widget-label">Complementar · Agenda de hoje</div>
            <div class="widget-today-card" data-open-agenda title="Toque para abrir a agenda completa">
              <div class="widget-today-header">
                <strong style="font-size:15px;">Agenda de hoje</strong>
                <span style="font-size:12px; color:#A6A6B0;">${esc(C.formatDateShortBR(sp.dateStr))}</span>
              </div>
              <div style="font-size:12px; color:#C8C8D2; margin-bottom:8px;">
                ${nn.next ? `Próximo: ${esc(nn.next.item.titulo)} (${C.formatCountdown(nn.next.minutesUntil)})` : 'Sem próximo compromisso'}
              </div>
              ${todayRows || '<div style="font-size:12px; color:#8E8E98;">Nenhum item hoje.</div>'}
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('btn-test-night').onclick = () => {
      ui.widgetTestNightBRT = !ui.widgetTestNightBRT;
      render();
    };
    document.querySelectorAll('[data-open-agenda]').forEach((w) => {
      w.onclick = () => navigate('hoje');
    });
  }

  /* ==================== Screen 7: Avisos (Canal Único) ==================== */

  function renderAvisos() {
    mainEl.innerHTML = `
      <div class="stack">
        <div class="view-header">
          <div>
            <h1 class="view-title">Avisos (canal único)</h1>
            <p class="view-subtitle">Lembretes 45 min antes e resumo diário às 06:00 (America/Sao_Paulo)</p>
          </div>
          <div style="display:flex; gap:8px;">
            <button type="button" class="btn btn-soft btn-sm" id="btn-run-check">Verificar agora</button>
            ${state.notifications.length > 0 ? '<button type="button" class="btn btn-danger btn-sm" id="btn-clear-notifs">Limpar</button>' : ''}
          </div>
        </div>

        <div class="info-banner">
          <div>
            <strong>Canal único ativo:</strong> sem cópia em WhatsApp ou outro mensageiro. A checagem roda a cada 30 minutos (e ao abrir o app) sem descartar lembretes atrasados.
          </div>
        </div>

        ${state.notifications.length > 0
          ? `<div class="stack" style="gap:10px">
              ${state.notifications.map((n) => `
                <article class="notif-item ${n.late ? 'is-late' : ''}">
                  <div class="notif-item-top">
                    <span>${n.kind === 'resumo' ? '☀️ Resumo diário' : '🔔 Lembrete 45 min'}${n.late ? ' · Atrasado' : ''}</span>
                    <span>${esc(C.formatDateTimeSP(new Date(n.createdAt)).replace(' (America/Sao_Paulo)', ''))}</span>
                  </div>
                  <strong>${esc(n.title)}</strong>
                  <div class="notif-item-body">${esc(n.body)}</div>
                </article>
              `).join('')}
            </div>`
          : `<div class="empty-state">
              <div class="empty-icon">🔕</div>
              <p class="empty-title">Nenhum aviso por enquanto</p>
              <p class="empty-text">Os lembretes automáticos (45 min antes) e o resumo diário das 06:00 aparecerão somente aqui neste canal único.</p>
            </div>`
        }
      </div>
    `;

    document.getElementById('btn-run-check').onclick = () => {
      const created = C.runSchedulerCheck(state, getRefDate());
      C.saveState(state);
      dispatchBrowserNotifications(created);
      showToast(created.length > 0 ? `${created.length} aviso(s) gerado(s).` : 'Nenhum novo aviso pendente.');
      render();
    };
    const clr = document.getElementById('btn-clear-notifs');
    if (clr) {
      clr.onclick = () => {
        state.notifications = [];
        C.saveState(state);
        render();
      };
    }
  }

  /* ==================== Screen 8: Definições ==================== */

  function renderDefinicoes() {
    const s = state.settings;
    mainEl.innerHTML = `
      <div class="stack">
        <div class="view-header">
          <div>
            <h1 class="view-title">Definições</h1>
            <p class="view-subtitle">Escala 12x36, clima e canal único de lembretes</p>
          </div>
        </div>

        <section class="settings-section">
          <h2 class="settings-title">Escala 12x36</h2>
          <p class="form-hint">
            Informe um dia conhecido de plantão (data âncora). Os plantões se alternam automaticamente dia sim, dia não (diferença par em dias).
            <br/><em>Exemplo de referência:</em> com âncora <strong>01/12/2026</strong>, dezembro/2026 cai nos dias ímpares e janeiro/2027 nos dias pares.
          </p>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="set-anchor">Data âncora</label>
              <input id="set-anchor" type="date" class="form-input" value="${esc(s.data_ancora || '')}" />
            </div>
            <div class="form-group">
              <label class="form-label" for="set-turno">Turno habitual</label>
              <select id="set-turno" class="form-select">
                <option value="diurno" ${s.turno_padrao === 'diurno' ? 'selected' : ''}>Diurno (07:00–19:00)</option>
                <option value="noturno" ${s.turno_padrao === 'noturno' ? 'selected' : ''}>Noturno (19:00–07:00)</option>
              </select>
            </div>
          </div>
          <p class="form-hint">⚠️ Mudar a data âncora recalcula toda a escala e revalida todas as folgas marcadas sem apagar nada em silêncio.</p>
          <div style="display:flex; flex-wrap:wrap; gap:8px;">
            <button type="button" class="btn btn-primary btn-sm" id="btn-save-anchor">Salvar escala</button>
            ${s.data_ancora ? '<button type="button" class="btn btn-soft btn-sm" id="btn-clear-anchor">Limpar âncora</button>' : ''}
          </div>
        </section>

        <section class="settings-section">
          <h2 class="settings-title">Clima do dia</h2>
          <div class="form-group">
            <label class="form-label" for="set-city">Cidade de referência</label>
            <input id="set-city" type="text" class="form-input" value="${esc(s.cidade_clima)}" placeholder="Ex.: Francisco Beltrão, PR" />
            <span class="form-hint">Quando a chance de chuva for maior que 50%, o selo "Leva o guarda-chuva" aparece no card do dia.</span>
          </div>
          <div>
            <button type="button" class="btn btn-primary btn-sm" id="btn-save-city">Atualizar cidade</button>
          </div>
        </section>

        <section class="settings-section">
          <h2 class="settings-title">Lembretes e canal único</h2>
          <p class="form-hint">
            • Antecedência fixa: <strong>${s.lembrete_minutos} minutos antes</strong> de cada item com horário.<br/>
            • Canal principal: <strong>${esc(s.canal_principal)}</strong> (sem cópia em WhatsApp ou outro mensageiro).<br/>
            • Checagem automática a cada <strong>30 minutos</strong>, sem descartar lembretes atrasados.<br/>
            • Resumo diário todos os dias às <strong>${esc(s.resumo_diario_hora)}</strong> (<code>America/Sao_Paulo</code>).
          </p>
          <label class="checkbox-row">
            <input type="checkbox" id="set-browser-notif" ${s.notificacoes_browser ? 'checked' : ''} />
            <span>Permitir também notificações do navegador / sistema</span>
          </label>
        </section>

        <section class="settings-section">
          <h2 class="settings-title">Dados</h2>
          <p class="form-hint">Seus registros ficam salvos localmente neste dispositivo (sem login compartilhado).</p>
          <div style="display:flex; flex-wrap:wrap; gap:8px;">
            <button type="button" class="btn btn-soft btn-sm" id="btn-export-json">Exportar backup (.json)</button>
            <button type="button" class="btn btn-danger btn-sm" id="btn-reset-all">Apagar todos os registros</button>
          </div>
        </section>
      </div>
    `;

    document.getElementById('btn-save-anchor').onclick = () => {
      const newAnchor = document.getElementById('set-anchor').value;
      const newTurno = document.getElementById('set-turno').value;
      handleAnchorChange(newAnchor, newTurno);
    };

    const clrAnchor = document.getElementById('btn-clear-anchor');
    if (clrAnchor) {
      clrAnchor.onclick = () => handleAnchorChange('', state.settings.turno_padrao);
    }

    document.getElementById('btn-save-city').onclick = async () => {
      const cityName = document.getElementById('set-city').value.trim();
      if (!cityName) return;
      state.settings.cidade_clima = cityName;
      if (cityName.toLowerCase().includes('francisco beltr')) {
        state.settings.cidade_lat = -26.0811;
        state.settings.cidade_lon = -53.0550;
      } else {
        try {
          const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=pt`);
          if (res.ok) {
            const data = await res.json();
            if (data.results && data.results[0]) {
              state.settings.cidade_lat = data.results[0].latitude;
              state.settings.cidade_lon = data.results[0].longitude;
            }
          }
        } catch (_) { /* keep existing coords gracefully */ }
      }
      C.saveState(state);
      fetchWeather();
      showToast('Cidade de clima atualizada.');
    };

    document.getElementById('set-browser-notif').onchange = async (e) => {
      if (e.target.checked && typeof Notification !== 'undefined' && Notification.permission === 'default') {
        try {
          const perm = await Notification.requestPermission();
          if (perm !== 'granted') {
            e.target.checked = false;
            showToast('Permissão de notificação negada no navegador.');
            return;
          }
        } catch (_) {
          e.target.checked = false;
          return;
        }
      }
      state.settings.notificacoes_browser = e.target.checked;
      C.saveState(state);
      showToast(e.target.checked ? 'Notificações ativadas neste dispositivo.' : 'Notificações desativadas.');
    };

    document.getElementById('btn-export-json').onclick = () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `minha-agenda-backup-${C.getSaoPauloToday(getRefDate())}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    };

    document.getElementById('btn-reset-all').onclick = () => {
      openConfirmModal({
        title: 'Apagar todos os registros?',
        message: 'Isso removerá todos os compromissos, extras, folgas, plantões manuais e lembretes, voltando o app ao estado vazio.',
        confirmLabel: 'Apagar tudo',
        danger: true,
        onConfirm: () => {
          state = C.createEmptyState();
          C.saveState(state);
          showToast('Aplicativo resetado (vazio).');
          render();
        }
      });
    };
  }

  /* ==================== Bug 3 Fix: Anchor Change & Folga Revalidation ==================== */

  function handleAnchorChange(newAnchor, newTurno) {
    const invalid = C.getInvalidFolgasForAnchor(newAnchor, state.records);
    if (invalid.length === 0) {
      state.settings.data_ancora = newAnchor;
      state.settings.turno_padrao = newTurno;
      persistAndCheck();
      showToast(newAnchor ? 'Escala 12x36 salva e recalculada.' : 'Âncora removida.');
      render();
      return;
    }

    // Open explicit revalidation modal — NEVER silently delete folgas!
    openRevalidateFolgasModal(newAnchor, newTurno, invalid);
  }

  function openRevalidateFolgasModal(newAnchor, newTurno, invalidFolgas) {
    const decisions = {};
    invalidFolgas.forEach((f) => {
      decisions[f.id] = {
        action: newAnchor ? 'move' : 'remove',
        targetDate: newAnchor ? C.getNearestShiftDay(f.data, newAnchor) : ''
      };
    });

    function paint() {
      const itemsHtml = invalidFolgas.map((f) => {
        const dec = decisions[f.id];
        return `
          <div class="reval-item">
            <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap;">
              <strong>${esc(f.titulo || 'Folga')} · ${esc(C.formatDateBR(f.data))}</strong>
              <span class="type-badge folga">Não é mais plantão</span>
            </div>
            <div class="form-row" style="grid-template-columns: 1fr 1fr;">
              <select class="form-select" data-reval-action="${f.id}">
                ${newAnchor ? `<option value="move" ${dec.action === 'move' ? 'selected' : ''}>Mover para dia de plantão</option>` : ''}
                <option value="remove" ${dec.action === 'remove' ? 'selected' : ''}>Remover folga</option>
              </select>
              ${dec.action === 'move' && newAnchor
                ? `<input type="date" class="form-input" data-reval-date="${f.id}" value="${esc(dec.targetDate)}" />`
                : `<div class="form-hint" style="display:flex; align-items:center;">Será removida ao confirmar</div>`
              }
            </div>
          </div>
        `;
      }).join('');

      openModal(`
        <div class="modal-header">
          <h2 class="modal-title">Revalidar folgas marcadas</h2>
          <button type="button" class="icon-btn" data-close-modal aria-label="Fechar">${ICONS.close}</button>
        </div>
        <div class="modal-body">
          <p class="form-hint" style="color:var(--text);">
            Com a nova âncora ${newAnchor ? `<strong>${esc(C.formatDateBR(newAnchor))}</strong>` : '(removida)'}, 
            <strong>${invalidFolgas.length}</strong> folga(s) deixaram de cair em dia de plantão. Nada foi apagado automaticamente — escolha o que fazer com cada uma:
          </p>
          <div id="reval-error" class="form-error hidden"></div>
          ${itemsHtml}
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-soft" data-close-modal>Cancelar</button>
          <button type="button" class="btn btn-primary" id="btn-apply-reval">Aplicar escolhas</button>
        </div>
      `);

      modalRoot.querySelectorAll('[data-reval-action]').forEach((sel) => {
        sel.onchange = () => {
          decisions[sel.dataset.revalAction].action = sel.value;
          paint();
        };
      });
      modalRoot.querySelectorAll('[data-reval-date]').forEach((inp) => {
        inp.onchange = () => {
          decisions[inp.dataset.revalDate].targetDate = inp.value;
        };
      });
      document.getElementById('btn-apply-reval').onclick = () => {
        const errEl = document.getElementById('reval-error');
        for (const f of invalidFolgas) {
          const dec = decisions[f.id];
          if (dec.action === 'move') {
            if (!dec.targetDate || !C.isScaleShiftDay(dec.targetDate, newAnchor)) {
              errEl.textContent = `A data escolhida para "${f.titulo}" (${C.formatDateBR(dec.targetDate)}) não é dia de plantão pela nova âncora.`;
              errEl.classList.remove('hidden');
              return;
            }
          }
        }
        // Apply decisions
        for (const f of invalidFolgas) {
          const dec = decisions[f.id];
          if (dec.action === 'remove') {
            state.records = state.records.filter((r) => r.id !== f.id);
          } else {
            const target = state.records.find((r) => r.id === f.id);
            if (target) {
              target.data = dec.targetDate;
              target.atualizado_em = new Date().toISOString();
            }
          }
        }
        state.settings.data_ancora = newAnchor;
        state.settings.turno_padrao = newTurno;
        persistAndCheck();
        closeModal();
        showToast('Nova âncora salva e folgas revalidadas.');
        render();
      };
    }

    paint();
  }

  /* ==================== Modal Helpers ==================== */

  function openModal(html) {
    modalRoot.innerHTML = `<div class="modal-sheet">${html}</div>`;
    modalRoot.classList.remove('hidden');
    modalRoot.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.onclick = closeModal;
    });
    modalRoot.onclick = (e) => {
      if (e.target === modalRoot) closeModal();
    };
  }

  function closeModal() {
    modalRoot.classList.add('hidden');
    modalRoot.innerHTML = '';
  }

  function openConfirmModal({ title, message, confirmLabel, danger, onConfirm }) {
    openModal(`
      <div class="modal-header">
        <h2 class="modal-title">${esc(title)}</h2>
        <button type="button" class="icon-btn" data-close-modal aria-label="Fechar">${ICONS.close}</button>
      </div>
      <div class="modal-body">
        <p style="margin:0; font-size:14px; color:var(--text-secondary);">${esc(message)}</p>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-soft" data-close-modal>Cancelar</button>
        <button type="button" class="btn ${danger ? 'btn-danger' : 'btn-primary'}" id="btn-confirm-yes">${esc(confirmLabel || 'Confirmar')}</button>
      </div>
    `);
    document.getElementById('btn-confirm-yes').onclick = () => {
      closeModal();
      onConfirm();
    };
  }

  /* ==================== New / Edit Record Modal ==================== */

  function openRecordModal(opts = {}) {
    const existing = opts.record || null;
    const isEdit = Boolean(existing);
    const today = C.getSaoPauloToday(getRefDate());

    let draft = {
      tipo: existing ? existing.tipo : (opts.defaultType || 'compromisso'),
      titulo: existing ? existing.titulo : (opts.defaultTitle || ''),
      data: existing ? existing.data : (opts.defaultDate || today),
      hora_inicio: existing ? (existing.hora_inicio || '') : (opts.defaultStart || ''),
      hora_fim: existing ? (existing.hora_fim || '') : (opts.defaultEnd || ''),
      local: existing ? (existing.local || '') : '',
      observacao: existing ? (existing.observacao || '') : '',
      valor_raw: existing && existing.valor_previsto !== null && existing.valor_previsto !== undefined
        ? String(existing.valor_previsto).replace('.', ',')
        : '',
      pasta_id: existing ? (existing.pasta_id || state.folders[0].id) : (opts.defaultFolderId || ui.activeFolderId || state.folders[0].id)
    };

    function paintForm() {
      const isExtra = draft.tipo === 'extra';
      const isFolga = draft.tipo === 'folga';
      const isLemb = draft.tipo === 'lembrete';
      const isPlantao = draft.tipo === 'plantao';

      const dateParts = C.parseDateStr(draft.data || today);
      const folgasMonth = dateParts ? C.getFolgasInMonth(state.records, dateParts.year, dateParts.month) : [];
      const folgaCountExcludingSelf = folgasMonth.filter((r) => !existing || r.id !== existing.id).length;

      const parsedVal = C.parseBRL(draft.valor_raw);
      let valPreviewHtml = '';
      if (isExtra && !parsedVal.empty) {
        if (!parsedVal.valid) {
          valPreviewHtml = `<div class="form-error" style="padding:6px 10px; font-size:12px;">Valor inválido. Use ex.: 350,50 ou 350.50 ou 1.350,50</div>`;
        } else {
          valPreviewHtml = `<div class="form-preview">Valor interpretado: <strong>${esc(parsedVal.formatted)}</strong>${parsedVal.ambiguous ? ' (ponto tratado como milhar; use vírgula para centavos)' : ''}</div>`;
        }
      }

      const scaleWarn = isPlantao && draft.data && C.isScaleShiftDay(draft.data, state.settings.data_ancora) && (!existing || existing.tipo !== 'plantao' || existing.data !== draft.data) && !opts.overrideScale
        ? `<div class="emenda-alert">${ICONS.alert}<span>Este dia já está coberto pela escala 12x36. Para evitar duplicar plantões, ajuste o horário pelo card da escala ou escolha outro dia.</span></div>`
        : '';

      openModal(`
        <div class="modal-header">
          <h2 class="modal-title">${isEdit ? 'Editar registro' : 'Novo registro'}</h2>
          <button type="button" class="icon-btn" data-close-modal aria-label="Fechar">${ICONS.close}</button>
        </div>
        <div class="modal-body">
          <div id="form-error-box" class="form-error hidden"></div>

          <div class="form-group">
            <label class="form-label">Tipo</label>
            <div class="type-selector">
              ${['plantao', 'extra', 'folga', 'compromisso', 'lembrete'].map((t) => `
                <button type="button" class="type-option ${draft.tipo === t ? 'active' : ''}" data-type="${t}">
                  <span style="font-size:18px; line-height:1">${C.COLORS[t].icon}</span>
                  <span>${C.COLORS[t].label}</span>
                </button>
              `).join('')}
            </div>
          </div>

          ${isExtra ? `
            <div class="extra-highlight-box">
              <label class="form-label" for="rec-valor" style="color:var(--ink-extra);">Quanto vou ganhar por este extra (R$)</label>
              <input id="rec-valor" type="text" inputmode="decimal" class="form-input" style="background:#FFFFFF;" value="${esc(draft.valor_raw)}" placeholder="Ex.: 350,00 ou 350.50 (pode deixar vazio)" />
              <div id="rec-valor-preview">${valPreviewHtml}</div>
              <span class="form-hint" style="color:rgba(79,58,0,0.78);">Opcional: se ficar vazio, entra como "sem valor" até você lançar o recebimento.</span>
            </div>
          ` : ''}

          ${isLemb ? `
            <div class="form-group">
              <label class="form-label" for="rec-pasta">Pasta do lembrete</label>
              <select id="rec-pasta" class="form-select">
                ${state.folders.map((f) => `<option value="${f.id}" ${draft.pasta_id === f.id ? 'selected' : ''}>${esc(f.nome)}</option>`).join('')}
              </select>
            </div>
          ` : ''}

          ${isFolga ? `
            <div class="folga-note-box">
              ${esc(C.getFolgaStatusText(folgaCountExcludingSelf))}
            </div>
          ` : ''}

          ${scaleWarn}

          <div class="form-group">
            <label class="form-label" for="rec-titulo">O que vai acontecer (título) *</label>
            <input id="rec-titulo" type="text" class="form-input" value="${esc(draft.titulo)}" placeholder="${isFolga ? 'Ex.: Folga / Assistência' : isExtra ? 'Ex.: Extra - UTI noite' : isPlantao ? 'Ex.: Plantão UTI' : isLemb ? 'Ex.: Trocar crachá' : 'Ex.: Consulta'}" />
          </div>

          <div class="form-group">
            <label class="form-label" for="rec-data">Data ${isLemb ? '(opcional para lembrete solto)' : '*'}</label>
            <input id="rec-data" type="date" class="form-input" value="${esc(draft.data)}" />
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="rec-inicio">Hora de início ${(isFolga || isLemb) ? '(opcional)' : '*'}</label>
              <input id="rec-inicio" type="time" class="form-input" value="${esc(draft.hora_inicio)}" />
            </div>
            <div class="form-group">
              <label class="form-label" for="rec-fim">Hora de fim (opcional)</label>
              <input id="rec-fim" type="time" class="form-input" value="${esc(draft.hora_fim)}" />
            </div>
          </div>
          <span class="form-hint">Turnos noturnos podem terminar após a meia-noite (ex.: 19:00 até 07:00).</span>

          <div class="form-group">
            <label class="form-label" for="rec-local">Local (opcional)</label>
            <input id="rec-local" type="text" class="form-input" value="${esc(draft.local)}" placeholder="Ex.: Hospital, setor, consultório..." />
          </div>

          <div class="form-group">
            <label class="form-label" for="rec-obs">Observação (opcional)</label>
            <textarea id="rec-obs" class="form-textarea" placeholder="Nota curta...">${esc(draft.observacao)}</textarea>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-soft" data-close-modal>Cancelar</button>
          <button type="button" class="btn ${isExtra ? 'btn-extra' : 'btn-primary'}" id="btn-save-record">${isEdit ? 'Salvar alterações' : 'Salvar'}</button>
        </div>
      `);

      // Bind live draft updates
      modalRoot.querySelectorAll('[data-type]').forEach((btn) => {
        btn.onclick = () => {
          syncDraftInputs();
          draft.tipo = btn.dataset.type;
          if (draft.tipo === 'folga' && !draft.titulo) draft.titulo = 'Folga / Assistência';
          if (draft.tipo === 'plantao' && !draft.hora_inicio) {
            const def = C.getShiftHoursForDefault(state.settings.turno_padrao);
            draft.hora_inicio = def.hora_inicio;
            draft.hora_fim = def.hora_fim;
          }
          paintForm();
        };
      });

      const valInput = document.getElementById('rec-valor');
      if (valInput) {
        valInput.oninput = () => {
          draft.valor_raw = valInput.value;
          const pv = C.parseBRL(draft.valor_raw);
          const pvEl = document.getElementById('rec-valor-preview');
          if (pvEl) {
            if (pv.empty) pvEl.innerHTML = '';
            else if (!pv.valid) pvEl.innerHTML = `<div class="form-error" style="padding:6px 10px; font-size:12px;">Valor inválido. Use ex.: 350,50 ou 350.50 ou 1.350,50</div>`;
            else pvEl.innerHTML = `<div class="form-preview">Valor interpretado: <strong>${esc(pv.formatted)}</strong>${pv.ambiguous ? ' (ponto tratado como milhar)' : ''}</div>`;
          }
        };
      }

      const dataInp = document.getElementById('rec-data');
      if (dataInp) {
        dataInp.onchange = () => {
          syncDraftInputs();
          if (draft.tipo === 'folga' || draft.tipo === 'plantao') paintForm();
        };
      }

      document.getElementById('btn-save-record').onclick = saveDraft;
    }

    function syncDraftInputs() {
      const t = document.getElementById('rec-titulo'); if (t) draft.titulo = t.value;
      const d = document.getElementById('rec-data'); if (d) draft.data = d.value;
      const hi = document.getElementById('rec-inicio'); if (hi) draft.hora_inicio = hi.value;
      const hf = document.getElementById('rec-fim'); if (hf) draft.hora_fim = hf.value;
      const l = document.getElementById('rec-local'); if (l) draft.local = l.value;
      const o = document.getElementById('rec-obs'); if (o) draft.observacao = o.value;
      const v = document.getElementById('rec-valor'); if (v) draft.valor_raw = v.value;
      const p = document.getElementById('rec-pasta'); if (p) draft.pasta_id = p.value;
    }

    function showErr(msg) {
      const box = document.getElementById('form-error-box');
      if (box) {
        box.textContent = msg;
        box.classList.remove('hidden');
        box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }

    function saveDraft() {
      syncDraftInputs();
      const titulo = draft.titulo.trim() || (draft.tipo === 'folga' ? 'Folga / Assistência' : '');
      if (!titulo) return showErr('Informe o título (o que vai acontecer).');

      if (draft.tipo !== 'lembrete' && !draft.data) {
        return showErr('Informe a data do registro.');
      }
      if (draft.tipo !== 'folga' && draft.tipo !== 'lembrete' && !draft.hora_inicio) {
        return showErr('Informe a hora de início.');
      }

      // Folga validation: MUST be a shift day under the configured anchor!
      if (draft.tipo === 'folga') {
        if (!state.settings.data_ancora) {
          return showErr('Configure primeiro a data âncora da escala 12x36 nas Definições para poder marcar folga sobre um dia de plantão.');
        }
        if (!C.isScaleShiftDay(draft.data, state.settings.data_ancora)) {
          return showErr(`O dia ${C.formatDateBR(draft.data)} não é dia de plantão pela escala 12x36. Folga só pode ser marcada em dia que seria de plantão.`);
        }
        const dp = C.parseDateStr(draft.data);
        const monthFolgas = C.getFolgasInMonth(state.records, dp.year, dp.month).filter((r) => !existing || r.id !== existing.id);
        const alreadyFolgaSameDay = monthFolgas.some((r) => r.data === draft.data);
        if (alreadyFolgaSameDay) {
          return showErr(`Já existe uma folga marcada no dia ${C.formatDateBR(draft.data)}.`);
        }
        if (monthFolgas.length >= 4) {
          return showErr('Este mês já atingiu o limite de 4 espaços de marcação de folga.');
        }
      }

      // Plantão validation: never duplicate a scale day!
      if (draft.tipo === 'plantao' && !opts.overrideScale) {
        const sameDayManual = state.records.some(
          (r) => r.tipo === 'plantao' && r.data === draft.data && (!existing || r.id !== existing.id)
        );
        if (sameDayManual) {
          return showErr(`Já existe um plantão manual cadastrado em ${C.formatDateBR(draft.data)}.`);
        }
        if (C.isScaleShiftDay(draft.data, state.settings.data_ancora) && (!existing || existing.tipo !== 'plantao' || existing.data !== draft.data)) {
          return showErr(`O dia ${C.formatDateBR(draft.data)} já está coberto pela escala 12x36. Para evitar duplicar o plantão, edite o horário pelo próprio card da escala.`);
        }
      }

      // Extra value parsing (Bug 2 fixed!)
      let valorPrevisto = null;
      if (draft.tipo === 'extra') {
        const parsed = C.parseBRL(draft.valor_raw);
        if (!parsed.valid) {
          return showErr('Valor do extra inválido. Exemplos aceitos: 350,50 · 350.50 · 1.350,50.');
        }
        valorPrevisto = parsed.empty ? null : parsed.value;
      }

      const nowIso = new Date().toISOString();
      if (isEdit) {
        const target = state.records.find((r) => r.id === existing.id);
        if (target) {
          target.tipo = draft.tipo;
          target.titulo = titulo;
          target.data = draft.data || '';
          target.hora_inicio = draft.hora_inicio || '';
          target.hora_fim = draft.hora_fim || '';
          target.local = draft.local.trim();
          target.observacao = draft.observacao.trim();
          target.atualizado_em = nowIso;
          if (draft.tipo === 'extra') {
            target.valor_previsto = valorPrevisto;
            if (target.recebido === undefined) target.recebido = false;
            if (target.valor_recebido === undefined) target.valor_recebido = null;
            if (target.data_recebimento === undefined) target.data_recebimento = null;
            if (target.recebido && (target.valor_recebido === null || target.valor_recebido === undefined)) {
              target.valor_recebido = valorPrevisto;
            }
          }
          if (draft.tipo === 'lembrete') {
            target.pasta_id = draft.pasta_id;
          }
          // Reset reminder if time changed
          if (target.data !== existing.data || target.hora_inicio !== existing.hora_inicio) {
            target.lembrete_enviado = false;
          }
        }
        showToast('Registro atualizado.');
      } else {
        const rec = {
          id: C.generateId(draft.tipo),
          tipo: draft.tipo,
          titulo,
          data: draft.data || '',
          hora_inicio: draft.hora_inicio || '',
          hora_fim: draft.hora_fim || '',
          local: draft.local.trim(),
          observacao: draft.observacao.trim(),
          feito: false,
          lembrete_enviado: false,
          criado_em: nowIso,
          atualizado_em: nowIso
        };
        if (draft.tipo === 'extra') {
          rec.valor_previsto = valorPrevisto;
          rec.recebido = false;
          rec.valor_recebido = null;
          rec.data_recebimento = null;
        }
        if (draft.tipo === 'lembrete') {
          rec.pasta_id = draft.pasta_id || state.folders[0].id;
        }
        state.records.push(rec);
        showToast(`${C.COLORS[draft.tipo].label} adicionado.`);
      }

      persistAndCheck();
      closeModal();
      render();
    }

    paintForm();
  }

  /* ==================== Extra Receipt Mini-Form ==================== */

  function openLaunchReceiptModal(record, isEditingDateOnly) {
    const today = C.getSaoPauloToday(getRefDate());
    const initialRaw = record.valor_previsto !== null && record.valor_previsto !== undefined
      ? String(record.valor_previsto).replace('.', ',')
      : '';

    openModal(`
      <div class="modal-header">
        <h2 class="modal-title">${isEditingDateOnly ? 'Marcar recebido' : 'Lançar recebimento'}</h2>
        <button type="button" class="icon-btn" data-close-modal aria-label="Fechar">${ICONS.close}</button>
      </div>
      <div class="modal-body">
        <p style="margin:0; font-size:14px;"><strong>${esc(record.titulo)}</strong> · ${esc(C.formatDateShortBR(record.data))}</p>
        <div id="rcp-error" class="form-error hidden"></div>
        <div class="form-group">
          <label class="form-label" for="rcp-valor">Valor recebido (R$)</label>
          <input id="rcp-valor" type="text" inputmode="decimal" class="form-input" value="${esc(initialRaw)}" placeholder="Ex.: 350,00 ou 350.50" />
          <div id="rcp-preview"></div>
        </div>
        <div class="form-group">
          <label class="form-label" for="rcp-data">Data do recebimento</label>
          <input id="rcp-data" type="date" class="form-input" value="${today}" />
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-soft" data-close-modal>Cancelar</button>
        <button type="button" class="btn btn-extra" id="btn-save-rcp">Confirmar recebimento</button>
      </div>
    `);

    const vInp = document.getElementById('rcp-valor');
    const prevEl = document.getElementById('rcp-preview');
    function updatePreview() {
      const pv = C.parseBRL(vInp.value);
      if (pv.empty) prevEl.innerHTML = '';
      else if (!pv.valid) prevEl.innerHTML = `<div class="form-error" style="padding:6px 10px; font-size:12px;">Valor inválido.</div>`;
      else prevEl.innerHTML = `<div class="form-preview">Valor interpretado: <strong>${esc(pv.formatted)}</strong></div>`;
    }
    vInp.oninput = updatePreview;
    updatePreview();

    document.getElementById('btn-save-rcp').onclick = () => {
      const pv = C.parseBRL(vInp.value);
      const err = document.getElementById('rcp-error');
      if (pv.empty || !pv.valid) {
        err.textContent = 'Informe um valor recebido válido (ex.: 350,50 ou 350.50).';
        err.classList.remove('hidden');
        return;
      }
      const rDate = document.getElementById('rcp-data').value || today;
      const target = state.records.find((r) => r.id === record.id);
      if (target) {
        target.valor_previsto = pv.value;
        target.valor_recebido = pv.value;
        target.recebido = true;
        target.data_recebimento = rDate;
        target.atualizado_em = new Date().toISOString();
      }
      persistAndCheck();
      closeModal();
      showToast(`Recebimento de ${C.formatBRL(pv.value)} lançado!`, () => {
        if (target) {
          target.recebido = false;
          target.valor_recebido = null;
          target.data_recebimento = null;
          persistAndCheck();
          render();
        }
      });
      render();
    };
  }

  /* ==================== Folder Modal ==================== */

  function openFolderModal(existing) {
    openModal(`
      <div class="modal-header">
        <h2 class="modal-title">${existing ? 'Renomear pasta' : 'Nova pasta de lembretes'}</h2>
        <button type="button" class="icon-btn" data-close-modal aria-label="Fechar">${ICONS.close}</button>
      </div>
      <div class="modal-body">
        <div id="fld-err" class="form-error hidden"></div>
        <div class="form-group">
          <label class="form-label" for="fld-name">Nome da pasta</label>
          <input id="fld-name" type="text" class="form-input" value="${esc(existing ? existing.nome : '')}" placeholder="Ex.: Casa, Viagem, Cursos..." />
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-soft" data-close-modal>Cancelar</button>
        <button type="button" class="btn btn-primary" id="btn-save-folder">${existing ? 'Salvar nome' : 'Criar pasta'}</button>
      </div>
    `);
    document.getElementById('btn-save-folder').onclick = () => {
      const name = document.getElementById('fld-name').value.trim();
      if (!name) {
        const err = document.getElementById('fld-err');
        err.textContent = 'Digite um nome para a pasta.';
        err.classList.remove('hidden');
        return;
      }
      if (existing) {
        const target = state.folders.find((f) => f.id === existing.id);
        if (target) target.nome = name;
        showToast('Pasta renomeada.');
      } else {
        const nf = { id: C.generateId('folder'), nome: name, fixa: false };
        state.folders.push(nf);
        ui.activeFolderId = nf.id;
        showToast(`Pasta "${name}" criada.`);
      }
      C.saveState(state);
      closeModal();
      render();
    };
  }

  /* ==================== PDF Preview & Download Modal ==================== */

  function openPdfModal(year, month) {
    const ref = getRefDate();
    const buckets = C.getMonthPdfBuckets(year, month, state, ref);
    const { pastOrDone, upcoming, summary } = buckets;
    const monthLabel = C.formatMonthYearPT(year, month);

    function renderMiniList(list) {
      if (list.length === 0) return `<p class="form-hint">Nenhum registro nesta parte do mês.</p>`;
      return list.map((it) => {
        const ck = C.getEffectiveColorKey(it);
        const col = C.COLORS[ck];
        const time = it.hora_inicio ? `${it.hora_inicio}${it.hora_fim ? '–' + it.hora_fim : ''}` : (it.tipo === 'folga' ? 'Dia inteiro' : 'Sem hora');
        return `
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:8px 10px; border-radius:10px; background:${col.bg}; border:1px solid ${col.border}; font-size:12.5px;">
            <span style="display:flex; align-items:center; gap:7px; min-width:0;">
              <i class="dot dot-${ck}"></i>
              <strong>${esc(C.formatDateShortBR(it.data))}</strong>
              <span style="color:var(--text-secondary)">${esc(time)}</span>
              <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${esc(it.titulo)}</span>
            </span>
            <span style="font-weight:700; white-space:nowrap; font-size:11px;">${it.tipo === 'compromisso' && it.feito ? 'Feito' : C.COLORS[it.tipo].label}</span>
          </div>
        `;
      }).join('');
    }

    openModal(`
      <div class="modal-header">
        <h2 class="modal-title" style="text-transform:capitalize;">PDF · ${esc(monthLabel)}</h2>
        <button type="button" class="icon-btn" data-close-modal aria-label="Fechar">${ICONS.close}</button>
      </div>
      <div class="modal-body">
        <div class="card" style="background:var(--gradient-bom-dia); padding:12px 14px;">
          <strong>Minha Agenda — ${esc(monthLabel)}</strong>
          <div class="form-hint" style="color:rgba(31,36,48,0.78)">Gerado em: ${esc(C.formatDateTimeSP(ref))}</div>
        </div>
        <div class="summary-grid four">
          <div class="stat-tile tint-plantao"><span class="stat-label">Plantões</span><span class="stat-value" style="font-size:16px">${summary.plantoesCount}</span></div>
          <div class="stat-tile tint-extra"><span class="stat-label">Recebido</span><span class="stat-value" style="font-size:14px">${esc(C.formatBRL(summary.extrasRecebido))}</span></div>
          <div class="stat-tile tint-extra"><span class="stat-label">A receber</span><span class="stat-value" style="font-size:14px">${esc(C.formatBRL(summary.extrasAReceber))}</span></div>
          <div class="stat-tile tint-folga"><span class="stat-label">Folgas</span><span class="stat-value" style="font-size:16px">${summary.folgasCount}</span></div>
        </div>
        <div class="form-hint">Extras sem valor: <strong>${summary.extrasSemValor}</strong> · ${esc(summary.folgaText)}</div>

        <div class="divider"></div>
        <strong style="font-size:14px;">Já foi até agora (${pastOrDone.length})</strong>
        <div class="stack" style="gap:6px">${renderMiniList(pastOrDone)}</div>

        <div class="divider"></div>
        <strong style="font-size:14px;">Ainda vai ter até o fim do mês (${upcoming.length})</strong>
        <div class="stack" style="gap:6px">${renderMiniList(upcoming)}</div>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-soft" data-close-modal>Fechar</button>
        <button type="button" class="btn btn-primary" id="btn-download-pdf">${ICONS.pdf} Baixar / compartilhar PDF</button>
      </div>
    `);

    document.getElementById('btn-download-pdf').onclick = () => {
      try {
        const res = PDF.downloadMonthPdf(year, month, state, C, getRefDate());
        showToast(res.method === 'share' ? 'PDF pronto para compartilhar!' : `PDF salvo: ${res.filename}`);
      } catch (e) {
        showToast('Erro ao gerar o PDF neste navegador.');
      }
    };
  }

  /* ==================== Card Actions Binding ==================== */

  function bindCardActions() {
    mainEl.querySelectorAll('[data-action="toggle-done"]').forEach((btn) => {
      btn.onclick = () => {
        const rec = state.records.find((r) => r.id === btn.dataset.id);
        if (!rec) return;
        rec.feito = !rec.feito;
        rec.atualizado_em = new Date().toISOString();
        persistAndCheck();
        showToast(rec.feito ? 'Marcado como feito.' : 'Desmarcado (voltou para pendente).', () => {
          rec.feito = !rec.feito;
          persistAndCheck();
          render();
        });
        render();
      };
    });

    mainEl.querySelectorAll('[data-action="edit"]').forEach((btn) => {
      btn.onclick = () => {
        const rec = state.records.find((r) => r.id === btn.dataset.id);
        if (rec) openRecordModal({ record: rec });
      };
    });

    mainEl.querySelectorAll('[data-action="delete"]').forEach((btn) => {
      btn.onclick = () => {
        const rec = state.records.find((r) => r.id === btn.dataset.id);
        if (!rec) return;
        openConfirmModal({
          title: 'Excluir registro?',
          message: `Tem certeza que deseja excluir "${rec.titulo}"?`,
          confirmLabel: 'Excluir',
          danger: true,
          onConfirm: () => {
            state.records = state.records.filter((r) => r.id !== rec.id);
            persistAndCheck();
            showToast('Registro excluído.', () => {
              state.records.push(rec);
              persistAndCheck();
              render();
            });
            render();
          }
        });
      };
    });

    mainEl.querySelectorAll('[data-action="mark-received"]').forEach((btn) => {
      btn.onclick = () => {
        const rec = state.records.find((r) => r.id === btn.dataset.id);
        if (!rec) return;
        const today = C.getSaoPauloToday(getRefDate());
        rec.recebido = true;
        rec.valor_recebido = rec.valor_previsto;
        rec.data_recebimento = today;
        rec.atualizado_em = new Date().toISOString();
        persistAndCheck();
        showToast(`Extra marcado como recebido (${C.formatBRL(rec.valor_recebido)}).`, () => {
          rec.recebido = false;
          rec.valor_recebido = null;
          rec.data_recebimento = null;
          persistAndCheck();
          render();
        });
        render();
      };
    });

    mainEl.querySelectorAll('[data-action="undo-received"]').forEach((btn) => {
      btn.onclick = () => {
        const rec = state.records.find((r) => r.id === btn.dataset.id);
        if (!rec) return;
        rec.recebido = false;
        rec.valor_recebido = null;
        rec.data_recebimento = null;
        rec.atualizado_em = new Date().toISOString();
        persistAndCheck();
        showToast('Recebimento desfeito. Voltou para "Extras a receber".');
        render();
      };
    });

    mainEl.querySelectorAll('[data-action="launch-receipt"]').forEach((btn) => {
      btn.onclick = () => {
        const rec = state.records.find((r) => r.id === btn.dataset.id);
        if (rec) openLaunchReceiptModal(rec, false);
      };
    });

    mainEl.querySelectorAll('[data-action="mark-folga"]').forEach((btn) => {
      btn.onclick = () => {
        openRecordModal({
          defaultType: 'folga',
          defaultDate: btn.dataset.date,
          defaultTitle: 'Folga / Assistência'
        });
      };
    });

    mainEl.querySelectorAll('[data-action="override-scale"]').forEach((btn) => {
      btn.onclick = () => {
        const def = C.getShiftHoursForDefault(state.settings.turno_padrao);
        openRecordModal({
          defaultType: 'plantao',
          defaultDate: btn.dataset.date,
          defaultTitle: def.label,
          defaultStart: def.hora_inicio,
          defaultEnd: def.hora_fim,
          overrideScale: true
        });
      };
    });
  }

  /* ==================== Main Render & Live Clock ==================== */

  function render() {
    renderNav();
    switch (ui.view) {
      case 'hoje': renderHoje(); break;
      case 'semana': renderSemana(); break;
      case 'mes': renderMes(); break;
      case 'calendario': renderCalendario(); break;
      case 'lembretes': renderLembretes(); break;
      case 'extras': renderExtras(); break;
      case 'widget': renderWidget(); break;
      case 'avisos': renderAvisos(); break;
      case 'definicoes': renderDefinicoes(); break;
      default: renderHoje();
    }
  }

  // Wire global shell controls
  document.getElementById('fab-add').onclick = () => {
    const opts = {};
    if (ui.view === 'lembretes') {
      opts.defaultType = 'lembrete';
      opts.defaultFolderId = ui.activeFolderId;
    } else if (ui.view === 'extras') {
      opts.defaultType = 'extra';
    } else if (ui.view === 'mes' || ui.view === 'semana') {
      opts.defaultDate = ui.selectedDate;
    }
    openRecordModal(opts);
  };
  document.getElementById('btn-mobile-notifs').onclick = () => navigate('avisos');
  document.getElementById('btn-mobile-widget').onclick = () => navigate('widget');
  document.getElementById('btn-mobile-settings').onclick = () => navigate('definicoes');

  // Register Service Worker for PWA/offline
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // Initial scheduler check + weather + render
  persistAndCheck();
  render();
  fetchWeather();

  // Live clock tick every 30s to keep Agora e próximo & overdue fresh automatically
  let lastSchedulerRun = Date.now();
  setInterval(() => {
    const now = Date.now();
    // Run reminder check every 30 min (or if tab just woke up)
    if (now - lastSchedulerRun >= 30 * 60 * 1000) {
      lastSchedulerRun = now;
      const created = C.runSchedulerCheck(state, getRefDate());
      if (created.length > 0) {
        C.saveState(state);
        dispatchBrowserNotifications(created);
      }
    }
    if ((ui.view === 'hoje' || ui.view === 'widget') && modalRoot.classList.contains('hidden')) {
      render();
    }
  }, 30000);

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      persistAndCheck();
      if (modalRoot.classList.contains('hidden')) render();
    }
  });
})();
