/* Minha Agenda — Gerador Nativo de PDF do Mês (Sem dependências externas, WinAnsi pt-BR) */
(function (root) {
  'use strict';

  // Encode JS string to Latin-1 / WinAnsi bytes (handles pt-BR accents cleanly)
  const WINANSI_MAP = {
    0x20AC: 0x80, 0x2013: 0x96, 0x2014: 0x97, 0x2018: 0x91, 0x2019: 0x92,
    0x201C: 0x93, 0x201D: 0x94, 0x2022: 0x95, 0x2026: 0x85
  };

  function toPdfHexText(str) {
    const s = String(str || '').replace(/[\r\n]+/g, ' ');
    let out = '';
    for (let i = 0; i < s.length; i++) {
      const code = s.charCodeAt(i);
      let b;
      if (code >= 0x20 && code <= 0x7E) {
        b = code;
      } else if (code >= 0xA0 && code <= 0xFF) {
        b = code;
      } else if (WINANSI_MAP[code] !== undefined) {
        b = WINANSI_MAP[code];
      } else {
        b = 0x20; // safe fallback for emojis or unsupported glyphs
      }
      if (b === 0x28 || b === 0x29 || b === 0x5C) {
        out += '\\' + String.fromCharCode(b);
      } else if (b < 0x80) {
        out += String.fromCharCode(b);
      } else {
        out += '\\' + b.toString(8).padStart(3, '0');
      }
    }
    return '(' + out + ')';
  }

  function rgb(r, g, b) {
    return `${(r / 255).toFixed(3)} ${(g / 255).toFixed(3)} ${(b / 255).toFixed(3)}`;
  }

  function drawRoundedRect(cmds, x, y, w, h, r, fillRgb, strokeRgb, lineWidth) {
    const k = 0.55228475;
    const rr = Math.min(r, w / 2, h / 2);
    cmds.push('q');
    if (fillRgb) cmds.push(`${rgb(fillRgb[0], fillRgb[1], fillRgb[2])} rg`);
    if (strokeRgb) {
      cmds.push(`${rgb(strokeRgb[0], strokeRgb[1], strokeRgb[2])} RG`);
      cmds.push(`${(lineWidth || 0.7).toFixed(2)} w`);
    }
    cmds.push(`${(x + rr).toFixed(2)} ${y.toFixed(2)} m`);
    cmds.push(`${(x + w - rr).toFixed(2)} ${y.toFixed(2)} l`);
    cmds.push(`${(x + w - rr + rr * k).toFixed(2)} ${y.toFixed(2)} ${(x + w).toFixed(2)} ${(y + rr - rr * k).toFixed(2)} ${(x + w).toFixed(2)} ${(y + rr).toFixed(2)} c`);
    cmds.push(`${(x + w).toFixed(2)} ${(y + h - rr).toFixed(2)} l`);
    cmds.push(`${(x + w).toFixed(2)} ${(y + h - rr + rr * k).toFixed(2)} ${(x + w - rr + rr * k).toFixed(2)} ${(y + h).toFixed(2)} ${(x + w - rr).toFixed(2)} ${(y + h).toFixed(2)} c`);
    cmds.push(`${(x + rr).toFixed(2)} ${(y + h).toFixed(2)} l`);
    cmds.push(`${(x + rr - rr * k).toFixed(2)} ${(y + h).toFixed(2)} ${x.toFixed(2)} ${(y + h - rr + rr * k).toFixed(2)} ${x.toFixed(2)} ${(y + h - rr).toFixed(2)} c`);
    cmds.push(`${x.toFixed(2)} ${(y + rr).toFixed(2)} l`);
    cmds.push(`${x.toFixed(2)} ${(y + rr - rr * k).toFixed(2)} ${(x + rr - rr * k).toFixed(2)} ${y.toFixed(2)} ${(x + rr).toFixed(2)} ${y.toFixed(2)} c`);
    if (fillRgb && strokeRgb) cmds.push('B');
    else if (fillRgb) cmds.push('f');
    else cmds.push('S');
    cmds.push('Q');
  }

  function drawCircle(cmds, cx, cy, r, fillRgb) {
    const k = 0.55228475 * r;
    cmds.push('q');
    cmds.push(`${rgb(fillRgb[0], fillRgb[1], fillRgb[2])} rg`);
    cmds.push(`${(cx + r).toFixed(2)} ${cy.toFixed(2)} m`);
    cmds.push(`${(cx + r).toFixed(2)} ${(cy + k).toFixed(2)} ${(cx + k).toFixed(2)} ${(cy + r).toFixed(2)} ${cx.toFixed(2)} ${(cy + r).toFixed(2)} c`);
    cmds.push(`${(cx - k).toFixed(2)} ${(cy + r).toFixed(2)} ${(cx - r).toFixed(2)} ${(cy + k).toFixed(2)} ${(cx - r).toFixed(2)} ${cy.toFixed(2)} c`);
    cmds.push(`${(cx - r).toFixed(2)} ${(cy - k).toFixed(2)} ${(cx - k).toFixed(2)} ${(cy - r).toFixed(2)} ${cx.toFixed(2)} ${(cy - r).toFixed(2)} c`);
    cmds.push(`${(cx + k).toFixed(2)} ${(cy - r).toFixed(2)} ${(cx + r).toFixed(2)} ${(cy - k).toFixed(2)} ${(cx + r).toFixed(2)} ${cy.toFixed(2)} c`);
    cmds.push('f');
    cmds.push('Q');
  }

  function drawText(cmds, font, size, x, y, text, colorRgb) {
    cmds.push('BT');
    cmds.push(`/${font} ${size.toFixed(1)} Tf`);
    cmds.push(`${rgb(colorRgb[0], colorRgb[1], colorRgb[2])} rg`);
    cmds.push(`${x.toFixed(2)} ${y.toFixed(2)} Td`);
    cmds.push(`${toPdfHexText(text)} Tj`);
    cmds.push('ET');
  }

  function truncate(str, maxLen) {
    const s = String(str || '');
    if (s.length <= maxLen) return s;
    return s.slice(0, maxLen - 3) + '...';
  }

  function buildMonthPdfBytes(year, month1Based, state, core, refDate) {
    const buckets = core.getMonthPdfBuckets(year, month1Based, state, refDate);
    const { pastOrDone, upcoming, summary } = buckets;

    const PAGE_W = 595.28; // A4
    const PAGE_H = 841.89;
    const MARGIN = 40;
    const CONTENT_W = PAGE_W - MARGIN * 2;

    const pages = [];
    let cmds = [];
    let y = PAGE_H - MARGIN;

    function newPage() {
      if (cmds.length > 0) pages.push(cmds);
      cmds = [];
      y = PAGE_H - MARGIN;
    }

    function ensureSpace(h) {
      if (y - h < MARGIN + 26) {
        newPage();
        // Compact continuation header
        drawText(cmds, 'F2', 11, MARGIN, y - 12, `Minha Agenda — ${core.formatMonthYearPT(year, month1Based)} (continuação)`, [91, 100, 118]);
        cmds.push(`0.88 0.90 0.94 RG 0.7 w ${MARGIN} ${y - 20} m ${PAGE_W - MARGIN} ${y - 20} l S`);
        y -= 34;
      }
    }

    // Header banner (soft mint/sky pastel)
    const headerH = 74;
    drawRoundedRect(cmds, MARGIN, y - headerH, CONTENT_W, headerH, 12, [224, 241, 250], [198, 224, 240], 0.8);
    drawText(cmds, 'F2', 20, MARGIN + 18, y - 30, 'Minha Agenda', [31, 36, 48]);
    const monthTitle = core.formatMonthYearPT(year, month1Based);
    const monthCap = monthTitle.charAt(0).toUpperCase() + monthTitle.slice(1);
    drawText(cmds, 'F2', 13, MARGIN + 18, y - 48, monthCap, [55, 65, 81]);
    drawText(cmds, 'F1', 9.5, MARGIN + 18, y - 62, `Gerado em: ${core.formatDateTimeSP(refDate)}`, [91, 100, 118]);

    // Color legend dots on top right of header
    const legendItems = [
      { label: 'Plantão', color: core.COLORS.plantao.rgb },
      { label: 'Extra', color: core.COLORS.extra.rgb },
      { label: 'Folga', color: core.COLORS.folga.rgb },
      { label: 'Comp.', color: core.COLORS.compromisso.rgb },
      { label: 'Feito', color: core.COLORS.feito.rgb },
      { label: 'Lemb.', color: core.COLORS.lembrete.rgb }
    ];
    let lx = MARGIN + 305;
    legendItems.forEach((lg, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const px = lx + col * 68;
      const py = y - 28 - row * 18;
      drawCircle(cmds, px, py + 3, 4, lg.color);
      drawText(cmds, 'F1', 8.5, px + 8, py, lg.label, [55, 65, 81]);
    });

    y -= headerH + 16;

    // Totals row
    const tileGap = 8;
    const tileW = (CONTENT_W - tileGap * 3) / 4;
    const tileH = 44;
    const tiles = [
      { label: 'PLANTÕES', value: String(summary.plantoesCount), bg: core.COLORS.plantao.bgRgb, bd: [245, 195, 194] },
      { label: 'FOLGAS MARCADAS', value: String(summary.folgasCount), bg: core.COLORS.folga.bgRgb, bd: [184, 220, 250] },
      { label: 'COMPROMISSOS', value: String(summary.compromissosCount), bg: core.COLORS.compromisso.bgRgb, bd: [212, 197, 238] },
      { label: 'LEMBRETES', value: String(summary.lembretesCount), bg: core.COLORS.lembrete.bgRgb, bd: [187, 221, 187] }
    ];

    tiles.forEach((t, i) => {
      const tx = MARGIN + i * (tileW + tileGap);
      drawRoundedRect(cmds, tx, y - tileH, tileW, tileH, 8, t.bg, t.bd, 0.7);
      drawText(cmds, 'F2', 7.5, tx + 10, y - 16, t.label, [91, 100, 118]);
      drawText(cmds, 'F2', 16, tx + 10, y - 35, t.value, [31, 36, 48]);
    });
    y -= tileH + 10;

    // Extras summary bar (golden yellow — NEVER orange!)
    const exH = 44;
    drawRoundedRect(cmds, MARGIN, y - exH, CONTENT_W, exH, 8, core.COLORS.extra.bgRgb, [239, 215, 130], 0.9);
    const exCols = [
      { label: 'EXTRAS NO MÊS', value: String(summary.extrasCount) },
      { label: 'RECEBIDO', value: core.formatBRL(summary.extrasRecebido) },
      { label: 'A RECEBER', value: core.formatBRL(summary.extrasAReceber) },
      { label: 'SEM VALOR', value: String(summary.extrasSemValor) }
    ];
    const exColW = CONTENT_W / 4;
    exCols.forEach((ec, i) => {
      const cx = MARGIN + i * exColW + 12;
      drawText(cmds, 'F2', 7.5, cx, y - 16, ec.label, [92, 67, 0]);
      drawText(cmds, 'F2', 12, cx, y - 34, ec.value, [56, 41, 0]);
    });
    y -= exH + 10;

    // Non-pressuring folga text
    drawRoundedRect(cmds, MARGIN, y - 24, CONTENT_W, 24, 6, [235, 245, 254], [184, 220, 250], 0.6);
    drawText(cmds, 'F1', 8.5, MARGIN + 10, y - 15, summary.folgaText, [18, 72, 120]);
    y -= 38;

    function renderSection(title, items) {
      ensureSpace(44);
      drawText(cmds, 'F2', 13, MARGIN, y - 12, title, [31, 36, 48]);
      drawText(cmds, 'F1', 9.5, PAGE_W - MARGIN - 55, y - 12, `${items.length} ${items.length === 1 ? 'item' : 'itens'}`, [133, 143, 163]);
      cmds.push(`0.82 0.85 0.90 RG 0.8 w ${MARGIN} ${y - 18} m ${PAGE_W - MARGIN} ${y - 18} l S`);
      y -= 28;

      if (items.length === 0) {
        ensureSpace(28);
        drawRoundedRect(cmds, MARGIN, y - 26, CONTENT_W, 26, 6, [246, 247, 251], [229, 232, 240], 0.6);
        drawText(cmds, 'F1', 9.5, MARGIN + 12, y - 16, 'Nenhum registro nesta parte do mês.', [133, 143, 163]);
        y -= 38;
        return;
      }

      for (const item of items) {
        const hasNote = Boolean(item.observacao && !item.isScale);
        const cardH = hasNote ? 48 : 36;
        ensureSpace(cardH + 6);

        const colorKey = core.getEffectiveColorKey(item);
        const c = core.COLORS[colorKey] || core.COLORS.compromisso;
        drawRoundedRect(cmds, MARGIN, y - cardH, CONTENT_W, cardH, 7, c.bgRgb, c.rgb, 0.85);
        drawCircle(cmds, MARGIN + 14, y - cardH / 2, 4.5, c.rgb);

        const dayStr = core.formatDateShortBR(item.data);
        const timeStr = item.hora_inicio
          ? `${item.hora_inicio}${item.hora_fim ? '-' + item.hora_fim : ''}`
          : (item.tipo === 'folga' ? 'Dia inteiro' : 'Sem hora');
        drawText(cmds, 'F2', 9, MARGIN + 26, y - 15, `${dayStr}  ${timeStr}`, [31, 36, 48]);

        const titlePrefix = item.tipo === 'compromisso' && item.feito ? '[Feito] ' : '';
        drawText(cmds, 'F2', 10, MARGIN + 128, y - 15, truncate(titlePrefix + item.titulo, 46), [31, 36, 48]);

        let rightTag = c.label;
        if (item.tipo === 'extra') {
          if (item.recebido) {
            const val = item.valor_recebido !== null && item.valor_recebido !== undefined ? item.valor_recebido : item.valor_previsto;
            rightTag = `Recebido ${core.formatBRL(val)}`;
          } else if (item.valor_previsto !== null && item.valor_previsto !== undefined) {
            rightTag = `A receber ${core.formatBRL(item.valor_previsto)}`;
          } else {
            rightTag = 'Sem valor';
          }
        }
        drawText(cmds, 'F2', 8.5, PAGE_W - MARGIN - 115, y - 15, truncate(rightTag, 22), item.tipo === 'extra' ? [79, 58, 0] : [55, 65, 81]);

        const metaParts = [];
        if (item.local) metaParts.push(`Local: ${item.local}`);
        if (item.isScale) metaParts.push(core.formatDateFullPT(item.data));
        if (item.tipo === 'compromisso' && item.feito) metaParts.push('Concluído');
        if (item.tipo === 'extra' && item.recebido && item.data_recebimento) metaParts.push(`Pago em ${core.formatDateShortBR(item.data_recebimento)}`);
        if (hasNote) metaParts.push(item.observacao);

        if (metaParts.length > 0) {
          drawText(cmds, 'F1', 8.2, MARGIN + 26, y - (hasNote ? 35 : 27), truncate(metaParts.join('  |  '), 98), [80, 88, 102]);
        } else {
          drawText(cmds, 'F1', 8, MARGIN + 26, y - 27, core.formatDateFullPT(item.data), [105, 114, 128]);
        }

        y -= cardH + 6;
      }
      y -= 10;
    }

    renderSection('Já foi até agora', pastOrDone);
    renderSection('Ainda vai ter até o fim do mês', upcoming);

    pages.push(cmds);

    // Add page footers
    const totalPages = pages.length;
    pages.forEach((pCmds, idx) => {
      pCmds.push(`0.88 0.90 0.94 RG 0.6 w ${MARGIN} 32 m ${PAGE_W - MARGIN} 32 l S`);
      drawText(pCmds, 'F1', 8.5, MARGIN, 20, 'Minha Agenda — Fuso: America/Sao_Paulo', [133, 143, 163]);
      drawText(pCmds, 'F1', 8.5, PAGE_W - MARGIN - 64, 20, `Página ${idx + 1} de ${totalPages}`, [133, 143, 163]);
    });

    // Assemble PDF 1.4 objects
    const objects = [];
    const addObj = (body) => {
      objects.push(body);
      return objects.length;
    };

    const catalogId = addObj(''); // placeholder 1
    const pagesId = addObj('');   // placeholder 2
    const fontRegularId = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
    const fontBoldId = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');

    const pageIds = [];
    for (const pCmds of pages) {
      const stream = pCmds.join('\n');
      const streamId = addObj(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
      const pageId = addObj(
        `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${PAGE_W.toFixed(2)} ${PAGE_H.toFixed(2)}] ` +
        `/Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> >> /Contents ${streamId} 0 R >>`
      );
      pageIds.push(pageId);
    }

    objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
    objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => id + ' 0 R').join(' ')}] /Count ${pageIds.length} >>`;

    let pdf = '%PDF-1.4\n%\xE2\xE3\xCF\xD3\n';
    const offsets = [0];
    for (let i = 0; i < objects.length; i++) {
      offsets.push(pdf.length);
      pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
    }
    const xrefStart = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n`;
    pdf += '0000000000 65535 f \n';
    for (let i = 1; i <= objects.length; i++) {
      pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
    }
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

    const bytes = new Uint8Array(pdf.length);
    for (let i = 0; i < pdf.length; i++) {
      bytes[i] = pdf.charCodeAt(i) & 0xFF;
    }
    return bytes;
  }

  function downloadMonthPdf(year, month1Based, state, core, refDate) {
    const bytes = buildMonthPdfBytes(year, month1Based, state, core, refDate);
    const filename = `minha-agenda-${year}-${core.pad2(month1Based)}.pdf`;
    const blob = new Blob([bytes], { type: 'application/pdf' });
    const file = typeof File === 'function' ? new File([blob], filename, { type: 'application/pdf' }) : null;

    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file], title: `Minha Agenda — ${core.formatMonthYearPT(year, month1Based)}` })
        .catch(() => triggerDownload(blob, filename));
      return { filename, method: 'share' };
    }
    triggerDownload(blob, filename);
    return { filename, method: 'download' };
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 1000);
  }

  const api = { buildMonthPdfBytes, downloadMonthPdf };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.AgendaPDF = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
