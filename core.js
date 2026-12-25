/* Minha Agenda — Motor de Regras, Datas (America/Sao_Paulo), Escala 12x36 e Validações */
(function (root) {
  'use strict';

  const TZ = 'America/Sao_Paulo';
  const STORAGE_KEY = 'minha_agenda_state_v1';

  const COLORS = {
    plantao: { main: '#E53935', bg: '#FDECEC', border: '#F5C3C2', rgb: [229, 57, 53], bgRgb: [253, 236, 236], label: 'Plantão', icon: '➕' },
    extra: { main: '#D9A404', bg: '#FDF6DC', border: '#EFD782', rgb: [217, 164, 4], bgRgb: [253, 246, 220], label: 'Extra', icon: '🪙' },
    folga: { main: '#90CAF9', bg: '#EBF5FE', border: '#B8DCFA', rgb: [144, 202, 249], bgRgb: [235, 245, 254], label: 'Folga', icon: '🌴' },
    compromisso: { main: '#7E57C2', bg: '#F2EEF9', border: '#D4C5EE', rgb: [126, 87, 194], bgRgb: [242, 238, 249], label: 'Compromisso', icon: '📅' },
    feito: { main: '#A5D6A7', bg: '#E8F5E9', border: '#B7DEB9', rgb: [165, 214, 167], bgRgb: [232, 245, 233], label: 'Compromisso feito', icon: '✓' },
    lembrete: { main: '#43A047', bg: '#EAF5EB', border: '#BBDDBB', rgb: [67, 160, 71], bgRgb: [234, 245, 235], label: 'Lembrete', icon: '🔔' }
  };

  const DEFAULT_FOLDERS = [
    { id: 'folder-hospital', nome: 'Hospital', fixa: false },
    { id: 'folder-gerais', nome: 'Lembretes gerais', fixa: false }
  ];

  const MONTHS_PT = [
    'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
    'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'
  ];

  const WEEKDAYS_LONG_PT = [
    'domingo', 'segunda-feira', 'terça-feira', 'quarta-feira',
    'quinta-feira', 'sexta-feira', 'sábado'
  ];

  const WEEKDAYS_SHORT_PT = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
  const WEEKDAYS_INITIAL_PT = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function createEmptyState() {
    return {
      version: 1,
      records: [],
      folders: DEFAULT_FOLDERS.map((f) => ({ ...f })),
      notifications: [],
      settings: {
        data_ancora: '',
        turno_padrao: 'diurno', // 'diurno' (07:00-19:00) | 'noturno' (19:00-07:00)
        cidade_clima: 'Francisco Beltrão, PR',
        cidade_lat: -26.0811,
        cidade_lon: -53.0550,
        lembrete_minutos: 45,
        resumo_diario_hora: '06:00',
        canal_principal: 'Aplicativo (canal único)',
        notificacoes_browser: false,
        ultimo_resumo_data: '',
        ultima_checagem_iso: ''
      }
    };
  }

  function generateId(prefix) {
    const rand = Math.random().toString(36).slice(2, 8);
    return (prefix || 'rec') + '-' + Date.now().toString(36) + '-' + rand;
  }

  /* ==================== America/Sao_Paulo Date/Time ==================== */

  function getSaoPauloParts(dateObj) {
    const d = dateObj instanceof Date ? dateObj : new Date();
    const fmt = new Intl.DateTimeFormat('en-US', {
      timeZone: TZ,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
    const parts = {};
    for (const p of fmt.formatToParts(d)) {
      if (p.type !== 'literal') parts[p.type] = Number(p.value);
    }
    const hour = parts.hour === 24 ? 0 : parts.hour;
    const dateStr = `${parts.year}-${pad2(parts.month)}-${pad2(parts.day)}`;
    const timeStr = `${pad2(hour)}:${pad2(parts.minute)}`;
    return {
      year: parts.year,
      month: parts.month, // 1..12
      day: parts.day,
      hour,
      minute: parts.minute,
      second: parts.second,
      dateStr,
      timeStr,
      minutesOfDay: hour * 60 + parts.minute
    };
  }

  function getSaoPauloToday(refDate) {
    return getSaoPauloParts(refDate).dateStr;
  }

  function formatDateTimeSP(dateObj) {
    const p = getSaoPauloParts(dateObj);
    return `${pad2(p.day)}/${pad2(p.month)}/${p.year} às ${pad2(p.hour)}:${pad2(p.minute)} (America/Sao_Paulo)`;
  }

  function parseDateStr(dateStr) {
    if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
    const [y, m, d] = dateStr.split('-').map(Number);
    return { year: y, month: m, day: d };
  }

  function dateToDayNumber(dateStr) {
    const p = parseDateStr(dateStr);
    if (!p) return NaN;
    return Math.floor(Date.UTC(p.year, p.month - 1, p.day) / 86400000);
  }

  function dayNumberToDateStr(dayNum) {
    const d = new Date(dayNum * 86400000);
    return `${d.getUTCFullYear()}-${pad2(d.getUTCMonth() + 1)}-${pad2(d.getUTCDate())}`;
  }

  function dateDiffDays(dateA, dateB) {
    return dateToDayNumber(dateA) - dateToDayNumber(dateB);
  }

  function addDays(dateStr, delta) {
    const n = dateToDayNumber(dateStr);
    if (Number.isNaN(n)) return dateStr;
    return dayNumberToDateStr(n + delta);
  }

  function getWeekday(dateStr) {
    const p = parseDateStr(dateStr);
    if (!p) return 0;
    return new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay();
  }

  function getDaysInMonth(year, month1Based) {
    return new Date(Date.UTC(year, month1Based, 0)).getUTCDate();
  }

  function formatDateBR(dateStr) {
    const p = parseDateStr(dateStr);
    if (!p) return '';
    return `${pad2(p.day)}/${pad2(p.month)}/${p.year}`;
  }

  function formatDateShortBR(dateStr) {
    const p = parseDateStr(dateStr);
    if (!p) return '';
    return `${pad2(p.day)}/${pad2(p.month)}`;
  }

  function formatDateFullPT(dateStr) {
    const p = parseDateStr(dateStr);
    if (!p) return '';
    const wd = WEEKDAYS_LONG_PT[getWeekday(dateStr)];
    return `${wd}, ${p.day} de ${MONTHS_PT[p.month - 1]} de ${p.year}`;
  }

  function formatDateDayLabelPT(dateStr, todayStr) {
    const p = parseDateStr(dateStr);
    if (!p) return '';
    const wd = WEEKDAYS_LONG_PT[getWeekday(dateStr)];
    const base = `${wd}, ${p.day} de ${MONTHS_PT[p.month - 1]}`;
    if (dateStr === todayStr) return `Hoje · ${base}`;
    if (dateStr === addDays(todayStr, 1)) return `Amanhã · ${base}`;
    return base;
  }

  function formatMonthYearPT(year, month1Based) {
    return `${MONTHS_PT[month1Based - 1]} de ${year}`;
  }

  function getGreetingByHour(hour) {
    if (hour >= 5 && hour < 12) return 'Bom dia';
    if (hour >= 12 && hour < 18) return 'Boa tarde';
    return 'Boa noite';
  }

  function timeToMinutes(timeStr) {
    if (!timeStr || !/^\d{2}:\d{2}$/.test(timeStr)) return null;
    const [h, m] = timeStr.split(':').map(Number);
    if (h < 0 || h > 23 || m < 0 || m > 59) return null;
    return h * 60 + m;
  }

  function recordStartEpochMinutes(dateStr, timeStr) {
    const dayNum = dateToDayNumber(dateStr);
    const min = timeToMinutes(timeStr);
    if (Number.isNaN(dayNum) || min === null) return null;
    return dayNum * 1440 + min;
  }

  function recordEndEpochMinutes(dateStr, startStr, endStr) {
    const start = recordStartEpochMinutes(dateStr, startStr);
    if (start === null) return null;
    const endMin = timeToMinutes(endStr);
    if (endMin === null) return start + 60; // fallback 1h duration for now/next display
    const dayNum = dateToDayNumber(dateStr);
    let end = dayNum * 1440 + endMin;
    if (end <= start) end += 1440; // crosses midnight (e.g., 19:00 -> 07:00)
    return end;
  }

  function nowEpochMinutes(refDate) {
    const p = getSaoPauloParts(refDate);
    return dateToDayNumber(p.dateStr) * 1440 + p.minutesOfDay;
  }

  function formatCountdown(diffMinutes) {
    if (diffMinutes <= 0) return 'agora';
    if (diffMinutes < 60) return `em ${diffMinutes} min`;
    const totalH = Math.floor(diffMinutes / 60);
    const m = diffMinutes % 60;
    if (totalH >= 24) {
      const days = Math.floor(totalH / 24);
      const remH = totalH % 24;
      if (remH === 0) return `em ${days}d`;
      return `em ${days}d ${remH}h`;
    }
    if (m === 0) return `em ${totalH}h`;
    return `em ${totalH}h${pad2(m)}`;
  }

  function isCrossMidnight(startStr, endStr) {
    const s = timeToMinutes(startStr);
    const e = timeToMinutes(endStr);
    return s !== null && e !== null && e <= s;
  }

  /* ==================== Brazilian Currency Parser (Bug 2 Fixed) ==================== */

  function parseBRL(rawInput) {
    if (rawInput === null || rawInput === undefined) {
      return { value: null, valid: true, empty: true, ambiguous: false, formatted: '' };
    }
    const cleaned = String(rawInput)
      .replace(/R\$/gi, '')
      .replace(/\s+/g, '')
      .trim();

    if (cleaned === '') {
      return { value: null, valid: true, empty: true, ambiguous: false, formatted: '' };
    }

    // Only digits, dots, commas allowed (reject negative or letters)
    if (!/^[0-9.,]+$/.test(cleaned)) {
      return { value: null, valid: false, empty: false, ambiguous: false, formatted: '' };
    }

    const hasDot = cleaned.includes('.');
    const hasComma = cleaned.includes(',');
    let normalized = cleaned;
    let ambiguous = false;

    if (hasDot && hasComma) {
      // Last separator wins as decimal: "1.350,50" -> BR, "1,350.50" -> US
      const lastDot = cleaned.lastIndexOf('.');
      const lastComma = cleaned.lastIndexOf(',');
      if (lastComma > lastDot) {
        normalized = cleaned.replace(/\./g, '').replace(',', '.');
      } else {
        normalized = cleaned.replace(/,/g, '');
      }
    } else if (hasComma) {
      // Comma is ALWAYS decimal in Brazilian format ("350,50", "350,5")
      const parts = cleaned.split(',');
      if (parts.length > 2) return { value: null, valid: false, empty: false, ambiguous: false, formatted: '' };
      normalized = parts[0] + '.' + parts[1];
    } else if (hasDot) {
      const parts = cleaned.split('.');
      if (parts.length === 2) {
        const decPart = parts[1];
        if (decPart.length === 3 && parts[0].length >= 1 && parts[0] !== '0') {
          // e.g. "1.350" -> thousands separator in BR
          normalized = parts[0] + decPart;
          ambiguous = true;
        } else {
          // e.g. "350.50", "350.5", "12.34" -> simple decimal dot! (Fixes Bug 2)
          normalized = cleaned;
        }
      } else {
        // Multiple dots like "1.250.000" -> thousands separators
        const validThousands = parts.slice(1).every((g) => g.length === 3);
        if (!validThousands) return { value: null, valid: false, empty: false, ambiguous: false, formatted: '' };
        normalized = parts.join('');
      }
    }

    const num = Number(normalized);
    if (!Number.isFinite(num) || num < 0) {
      return { value: null, valid: false, empty: false, ambiguous: false, formatted: '' };
    }
    const rounded = Math.round(num * 100) / 100;
    return {
      value: rounded,
      valid: true,
      empty: false,
      ambiguous,
      formatted: formatBRL(rounded)
    };
  }

  function formatBRL(value) {
    if (value === null || value === undefined || !Number.isFinite(Number(value))) {
      return 'Sem valor';
    }
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(Number(value));
  }

  /* ==================== Escala 12x36 & Folgas (Bug 3 Fixed) ==================== */

  function isScaleShiftDay(dateStr, anchorDate) {
    if (!anchorDate || !parseDateStr(anchorDate) || !parseDateStr(dateStr)) return false;
    const diff = dateDiffDays(dateStr, anchorDate);
    return Math.abs(diff) % 2 === 0;
  }

  function getShiftHoursForDefault(turnoPadrao) {
    return turnoPadrao === 'noturno'
      ? { hora_inicio: '19:00', hora_fim: '07:00', label: 'Plantão noturno' }
      : { hora_inicio: '07:00', hora_fim: '19:00', label: 'Plantão diurno' };
  }

  function getFolgasInMonth(records, year, month1Based) {
    const prefix = `${year}-${pad2(month1Based)}-`;
    return records.filter((r) => r.tipo === 'folga' && r.data && r.data.startsWith(prefix));
  }

  function getFolgaStatusText(count) {
    return `Folgas marcadas no mês: ${count} (dá pra marcar até 4, só quando você conseguir uma folga/assistência, não precisa usar todas)`;
  }

  function getInvalidFolgasForAnchor(newAnchor, records) {
    const folgas = records.filter((r) => r.tipo === 'folga');
    if (!newAnchor) return folgas;
    return folgas.filter((r) => !isScaleShiftDay(r.data, newAnchor));
  }

  function getNearestShiftDay(dateStr, newAnchor) {
    if (!newAnchor) return '';
    for (let offset = 1; offset <= 10; offset++) {
      const next = addDays(dateStr, offset);
      if (isScaleShiftDay(next, newAnchor)) return next;
      const prev = addDays(dateStr, -offset);
      if (isScaleShiftDay(prev, newAnchor)) return prev;
    }
    return newAnchor;
  }

  /* ==================== Day Items Assembly & Colors ==================== */

  function getEffectiveColorKey(item) {
    if (item.tipo === 'compromisso' && item.feito) return 'feito';
    return item.tipo;
  }

  function getItemsForDate(dateStr, state) {
    const records = state.records.filter((r) => r.data === dateStr);
    const hasFolga = records.some((r) => r.tipo === 'folga');
    const hasManualPlantao = records.some((r) => r.tipo === 'plantao');
    const isScaleDay = isScaleShiftDay(dateStr, state.settings.data_ancora);

    const items = records.map((r) => ({ ...r, virtual: false }));

    // Add calculated 12x36 scale shift if no folga and no manual plantão covers this day
    if (isScaleDay && !hasFolga && !hasManualPlantao) {
      const def = getShiftHoursForDefault(state.settings.turno_padrao);
      items.push({
        id: `scale-${dateStr}`,
        tipo: 'plantao',
        titulo: `${def.label} (Escala 12x36)`,
        data: dateStr,
        hora_inicio: def.hora_inicio,
        hora_fim: def.hora_fim,
        local: '',
        observacao: 'Gerado automaticamente pela data âncora da escala 12x36.',
        feito: false,
        virtual: true,
        isScale: true
      });
    }

    items.sort((a, b) => {
      const ta = a.hora_inicio || (a.tipo === 'folga' ? '00:00' : '23:59');
      const tb = b.hora_inicio || (b.tipo === 'folga' ? '00:00' : '23:59');
      if (ta !== tb) return ta.localeCompare(tb);
      return (a.titulo || '').localeCompare(b.titulo || '', 'pt-BR');
    });

    return items;
  }

  function getDotsForDate(dateStr, state) {
    const items = getItemsForDate(dateStr, state);
    const order = ['plantao', 'extra', 'folga', 'compromisso', 'feito', 'lembrete'];
    const present = new Set();

    for (const item of items) {
      // Rule: Blue folga dot ONLY if it's a marked folga over a day that would be a shift day!
      if (item.tipo === 'folga') {
        if (isScaleShiftDay(dateStr, state.settings.data_ancora)) {
          present.add('folga');
        }
        continue;
      }
      present.add(getEffectiveColorKey(item));
    }

    return order.filter((k) => present.has(k));
  }

  /* ==================== Emenda Detection ==================== */

  function detectEmenda(dateStr, state) {
    const items = getItemsForDate(dateStr, state);
    const workItems = items.filter((r) => (r.tipo === 'plantao' || r.tipo === 'extra') && r.hora_inicio);

    // Day shift starting before 15:00 on this date (e.g., 07:00-19:00)
    const dayShift = workItems.find((r) => {
      const start = timeToMinutes(r.hora_inicio);
      return start !== null && start >= 5 * 60 && start < 15 * 60;
    });

    // Night shift/extra starting at or after 17:00 on this SAME date (e.g., 19:00-07:00)
    const nightShift = workItems.find((r) => {
      const start = timeToMinutes(r.hora_inicio);
      return start !== null && start >= 17 * 60;
    });

    if (dayShift && nightShift && dayShift.id !== nightShift.id) {
      const nightLabel = nightShift.tipo === 'extra' ? 'extra da noite' : 'plantão da noite';
      return {
        detected: true,
        dayShift,
        nightShift,
        message: `Atenção: emenda neste dia - turno do dia + ${nightLabel}.`
      };
    }
    return { detected: false };
  }

  /* ==================== Overdue & Now / Next ==================== */

  function isRecordOverdue(item, refDate) {
    if (item.virtual || item.feito || item.tipo === 'folga') return false;
    if (!item.hora_inicio) return false;
    const p = getSaoPauloParts(refDate);
    if (item.data !== p.dateStr) return false;
    const nowMin = nowEpochMinutes(refDate);
    const endMin = item.hora_fim
      ? recordEndEpochMinutes(item.data, item.hora_inicio, item.hora_fim)
      : recordStartEpochMinutes(item.data, item.hora_inicio);
    return endMin !== null && nowMin > endMin;
  }

  function getNowAndNext(state, refDate) {
    const p = getSaoPauloParts(refDate);
    const today = p.dateStr;
    const nowMin = nowEpochMinutes(refDate);

    const todayItems = getItemsForDate(today, state).filter((r) => r.tipo !== 'folga' && r.hora_inicio);
    let current = null;
    let next = null;

    for (const item of todayItems) {
      const start = recordStartEpochMinutes(item.data, item.hora_inicio);
      const end = recordEndEpochMinutes(item.data, item.hora_inicio, item.hora_fim);
      if (start !== null && end !== null && nowMin >= start && nowMin < end && !item.feito) {
        if (!current) current = { item, start, end, minutesLeft: end - nowMin };
      } else if (start !== null && start > nowMin && !item.feito) {
        if (!next) next = { item, start, minutesUntil: start - nowMin, isToday: true };
      }
    }

    // If no next item today, find first upcoming item in the next 60 days
    if (!next) {
      for (let d = 1; d <= 60; d++) {
        const candidateDate = addDays(today, d);
        const dayItems = getItemsForDate(candidateDate, state).filter(
          (r) => r.tipo !== 'folga' && r.hora_inicio && !r.feito
        );
        if (dayItems.length > 0) {
          const item = dayItems[0];
          const start = recordStartEpochMinutes(item.data, item.hora_inicio);
          next = { item, start, minutesUntil: start - nowMin, isToday: false, dateStr: candidateDate };
          break;
        }
      }
    }

    return { current, next, today, nowParts: p };
  }

  /* ==================== Extras & Global Pending (Bug 1 Fixed) ==================== */

  function getGlobalPendingExtras(records) {
    // STRICTLY queries ALL records across ALL months — never depends on calendar month!
    const pending = records
      .filter((r) => r.tipo === 'extra' && !r.recebido)
      .sort((a, b) => {
        if (a.data !== b.data) return a.data.localeCompare(b.data);
        return (a.hora_inicio || '').localeCompare(b.hora_inicio || '');
      });

    let totalDevido = 0;
    let semValorCount = 0;
    for (const ex of pending) {
      if (ex.valor_previsto !== null && ex.valor_previsto !== undefined && Number.isFinite(Number(ex.valor_previsto))) {
        totalDevido += Number(ex.valor_previsto);
      } else {
        semValorCount += 1;
      }
    }

    return {
      items: pending,
      totalDevido: Math.round(totalDevido * 100) / 100,
      semValorCount,
      comValorCount: pending.length - semValorCount
    };
  }

  function getRecentReceivedExtras(records) {
    return records
      .filter((r) => r.tipo === 'extra' && r.recebido)
      .sort((a, b) => {
        const da = a.data_recebimento || a.data;
        const db = b.data_recebimento || b.data;
        if (da !== db) return db.localeCompare(da);
        return (b.data || '').localeCompare(a.data || '');
      });
  }

  /* ==================== Monthly Summary ==================== */

  function getMonthSummary(year, month1Based, state) {
    const days = getDaysInMonth(year, month1Based);
    const prefix = `${year}-${pad2(month1Based)}-`;

    let plantoesCount = 0;
    let folgasCount = 0;
    let compromissosCount = 0;
    let lembretesCount = 0;

    const extras = [];
    let extrasRecebido = 0;
    let extrasAReceber = 0;
    let extrasSemValor = 0;

    for (let d = 1; d <= days; d++) {
      const dateStr = `${prefix}${pad2(d)}`;
      const items = getItemsForDate(dateStr, state);
      for (const item of items) {
        if (item.tipo === 'plantao') plantoesCount += 1;
        else if (item.tipo === 'folga') folgasCount += 1;
        else if (item.tipo === 'compromisso') compromissosCount += 1;
        else if (item.tipo === 'lembrete') lembretesCount += 1;
        else if (item.tipo === 'extra') {
          extras.push(item);
          if (item.recebido) {
            const val = item.valor_recebido !== null && item.valor_recebido !== undefined
              ? Number(item.valor_recebido)
              : Number(item.valor_previsto || 0);
            extrasRecebido += val;
          } else if (item.valor_previsto !== null && item.valor_previsto !== undefined && Number.isFinite(Number(item.valor_previsto))) {
            extrasAReceber += Number(item.valor_previsto);
          } else {
            extrasSemValor += 1;
          }
        }
      }
    }

    return {
      year,
      month: month1Based,
      plantoesCount,
      folgasCount,
      compromissosCount,
      lembretesCount,
      extrasCount: extras.length,
      extrasRecebido: Math.round(extrasRecebido * 100) / 100,
      extrasAReceber: Math.round(extrasAReceber * 100) / 100,
      extrasSemValor,
      folgaText: getFolgaStatusText(folgasCount)
    };
  }

  function getMonthPdfBuckets(year, month1Based, state, refDate) {
    const today = getSaoPauloToday(refDate);
    const days = getDaysInMonth(year, month1Based);
    const prefix = `${year}-${pad2(month1Based)}-`;

    const pastOrDone = []; // "Já foi até agora"
    const upcoming = [];   // "Ainda vai ter até o fim do mês"

    for (let d = 1; d <= days; d++) {
      const dateStr = `${prefix}${pad2(d)}`;
      const items = getItemsForDate(dateStr, state);
      for (const item of items) {
        if (dateStr < today || (dateStr === today && item.feito)) {
          pastOrDone.push(item);
        } else {
          upcoming.push(item);
        }
      }
    }

    return {
      pastOrDone,
      upcoming,
      summary: getMonthSummary(year, month1Based, state),
      today
    };
  }

  /* ==================== Single-Channel Reminders & 06:00 Summary ==================== */

  function runSchedulerCheck(state, refDate) {
    const p = getSaoPauloParts(refDate);
    const nowMin = nowEpochMinutes(refDate);
    const lead = Number(state.settings.lembrete_minutos || 45);
    const created = [];

    // 1. Daily summary at 06:00 (America/Sao_Paulo)
    const [sumH, sumM] = (state.settings.resumo_diario_hora || '06:00').split(':').map(Number);
    const summaryMinOfDay = sumH * 60 + sumM;
    if (p.minutesOfDay >= summaryMinOfDay && state.settings.ultimo_resumo_data !== p.dateStr) {
      const todayItems = getItemsForDate(p.dateStr, state);
      const hasFolga = todayItems.some((r) => r.tipo === 'folga');
      const hasShift = todayItems.some((r) => r.tipo === 'plantao');
      const scheduledItems = todayItems.filter((r) => r.tipo !== 'folga');

      const lines = [];
      if (hasFolga) {
        lines.push('Hoje é dia de folga marcada.');
      } else if (!hasShift) {
        lines.push('Hoje é dia sem plantão na escala.');
      }

      if (scheduledItems.length === 0) {
        lines.push('Dia livre: nenhum compromisso, extra ou lembrete com horário hoje.');
      } else {
        for (const it of scheduledItems) {
          const hr = it.hora_inicio ? `${it.hora_inicio}${it.hora_fim ? '–' + it.hora_fim : ''}` : 'Sem horário';
          lines.push(`• ${hr} — ${it.titulo}`);
        }
      }

      const notif = {
        id: generateId('sum'),
        kind: 'resumo',
        title: `Resumo do dia · ${formatDateShortBR(p.dateStr)}`,
        body: lines.join('\n'),
        createdAt: (refDate || new Date()).toISOString(),
        dateStr: p.dateStr,
        late: p.minutesOfDay - summaryMinOfDay > 90,
        read: false
      };
      state.notifications.unshift(notif);
      state.settings.ultimo_resumo_data = p.dateStr;
      created.push(notif);
    }

    // 2. 45-min reminders (never duplicates, never silently drops missed/late ones!)
    const candidates = state.records.filter(
      (r) => !r.feito && !r.lembrete_enviado && r.tipo !== 'folga' && r.data && r.hora_inicio
    );

    for (const rec of candidates) {
      const start = recordStartEpochMinutes(rec.data, rec.hora_inicio);
      if (start === null) continue;
      const diff = start - nowMin;

      // Trigger if within 45 min ahead OR recently missed (up to 12 hours past start) so nothing vanishes silently
      if (diff <= lead && diff >= -720) {
        const isLate = diff < 0;
        const whenText = isLate
          ? `Atrasado (${Math.abs(diff)} min após o início)`
          : diff === 0
            ? 'Começa agora'
            : `Começa em ${formatCountdown(diff).replace(/^em /, '')}`;

        const notif = {
          id: generateId('rem'),
          kind: 'lembrete',
          recordId: rec.id,
          title: isLate ? `Lembrete atrasado · ${rec.titulo}` : `Lembrete · ${rec.titulo}`,
          body: `${formatDateShortBR(rec.data)} às ${rec.hora_inicio}${rec.local ? ' · ' + rec.local : ''}\n${whenText}`,
          createdAt: (refDate || new Date()).toISOString(),
          dateStr: rec.data,
          late: isLate,
          read: false
        };
        state.notifications.unshift(notif);
        rec.lembrete_enviado = true;
        created.push(notif);
      }
    }

    // Keep last 50 notifications
    if (state.notifications.length > 50) {
      state.notifications = state.notifications.slice(0, 50);
    }
    state.settings.ultima_checagem_iso = (refDate || new Date()).toISOString();
    return created;
  }

  /* ==================== Persistence ==================== */

  function loadState() {
    try {
      const raw = root.localStorage.getItem(STORAGE_KEY);
      if (!raw) return createEmptyState();
      const parsed = JSON.parse(raw);
      const base = createEmptyState();
      return {
        ...base,
        ...parsed,
        records: Array.isArray(parsed.records) ? parsed.records : [],
        folders: Array.isArray(parsed.folders) && parsed.folders.length > 0 ? parsed.folders : base.folders,
        notifications: Array.isArray(parsed.notifications) ? parsed.notifications : [],
        settings: { ...base.settings, ...(parsed.settings || {}) }
      };
    } catch (_) {
      return createEmptyState();
    }
  }

  function saveState(state) {
    try {
      root.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Storage full or unavailable
    }
  }

  const api = {
    TZ,
    STORAGE_KEY,
    COLORS,
    MONTHS_PT,
    WEEKDAYS_LONG_PT,
    WEEKDAYS_SHORT_PT,
    WEEKDAYS_INITIAL_PT,
    pad2,
    createEmptyState,
    generateId,
    getSaoPauloParts,
    getSaoPauloToday,
    formatDateTimeSP,
    parseDateStr,
    dateDiffDays,
    addDays,
    getWeekday,
    getDaysInMonth,
    formatDateBR,
    formatDateShortBR,
    formatDateFullPT,
    formatDateDayLabelPT,
    formatMonthYearPT,
    getGreetingByHour,
    timeToMinutes,
    formatCountdown,
    isCrossMidnight,
    parseBRL,
    formatBRL,
    isScaleShiftDay,
    getShiftHoursForDefault,
    getFolgasInMonth,
    getFolgaStatusText,
    getInvalidFolgasForAnchor,
    getNearestShiftDay,
    getEffectiveColorKey,
    getItemsForDate,
    getDotsForDate,
    detectEmenda,
    isRecordOverdue,
    getNowAndNext,
    getGlobalPendingExtras,
    getRecentReceivedExtras,
    getMonthSummary,
    getMonthPdfBuckets,
    runSchedulerCheck,
    loadState,
    saveState
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.AgendaCore = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
