const U = Auth.guard('ga');
<<<<<<< HEAD
if (!U) throw new Error('Belum masuk');
=======
>>>>>>> 0b8c15b75263d3bf8ceb4064e1d313358c8fcab5
header();
tickClock();
let mode = 'dash';

<<<<<<< HEAD
=======
const waText = b => {
  const r = b.ruang || {}, k = b.kegiatan || {}, p = b.pemohon || {};
  const t1 = r.tanggalAwal || r.tanggal || '-', t2 = r.tanggalAkhir || t1;
  const tgl = t1 === t2 ? fmtDate(t1) : `${fmtDate(t1)} s/d ${fmtDate(t2)}`;
  const fas = (b.fasilitas && b.fasilitas.length)
    ? b.fasilitas.map(f => `${f.nama} (x${f.jumlah})`).join(', ')
    : '-';
  const atasan = b.delegasiAtasan
    ? `\nAtasan / Kaprodi: ${b.delegasiAtasan.namaAtasan || '-'} (${b.delegasiAtasan.tag || 'Kaprodi'})`
    : '';
  const accGa = (b.ga && b.ga.nama) ? `\nACC Akhir GA: ${b.ga.nama} (${b.ga.jabatan || 'Kepala Bagian Umum'})` : '';

  return `*PEMINJAMAN DISETUJUI* (${b.id})\nKegiatan: ${k.judul || '-'}\nJenis: ${(k.jenis && k.jenis.length) ? k.jenis.join(', ') : '-'}\nPemohon: ${p.nama || '-'} (${p.nid || '-'}) · ${p.unit || '-'} (${p.jab || '-'})\nNo. HP/WA: ${p.hp || '-'}\nRuang: ${r.nama || '-'} (${r.gedung || '-'})\nTanggal: ${tgl}\nJam: ${r.mulai || '-'}–${r.selesai || '-'} WIB\nSifat: ${r.sifat || 'Sekali pakai'}${r.jadwal ? ` (${r.jadwal})` : ''}\nPeserta: ${k.peserta || 0} orang\nPJK: ${k.pjk || '-'}${atasan}${accGa}\nFasilitas: ${fas}`;
};

const waLink = b => `https://wa.me/6283160386792?text=${encodeURIComponent(waText(b))}`;

>>>>>>> 0b8c15b75263d3bf8ceb4064e1d313358c8fcab5
function dash() {
  const a = Store.all(), t = nowWIB().date;
  const c = s => a.filter(b => s.includes(b.status)).length;
  const today = Store.approvedOn(t);
  const w = a.filter(b => b.status === 'menunggu_ga');
<<<<<<< HEAD
  const bentrok = w.filter(b => bookingConflicts(b).length).length;
=======
  const bentrok = w.filter(b => roomConflicts(b.ruang.roomId, b.ruang.tanggal, b.ruang.mulai, b.ruang.selesai, b.id).length).length;
>>>>>>> 0b8c15b75263d3bf8ceb4064e1d313358c8fcab5

  $('#dash').innerHTML =
    statCards([
      { n: w.length, l: 'Menunggu keputusan GA', c: 'hl' },
      { n: bentrok, l: 'Terdeteksi bentrok' },
      { n: c(['disetujui']), l: 'Disetujui (ACC GA)', c: 'hl' },
      { n: c(['ditolak_ga']), l: 'Ditolak GA' },
      { n: new Set(today.map(b => b.ruang.roomId)).size + '/' + ROOMS.length, l: 'Ruangan dipakai hari ini' }
    ]) +
    `<div class="dgrid">
      <div class="card">
        <h3>Ruangan dipakai hari ini</h3>
<<<<<<< HEAD
        ${miniTable(today, [['Ruang', b => esc(b.ruang.nama) + ' <small>(' + esc(b.ruang.gedung) + ')</small>'], ['Jam', b => esc(b.ruang.mulai) + '–' + esc(b.ruang.selesai)], ['Kegiatan', b => esc(b.kegiatan.judul)]], 'Tidak ada ruangan yang dipinjam hari ini.')}
        <h3 style="margin-top:20px">Menunggu ACC akhir GA</h3>
        ${miniTable(w.slice(0, 5), [['Pemohon', b => esc(b.pemohon.nama)], ['Ruang', b => esc(b.ruang.nama)], ['Tanggal', b => esc(fmtRangeShort(b.ruang))]], 'Tidak ada antrean.')}
      </div>
      <div class="card">
        <h3>Barang dipinjam hari ini</h3>
        ${barRows(ALL_ITEMS.map(e => ({ l: e.name, n: equipUsed(e.id, t) })).filter((x, i) => i < EQUIPMENT.length || x.n))}
=======
        ${miniTable(today, [['Ruang', b => b.ruang.nama + ' <small>(' + b.ruang.gedung + ')</small>'], ['Jam', b => b.ruang.mulai + '–' + b.ruang.selesai], ['Kegiatan', b => b.kegiatan.judul]], 'Tidak ada ruangan yang dipinjam hari ini.')}
        <h3 style="margin-top:20px">Menunggu ACC akhir GA</h3>
        ${miniTable(w.slice(0, 5), [['Pemohon', b => b.pemohon.nama], ['Ruang', b => b.ruang.nama], ['Tanggal', b => b.ruang.tanggal]], 'Tidak ada antrean.')}
      </div>
      <div class="card">
        <h3>Barang dipinjam hari ini</h3>
        ${barRows(EQUIPMENT.map(e => ({ l: e.name, n: equipUsed(e.id, t) })))}
>>>>>>> 0b8c15b75263d3bf8ceb4064e1d313358c8fcab5
        <p style="color:var(--mute);font-size:13px">Stok total: ${EQUIPMENT.map(e => e.name.split(' ')[0] + ' ' + e.total).join(' · ')}</p>
        <h3 style="margin-top:20px">Ringkasan keputusan GA</h3>
        ${barRows([
          { l: 'Disetujui', n: c(['disetujui']), col: 'var(--ok)' },
          { l: 'Ditolak GA', n: c(['ditolak_ga']), col: 'var(--bad)' },
<<<<<<< HEAD
          { l: 'Dibatalkan pemohon', n: c(['dibatalkan']), col: 'var(--mute)' },
=======
>>>>>>> 0b8c15b75263d3bf8ceb4064e1d313358c8fcab5
          { l: 'Menunggu GA', n: w.length, col: 'var(--gold)' }
        ])}
      </div>
    </div>`;
}

<<<<<<< HEAD
const stockShort = b => (b.fasilitas || []).filter(f => {
  const e = ALL_ITEMS.find(x => x.id === f.id);
  return e && f.jumlah > e.total - equipUsedMax(f.id, fasWin(b), b.id);
});

=======
>>>>>>> 0b8c15b75263d3bf8ceb4064e1d313358c8fcab5
function draw() {
  $('#dash').hidden = mode !== 'dash';
  $('#list').hidden = mode === 'dash';
  if (mode === 'dash') return dash();

<<<<<<< HEAD
  const l = Store.all().filter(b => mode === 'baru' ? b.status === 'menunggu_ga' : ['disetujui', 'ditolak_ga', 'dibatalkan'].includes(b.status));
=======
  const all = Store.all();
  const l = all.filter(b => mode === 'baru' ? b.status === 'menunggu_ga' : ['disetujui', 'ditolak_ga'].includes(b.status));
>>>>>>> 0b8c15b75263d3bf8ceb4064e1d313358c8fcab5

  $('#list').innerHTML = l.length ? l.map(b => {
    let ex = '';
    if (b.status === 'menunggu_ga') {
<<<<<<< HEAD
      const c = bookingConflicts(b), short = stockShort(b);
      ex = c.length
        ? `<div class="alert bad" style="margin-top:12px"><b>Bentrok:</b> ${esc(b.ruang.nama)} sudah dipinjam ${esc(fmtRangeShort(c[0].ruang))}, ${esc(c[0].ruang.mulai)}–${esc(c[0].ruang.selesai)} oleh ${esc(c[0].pemohon.nama)} (${esc(c[0].kegiatan.judul)}). Pengajuan harus ditolak.</div>`
        : `<div class="alert ok" style="margin-top:12px">Ruangan kosong pada rentang tanggal &amp; waktu ini.</div>`;
      if (short.length) ex += `<div class="alert wait">Stok kurang: ${short.map(f => esc(f.nama)).join(', ')}.</div>`;
      ex += `<textarea data-n="${esc(b.id)}" placeholder="Catatan keputusan ${c.length ? '(alasan penolakan)' : '(opsional)'}"></textarea>
             <div style="display:flex;gap:8px;margin-top:10px">
               <button class="btn ok" data-a="${esc(b.id)}" ${c.length || short.length ? 'disabled' : ''}>ACC Akhir (Setujui)</button>
               <button class="btn bad" data-r="${esc(b.id)}">Tolak</button>
             </div>`;
    } else if (b.status === 'disetujui') {
      const penentu = (b.ga && b.ga.nama) ? `${b.ga.nama} (${b.ga.jabatan || 'Kepala Bagian Umum'})` : U.nama;
      ex = `<div class="alert ok" style="margin-top:12px">ACC terakhir oleh: <b>${esc(penentu)}</b></div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
              <a class="btn ok" target="_blank" rel="noopener" href="${waUrl(CONFIG.SECURITY_WA, waTextSecurity(b))}">Kirim ke Security/OB via WhatsApp</a>
              <a class="btn ok" target="_blank" rel="noopener" href="${waUrl(waPhone(b.pemohon.hp), waTextPemohon(b))}">Kabari pemohon via WhatsApp</a>
              <button type="button" class="btn ghost" data-copy="${esc(b.id)}" data-k="security">Salin teks (Security/OB)</button>
            </div>`;
    } else if (b.status === 'ditolak_ga') {
      ex = `<div style="margin-top:10px"><a class="btn ghost" target="_blank" rel="noopener" href="${waUrl(waPhone(b.pemohon.hp), waTextTolak(b, 'GA'))}">Kabari pemohon via WhatsApp</a></div>`;
    } else if (b.status === 'dibatalkan' && b.batal && b.batal.setelahDisetujui) {
      ex = `<div style="margin-top:10px"><a class="btn ghost" target="_blank" rel="noopener" href="${waUrl(CONFIG.SECURITY_WA, waTextBatal(b))}">Kabari Security/OB (pembatalan) via WhatsApp</a></div>`;
    }
=======
      const c = roomConflicts(b.ruang.roomId, b.ruang.tanggal, b.ruang.mulai, b.ruang.selesai, b.id);
      const short = b.fasilitas.filter(f => {
        const e = EQUIPMENT.find(x => x.id === f.id);
        return e && f.jumlah > e.total - equipUsed(f.id, b.ruang.tanggal);
      });

      ex = c.length
        ? `<div class="alert bad" style="margin-top:12px"><b>Bentrok:</b> ${b.ruang.nama} sudah dipinjam ${c[0].ruang.mulai}–${c[0].ruang.selesai} oleh ${c[0].pemohon.nama} (${c[0].kegiatan.judul}). Pengajuan harus ditolak.</div>`
        : `<div class="alert ok" style="margin-top:12px">Ruangan kosong pada waktu ini.</div>`;

      if (short.length) {
        ex += `<div class="alert wait">Stok kurang: ${short.map(f => f.nama).join(', ')}.</div>`;
      }

      ex += `<textarea data-n="${b.id}" placeholder="Catatan keputusan ${c.length ? '(alasan penolakan)' : '(opsional)'}"></textarea>
             <div style="display:flex;gap:8px;margin-top:10px">
               <button class="btn ok" data-a="${b.id}" ${c.length || short.length ? 'disabled' : ''}>ACC Akhir (Setujui)</button>
               <button class="btn bad" data-r="${b.id}">Tolak</button>
             </div>`;
    } else if (b.status === 'disetujui') {
      const penentu = (b.ga && b.ga.nama) ? `${b.ga.nama} (${b.ga.jabatan || 'Kepala Bagian Umum'})` : U.nama;
      ex = `<div class="alert ok" style="margin-top:12px">ACC terakhir oleh: <b>${penentu}</b></div>
            <a class="btn ok" style="margin-top:10px" target="_blank" rel="noopener" href="${waLink(b)}">Kirim ke Security/OB via WhatsApp</a>`;
    }

>>>>>>> 0b8c15b75263d3bf8ceb4064e1d313358c8fcab5
    return reqCard(b, ex);
  }).join('') : `<div class="card empty">${mode === 'baru' ? 'Tidak ada pengajuan yang menunggu keputusan GA.' : 'Belum ada keputusan.'}</div>`;

  $$('[data-a]').forEach(x => x.onclick = () => decide(x.dataset.a, true));
  $$('[data-r]').forEach(x => x.onclick = () => decide(x.dataset.r, false));
}

function decide(id, ok) {
  const n = $(`[data-n="${id}"]`).value.trim();
  if (!ok && !n) return toast('Isi alasan penolakan.');
<<<<<<< HEAD
  const cur = Store.all().find(x => x.id === id);
  if (!cur || cur.status !== 'menunggu_ga') return toast('Status pengajuan sudah berubah. Muat ulang halaman.');
  if (ok) {
    if (bookingConflicts(cur).length) return toast('Ruang bentrok, tidak bisa disetujui.');
    if (stockShort(cur).length) return toast('Stok barang tidak cukup, tidak bisa disetujui.');
  }
  Store.update(id, b => {
    b.status = ok ? 'disetujui' : 'ditolak_ga';
    b.ga = { username: U.u, nama: U.nama, jabatan: U.jabatan, tanggal: nowWIB().date, catatan: n };
    if (ok) b.security = { dicatat: false };
  }, U.nama);

  toast(ok ? `ACC akhir oleh ${U.nama}. Kirim datanya ke security lewat WhatsApp.` : 'Pengajuan ditolak.');
  mode = 'selesai';
=======

  if (ok) {
    const b = Store.all().find(x => x.id === id);
    if (roomConflicts(b.ruang.roomId, b.ruang.tanggal, b.ruang.mulai, b.ruang.selesai, id).length) {
      return toast('Ruang bentrok, tidak bisa disetujui.');
    }
  }

  Store.update(id, b => {
    b.status = ok ? 'disetujui' : 'ditolak_ga';
    b.ga = {
      nama: U.nama,
      jabatan: U.jabatan,
      tanggal: nowWIB().date,
      catatan: n
    };
    if (ok) b.security = { dicatat: false };
  });

  toast(ok ? `ACC akhir oleh ${U.nama}. Kirim datanya ke security lewat WhatsApp.` : 'Pengajuan ditolak.');
  mode = ok ? 'selesai' : mode;
>>>>>>> 0b8c15b75263d3bf8ceb4064e1d313358c8fcab5
  $$('.tabs button').forEach(t => t.classList.toggle('on', t.dataset.t === mode));
  draw();
}

tabs(t => { mode = t; draw(); });
draw();

(function() {
  function getBtn() { return document.getElementById('btnDownloadArsip'); }
  function getMenu() { return document.getElementById('dropdownArsip'); }

  function setOpen(open) {
    const btn = getBtn(), menu = getMenu();
    if (!btn || !menu) return;
    menu.style.display = open ? 'flex' : 'none';
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function safeDate(v) {
    if (!v) return '-';
    try { return typeof fmtDate === 'function' ? fmtDate(v) : String(v); }
    catch (_) { return String(v); }
  }

  function getRows() {
    const list = (typeof Store !== 'undefined' && typeof Store.all === 'function') ? Store.all() : [];
    return list.map((b, i) => {
      const r = b.ruang || {}, k = b.kegiatan || {}, p = b.pemohon || {};
      const t1 = r.tanggalAwal || r.tanggal || '';
      const t2 = r.tanggalAkhir || t1;
      const tgl = !t1 ? '-' : (t1 === t2 ? safeDate(t1) : `${safeDate(t1)} s/d ${safeDate(t2)}`);
      const fas = (Array.isArray(b.fasilitas) && b.fasilitas.length)
        ? b.fasilitas.map(f => `${f.nama} (x${f.jumlah})`).join(', ')
        : '-';
      const atasan = b.delegasiAtasan
        ? `${b.delegasiAtasan.namaAtasan || '-'} (${b.delegasiAtasan.tag || 'Kaprodi'})`
        : '-';
      const accGa = (b.ga && b.ga.nama) ? `${b.ga.nama} (${b.ga.jabatan || 'GA'})` : '-';
      const st = (typeof STATUS !== 'undefined' && STATUS[b.status]) ? STATUS[b.status][0] : (b.status || '-');

      return {
        No: i + 1,
        Kode: b.id || '-',
        Status: st,
        Pemohon: `${p.nama || '-'} (${p.nid || '-'})`,
        Unit_Jabatan: `${p.unit || '-'} / ${p.jab || '-'}`,
        HP_WA: p.hp || '-',
        Kegiatan: k.judul || '-',
        Jenis: (Array.isArray(k.jenis) && k.jenis.length) ? k.jenis.join(', ') : '-',
        Ruang: `${r.nama || '-'} (${r.gedung || '-'})`,
        Tanggal: tgl,
        Jam: `${r.mulai || '-'} - ${r.selesai || '-'}`,
        Peserta: k.peserta || 0,
        PJK: k.pjk || '-',
        Atasan_Kaprodi: atasan,
        ACC_Akhir_GA: accGa,
        Fasilitas: fas
      };
    });
  }

  function saveBlob(data, filename, mime) {
    const blob = new Blob([data], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function escPdf(s) {
    return String(s ?? '')
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^\x20-\x7E]/g, ' ')
      .replace(/\\/g, '\\\\')
      .replace(/\(/g, '\\(')
      .replace(/\)/g, '\\)');
  }

  function wrapText(text, maxChars) {
    const clean = String(text ?? '-').replace(/\s+/g, ' ').trim() || '-';
    if (clean.length <= maxChars) return [clean];
    const words = clean.split(' ');
    const lines = [];
    let cur = '';
    for (const w of words) {
      if (w.length > maxChars) {
        if (cur) { lines.push(cur); cur = ''; }
        for (let i = 0; i < w.length; i += maxChars) {
          lines.push(w.slice(i, i + maxChars));
        }
        continue;
      }
      const next = cur ? `${cur} ${w}` : w;
      if (next.length <= maxChars) {
        cur = next;
      } else {
        lines.push(cur);
        cur = w;
      }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function makePdf(rows, tglLabel) {
    const W = 842;
    const H = 595;
    const marginX = 24;
    const topY = H - 28;
    const bottomY = 34;

    const cols = [
      { title: 'No', width: 26, align: 'center', maxC: 3, get: x => String(x.No) },
      { title: 'Kode', width: 56, align: 'left', maxC: 9, get: x => x.Kode },
      { title: 'Status', width: 66, align: 'left', maxC: 11, get: x => x.Status },
      { title: 'Pemohon & Unit', width: 116, align: 'left', maxC: 20, get: x => `${x.Pemohon} - ${x.Unit_Jabatan}` },
      { title: 'Kegiatan', width: 92, align: 'left', maxC: 15, get: x => x.Kegiatan },
      { title: 'Ruang', width: 96, align: 'left', maxC: 16, get: x => x.Ruang },
      { title: 'Tanggal', width: 106, align: 'left', maxC: 18, get: x => x.Tanggal },
      { title: 'Jam', width: 58, align: 'left', maxC: 10, get: x => x.Jam },
      { title: 'Atasan / Kaprodi', width: 88, align: 'left', maxC: 15, get: x => x.Atasan_Kaprodi },
      { title: 'ACC Akhir GA', width: 88, align: 'left', maxC: 15, get: x => x.ACC_Akhir_GA }
    ];

    const tableWidth = cols.reduce((acc, c) => acc + c.width, 0);
    const lineH = 10.5;
    const padY = 6;
    const padX = 5;

    const preparedRows = (rows && rows.length ? rows : [{
      No: '-', Kode: '-', Status: '-', Pemohon: 'Belum ada data arsip',
      Unit_Jabatan: '', Kegiatan: '-', Ruang: '-', Tanggal: '-',
      Jam: '-', Atasan_Kaprodi: '-', ACC_Akhir_GA: '-'
    }]).map((r) => {
      const cellLines = cols.map(c => wrapText(c.get(r), c.maxC));
      const maxLines = Math.max(1, ...cellLines.map(arr => arr.length));
      const rowH = maxLines * lineH + padY * 2;
      return { cellLines, rowH };
    });

    const headerH = 22;
    const headerStartY = topY - 48;
    const bodyStartY = headerStartY - headerH;

    const pages = [];
    let curPage = [];
    let curY = bodyStartY;

    for (const pr of preparedRows) {
      if (curY - pr.rowH < bottomY && curPage.length > 0) {
        pages.push(curPage);
        curPage = [];
        curY = bodyStartY;
      }
      curPage.push(pr);
      curY -= pr.rowH;
    }
    pages.push(curPage);

    const objs = [];
    const addObj = (body) => { objs.push({ id: objs.length + 1, body }); return objs.length; };

    const catalogId = addObj('');
    const pagesId = addObj('');
    const fontRegId = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
    const fontBoldId = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');
    const pageIds = [];

    const drawRect = (ops, x, yTop, w, h, fillRgb, strokeRgb, lw = 0.6) => {
      const yBot = yTop - h;
      ops.push(`${lw} w`);
      if (fillRgb) ops.push(`${fillRgb[0]} ${fillRgb[1]} ${fillRgb[2]} rg`);
      if (strokeRgb) ops.push(`${strokeRgb[0]} ${strokeRgb[1]} ${strokeRgb[2]} RG`);
      ops.push(`${x.toFixed(2)} ${yBot.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re`);
      if (fillRgb && strokeRgb) ops.push('B');
      else if (fillRgb) ops.push('f');
      else ops.push('S');
    };

    const drawText = (ops, fontKey, size, x, yBaseline, text, rgb = [0.06, 0.09, 0.16]) => {
      ops.push('BT');
      ops.push(`/${fontKey} ${size} Tf`);
      ops.push(`${rgb[0]} ${rgb[1]} ${rgb[2]} rg`);
      ops.push(`${x.toFixed(2)} ${yBaseline.toFixed(2)} Td`);
      ops.push(`(${escPdf(text)}) Tj`);
      ops.push('ET');
    };

    pages.forEach((pRows, pageIdx) => {
      const contentId = addObj('');
      const pageId = addObj(
        `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 ${fontRegId} 0 R /F2 ${fontBoldId} 0 R >> >> /Contents ${contentId} 0 R >>`
      );
      pageIds.push(pageId);

      const ops = [];

      drawRect(ops, marginX, topY, tableWidth, 38, [0.09, 0.22, 0.43], null, 0);
      drawText(ops, 'F2', 12.5, marginX + 12, topY - 16, 'ARSIP PEMINJAMAN RUANG & BARANG - GENERAL AFFAIR', [1, 1, 1]);
      drawText(ops, 'F1', 8.5, marginX + 12, topY - 29, 'Politeknik Kelapa Sawit Citra Widya Edukasi  |  Rekapitulasi Data Pengajuan', [0.85, 0.90, 0.98]);
      drawText(ops, 'F1', 8.5, marginX + tableWidth - 155, topY - 22, `Tanggal Cetak: ${tglLabel}`, [0.92, 0.95, 1]);

      let xCursor = marginX;
      cols.forEach((c) => {
        drawRect(ops, xCursor, headerStartY, c.width, headerH, [0.13, 0.28, 0.52], [0.10, 0.22, 0.42], 0.7);
        const textX = c.align === 'center' ? xCursor + c.width / 2 - 6 : xCursor + padX;
        drawText(ops, 'F2', 8, textX, headerStartY - 14, c.title, [1, 1, 1]);
        xCursor += c.width;
      });

      let yCursor = bodyStartY;
      pRows.forEach((pr, rIdx) => {
        const bg = rIdx % 2 === 1 ? [0.97, 0.98, 0.99] : [1, 1, 1];
        let cx = marginX;
        cols.forEach((c, cIdx) => {
          drawRect(ops, cx, yCursor, c.width, pr.rowH, bg, [0.78, 0.82, 0.88], 0.5);
          const lines = pr.cellLines[cIdx];
          lines.forEach((ln, lIdx) => {
            const tx = c.align === 'center' ? cx + c.width / 2 - (ln.length * 2.2) : cx + padX;
            const ty = yCursor - padY - 7.5 - lIdx * lineH;
            const fKey = (cIdx === 1 || cIdx === 2) ? 'F2' : 'F1';
            const fSize = cIdx === 0 ? 7.8 : 7.5;
            drawText(ops, fKey, fSize, tx, ty, ln, [0.06, 0.09, 0.16]);
          });
          cx += c.width;
        });
        yCursor -= pr.rowH;
      });

      ops.push('0.5 w');
      ops.push('0.80 0.84 0.89 RG');
      ops.push(`${marginX} 24 m ${marginX + tableWidth} 24 l S`);
      drawText(ops, 'F1', 7.5, marginX, 13, 'Dokumen Arsip Sistem Peminjaman Ruang & Barang — Politeknik CWE', [0.39, 0.45, 0.55]);
      drawText(ops, 'F1', 7.5, marginX + tableWidth - 75, 13, `Halaman ${pageIdx + 1} dari ${pages.length}`, [0.39, 0.45, 0.55]);

      const stream = ops.join('\n');
      objs[contentId - 1].body = `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`;
    });

    objs[pagesId - 1].body = `<< /Type /Pages /Kids [${pageIds.map(id => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`;
    objs[catalogId - 1].body = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;

    let pdf = '%PDF-1.4\n';
    const offsets = [0];
    objs.forEach((o) => {
      offsets.push(pdf.length);
      pdf += `${o.id} 0 obj\n${o.body}\nendobj\n`;
    });

    const xref = pdf.length;
    pdf += `xref\n0 ${objs.length + 1}\n`;
    pdf += '0000000000 65535 f \n';
    for (let i = 1; i <= objs.length; i++) {
      pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
    }
    pdf += `trailer\n<< /Size ${objs.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xref}\n%%EOF`;
    return pdf;
  }

  document.addEventListener('click', (e) => {
    const btn = getBtn(), menu = getMenu();
    if (btn && e.target.closest('#btnDownloadArsip')) {
      e.preventDefault();
      e.stopPropagation();
      setOpen(!(menu && menu.style.display === 'flex'));
      return;
    }

    const excelBtn = e.target.closest('#btnExcel');
    if (excelBtn) {
      e.preventDefault();
      e.stopPropagation();
      setOpen(false);
      const rows = getRows();
      const tgl = (typeof nowWIB === 'function') ? nowWIB().date : new Date().toISOString().slice(0, 10);
      if (typeof XLSX !== 'undefined' && XLSX.utils && typeof XLSX.writeFile === 'function') {
        const ws = XLSX.utils.json_to_sheet(rows);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Arsip Peminjaman');
        XLSX.writeFile(wb, `Arsip_Peminjaman_GA_${tgl}.xlsx`);
      } else {
        const hdr = Object.keys(rows[0] || { No: '', Kode: '', Kegiatan: '' });
        const csv = [hdr.join(';'), ...rows.map(r => hdr.map(h => `"${String(r[h] ?? '').replace(/"/g, '""')}"`).join(';'))].join('\r\n');
        saveBlob('\uFEFF' + csv, `Arsip_Peminjaman_GA_${tgl}.csv`, 'text/csv;charset=utf-8;');
<<<<<<< HEAD
        if (typeof toast === 'function') toast('Library Excel tidak termuat (offline), file diunduh sebagai CSV yang tetap bisa dibuka di Excel.');
=======
>>>>>>> 0b8c15b75263d3bf8ceb4064e1d313358c8fcab5
      }
      return;
    }

    const pdfBtn = e.target.closest('#btnPdf');
    if (pdfBtn) {
      e.preventDefault();
      e.stopPropagation();
      setOpen(false);
      const rows = getRows();
      const tgl = (typeof nowWIB === 'function') ? nowWIB().date : new Date().toISOString().slice(0, 10);
      saveBlob(makePdf(rows, tgl), `Arsip_Peminjaman_GA_${tgl}.pdf`, 'application/pdf');
      return;
    }

    if (menu && !menu.contains(e.target)) setOpen(false);
  });
<<<<<<< HEAD
})();

/* ===== Cadangkan / pulihkan data (pemindahan manual antar-browser selama belum ada backend) ===== */
(function () {
  function dl(text, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' })); a.download = name; document.body.append(a); a.click(); a.remove(); }
  document.addEventListener('click', e => {
    if (e.target.closest('#btnBackup')) {
      e.preventDefault();
      dl(JSON.stringify({ versi: 1, diekspor: new Date().toISOString(), bookings: Store.all(), pemohon: Auth.users() }, null, 1), `Cadangan_Peminjaman_${nowWIB().date}.json`);
      toast('Cadangan data diunduh.');
    }
    if (e.target.closest('#btnRestore')) { e.preventDefault(); $('#fileRestore').click(); }
  });
  $('#fileRestore') && $('#fileRestore').addEventListener('change', async ev => {
    const f = ev.target.files[0]; ev.target.value = ''; if (!f) return;
    try {
      const d = JSON.parse(await f.text());
      if (!d || !Array.isArray(d.bookings)) throw new Error('Format cadangan tidak dikenali.');
      const cur = Store.all(), last = b => ((b.log || []).slice(-1)[0] || {}).t || b.dibuat || '';
      let add = 0, upd = 0;
      d.bookings.forEach(nb => {
        if (!nb || !nb.id || !nb.ruang) return;
        const i = cur.findIndex(x => x.id === nb.id);
        if (i < 0) { cur.push(nb); add++; } else if (last(nb) > last(cur[i])) { cur[i] = nb; upd++; }
      });
      Store.save(cur);
      const us = Auth.users(); (d.pemohon || []).forEach(u => { if (u && u.u && !us.some(x => x.u.toLowerCase() === u.u.toLowerCase())) us.push(u); });
      localStorage.setItem('cwe_pemohon', JSON.stringify(us));
      toast(`Pemulihan selesai: ${add} pengajuan baru, ${upd} diperbarui (yang lebih baru dipertahankan).`);
      draw();
    } catch (err) { toast('Gagal memulihkan: ' + err.message); }
  });
})();
=======
})();
>>>>>>> 0b8c15b75263d3bf8ceb4064e1d313358c8fcab5
