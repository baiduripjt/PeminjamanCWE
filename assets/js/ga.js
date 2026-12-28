const U = Auth.guard('ga');
if (!U) throw new Error('Belum masuk');
header();
tickClock();
let mode = 'dash';

function dash() {
  const a = Store.all(), t = nowWIB().date;
  const c = s => a.filter(b => s.includes(b.status)).length;
  const today = Store.approvedOn(t);
  const w = a.filter(b => b.status === 'menunggu_ga');
  const bentrok = w.filter(b => bookingConflicts(b).length).length;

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
        ${miniTable(today, [['Ruang', b => esc(b.ruang.nama) + ' <small>(' + esc(b.ruang.gedung) + ')</small>'], ['Jam', b => esc(b.ruang.mulai) + '–' + esc(b.ruang.selesai)], ['Kegiatan', b => esc(b.kegiatan.judul)]], 'Tidak ada ruangan yang dipinjam hari ini.')}
        <h3 style="margin-top:20px">Menunggu ACC akhir GA</h3>
        ${miniTable(w.slice(0, 5), [['Pemohon', b => esc(b.pemohon.nama)], ['Ruang', b => esc(b.ruang.nama)], ['Tanggal', b => esc(fmtRangeShort(b.ruang))]], 'Tidak ada antrean.')}
      </div>
      <div class="card">
        <h3>Barang dipinjam hari ini</h3>
        ${barRows(ALL_ITEMS.map(e => ({ l: e.name, n: equipUsed(e.id, t) })).filter((x, i) => i < EQUIPMENT.length || x.n))}
        <p style="color:var(--mute);font-size:13px">Stok total: ${EQUIPMENT.map(e => e.name.split(' ')[0] + ' ' + e.total).join(' · ')}</p>
        <h3 style="margin-top:20px">Ringkasan keputusan GA</h3>
        ${barRows([
          { l: 'Disetujui', n: c(['disetujui']), col: 'var(--ok)' },
          { l: 'Ditolak GA', n: c(['ditolak_ga']), col: 'var(--bad)' },
          { l: 'Dibatalkan pemohon', n: c(['dibatalkan']), col: 'var(--mute)' },
          { l: 'Menunggu GA', n: w.length, col: 'var(--gold)' }
        ])}
      </div>
    </div>`;
}

const stockShort = b => (b.fasilitas || []).filter(f => {
  const e = ALL_ITEMS.find(x => x.id === f.id);
  return e && f.jumlah > e.total - equipUsedMax(f.id, fasWin(b), b.id);
});


/* ===== Menu GA > Pengembalian Barang ===== */
let retSearch = '';
let retStatusFilter = 'all';

function formatRupiah(n){return 'Rp ' + Number(n||0).toLocaleString('id-ID')}

function buildReturnRows(){
  const rows = [];
  Store.all().forEach(b=>{
    if(b.status !== 'disetujui')return;
    const r = getReturnInfo(b);
    const due = rEnd(b.ruang);
    const today = nowWIB().date;
    const isLate = (!r || r.status !== 'selesai') && due && today > due;
    const kondisi = (r && r.kondisi) || 'Baik';
    let stKey = 'belum', stLabel = 'Dipinjam', stCls = 'wait';
    if(!r){
      if(isLate){ stKey = 'terlambat_rusak'; stLabel = 'Terlambat'; stCls = 'bad'; }
      else return;
    } else if(r.status === 'menunggu_verifikasi'){
      stKey = 'menunggu'; stLabel = 'Menunggu Verifikasi'; stCls = 'wait';
    } else if(r.status === 'selesai'){
      if(kondisi === 'Rusak' || kondisi === 'Hilang' || (r.hariTelat||0) > 0){
        stKey = 'terlambat_rusak'; stLabel = `Sudah Dikembalikan (${kondisi})`; stCls = 'bad';
      } else {
        stKey = 'selesai'; stLabel = 'Sudah Dikembalikan'; stCls = 'ok';
      }
    } else if(r.status === 'ditolak'){
      stKey = 'ditolak'; stLabel = 'Ditolak'; stCls = 'bad';
    }
    const items = (b.fasilitas && b.fasilitas.length) ? b.fasilitas : [{nama: b.ruang?.nama || 'Ruang', kode_barang: 'RNG'}];
    const namaBarang = items.map(x=>`${x.nama}${x.jumlah?' ×'+x.jumlah:''}`).join(', ');
    const kodeInv = invCodeForBooking(b, 0);
    rows.push({
      booking: b,
      ret: r || {status:'terlambat', kondisi:'Baik', catatan:'', foto:'', tanggalKembali: today},
      id: b.id,
      pemohon: (b.pemohon&&b.pemohon.nama)||'-',
      namaBarang,
      kodeInv,
      tglPinjam: rStart(b.ruang)||'-',
      tglKembali: (r && r.tanggalKembali) || due || '-',
      stKey, stLabel, stCls,
      isLateRusak: stKey === 'terlambat_rusak' || kondisi === 'Rusak' || kondisi === 'Hilang'
    });
  });
  return rows;
}

function renderReturnDrawer(row){
  const root = $('#retDrawerRoot');
  if(!root)return;
  if(!row){ root.innerHTML = ''; return; }
  const b = row.booking, r = row.ret;
  const initKondisi = r.kondisi || 'Baik';
  const fineInfo = calcFine(b, initKondisi);
  root.innerHTML = `
    <div class="ret-drawer-backdrop" id="retBackdrop">
      <div class="ret-drawer" role="dialog" aria-label="Detail Pengembalian ${esc(row.id)}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
          <div>
            <h3 style="margin:0">Detail Pengembalian · ${esc(row.id)}</h3>
            <small style="color:var(--mute)">Kode Inventaris: <code>${esc(row.kodeInv)}</code></small>
          </div>
          <button type="button" class="btn ghost" id="retClose">Tutup ✕</button>
        </div>
        <div class="kv">
          <div><span>Pemohon</span>${esc(row.pemohon)}</div>
          <div><span>Barang</span>${esc(row.namaBarang)}</div>
          <div><span>Tanggal Pinjam</span>${esc(row.tglPinjam)}</div>
          <div><span>Batas / Tgl Kembali</span>${esc(row.tglKembali)}</div>
          <div><span>Status</span><span class="badge b-${row.stCls}">${esc(row.stLabel)}</span></div>
        </div>
        <div>
          <label style="display:block;font-weight:700;margin-bottom:6px">Foto barang saat dikembalikan</label>
          ${r.foto ? `<img src="${r.foto}" alt="Bukti pengembalian" class="ret-photo">` : '<div class="alert wait">Belum ada foto bukti pengembalian (pengajuan lewat kamera).</div>'}
        </div>
        <div>
          <label for="retKondisi">Kondisi Barang</label>
          <select id="retKondisi">
            <option value="Baik" ${initKondisi==='Baik'?'selected':''}>Baik</option>
            <option value="Rusak" ${initKondisi==='Rusak'?'selected':''}>Rusak</option>
            <option value="Hilang" ${initKondisi==='Hilang'?'selected':''}>Hilang</option>
          </select>
        </div>
        <div>
          <label for="retCatatan">Catatan Kerusakan / Verifikasi GA</label>
          <textarea id="retCatatan" rows="3" style="width:100%;border:1px solid var(--line);border-radius:10px;padding:8px 10px">${esc(r.catatan||'')}</textarea>
        </div>
        <div id="retFineBox" class="ret-fine-box ${fineInfo.denda>0?'':'ok'}">
          <b>Denda Otomatis:</b> ${formatRupiah(fineInfo.denda)}
          ${fineInfo.hariTelat>0 ? ` (Terlambat ${fineInfo.hariTelat} hari × ${formatRupiah(DENDA_PER_HARI)})` : ' (Tidak terlambat)'}
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:auto;padding-top:8px">
          <button type="button" class="btn ok" id="retAccept">Terima Pengembalian</button>
          <button type="button" class="btn bad" id="retReject">Tolak</button>
        </div>
      </div>
    </div>`;

  const close = ()=>{ root.innerHTML = ''; };
  $('#retClose', root).onclick = close;
  $('#retBackdrop', root).onclick = e=>{ if(e.target.id==='retBackdrop') close(); };

  const updateFinePreview = ()=>{
    const k = $('#retKondisi', root).value;
    const f = calcFine(b, k);
    const box = $('#retFineBox', root);
    box.className = 'ret-fine-box ' + (f.denda>0?'':'ok');
    box.innerHTML = `<b>Denda Otomatis:</b> ${formatRupiah(f.denda)} ${f.hariTelat>0?`(Terlambat ${f.hariTelat} hari × ${formatRupiah(DENDA_PER_HARI)})`:'(Tidak terlambat)'}`;
  };
  $('#retKondisi', root).onchange = updateFinePreview;

  $('#retAccept', root).onclick = ()=>{
    const kondisi = $('#retKondisi', root).value;
    const catatan = ($('#retCatatan', root).value||'').trim();
    const f = calcFine(b, kondisi);
    const updated = {
      ...r,
      status: 'selesai',
      kondisi,
      catatan,
      hariTelat: f.hariTelat,
      denda: f.denda,
      statusInventaris: kondisi === 'Baik' ? 'Tersedia' : (kondisi === 'Rusak' ? 'Perlu Perbaikan' : 'Hilang'),
      diverifikasiOleh: U.nama,
      diverifikasiPada: new Date().toISOString()
    };
    setReturnInfo(row.id, updated);
    Store.update(row.id, x=>{ x.statusPengembalian='selesai'; x.stokKembali=kondisi==='Baik'; }, U.nama);
    toast(`Pengembalian ${row.id} diterima. Stok inventaris diperbarui (${updated.statusInventaris}).`);
    close();
    draw();
  };

  $('#retReject', root).onclick = ()=>{
    const kondisi = $('#retKondisi', root).value;
    const catatan = ($('#retCatatan', root).value||'').trim() || 'Ditolak oleh GA, mohon cek ulang fisik/foto barang.';
    const f = calcFine(b, kondisi);
    setReturnInfo(row.id, {
      ...r,
      status: 'ditolak',
      kondisi,
      catatan,
      hariTelat: f.hariTelat,
      denda: f.denda,
      statusInventaris: 'Dipinjam',
      diverifikasiOleh: U.nama,
      diverifikasiPada: new Date().toISOString()
    });
    toast(`Pengembalian ${row.id} ditolak.`);
    close();
    draw();
  };
}

function drawReturns(){
  $('#dash').innerHTML = '';
  const allRows = buildReturnRows();
  const cntMenunggu = allRows.filter(x=>x.stKey==='menunggu').length;
  const cntSelesai = allRows.filter(x=>x.stKey==='selesai').length;
  const cntTelatRusak = allRows.filter(x=>x.isLateRusak).length;

  const q = retSearch.trim().toLowerCase();
  const filtered = allRows.filter(x=>{
    const matchQ = !q || x.namaBarang.toLowerCase().includes(q) || x.pemohon.toLowerCase().includes(q) || x.id.toLowerCase().includes(q) || x.kodeInv.toLowerCase().includes(q);
    if(!matchQ)return false;
    if(retStatusFilter === 'all')return true;
    if(retStatusFilter === 'menunggu')return x.stKey === 'menunggu';
    if(retStatusFilter === 'selesai')return x.stKey === 'selesai';
    if(retStatusFilter === 'terlambat_rusak')return x.isLateRusak;
    if(retStatusFilter === 'ditolak')return x.stKey === 'ditolak';
    return true;
  });

  $('#list').innerHTML = `
    <div class="ret-stats">
      <div class="card"><h3>Menunggu Verifikasi</h3><div style="font-size:28px;font-weight:800;color:var(--gold)">${cntMenunggu}</div></div>
      <div class="card"><h3>Sudah Dikembalikan</h3><div style="font-size:28px;font-weight:800;color:var(--ok)">${cntSelesai}</div></div>
      <div class="card"><h3>Terlambat / Rusak</h3><div style="font-size:28px;font-weight:800;color:var(--bad)">${cntTelatRusak}</div></div>
    </div>
    <div class="card">
      <div class="ret-toolbar">
        <input type="search" id="retSearch" placeholder="Cari nama barang / nama pemohon..." value="${esc(retSearch)}">
        <select id="retFilter">
          <option value="all" ${retStatusFilter==='all'?'selected':''}>Semua Status</option>
          <option value="menunggu" ${retStatusFilter==='menunggu'?'selected':''}>Menunggu Verifikasi</option>
          <option value="selesai" ${retStatusFilter==='selesai'?'selected':''}>Sudah Dikembalikan</option>
          <option value="terlambat_rusak" ${retStatusFilter==='terlambat_rusak'?'selected':''}>Terlambat / Rusak</option>
          <option value="ditolak" ${retStatusFilter==='ditolak'?'selected':''}>Ditolak</option>
        </select>
      </div>
      <div class="tbl-wrap">
        <table class="tbl">
          <thead>
            <tr>
              <th>Kode Pinjam</th>
              <th>Nama Pemohon</th>
              <th>Nama Barang</th>
              <th>Kode Inventaris</th>
              <th>Tanggal Pinjam</th>
              <th>Tanggal Kembali</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.length ? filtered.map(x=>`
              <tr class="ret-row" data-ret-id="${esc(x.id)}">
                <td><b>${esc(x.id)}</b></td>
                <td>${esc(x.pemohon)}</td>
                <td>${esc(x.namaBarang)}</td>
                <td><code>${esc(x.kodeInv)}</code></td>
                <td>${esc(x.tglPinjam)}</td>
                <td>${esc(x.tglKembali)}</td>
                <td><span class="badge b-${x.stCls}">${esc(x.stLabel)}</span></td>
              </tr>
            `).join('') : '<tr><td colspan="7" class="empty">Belum ada data pengembalian yang sesuai.</td></tr>'}
          </tbody>
        </table>
      </div>
    </div>`;

  $('#retSearch').oninput = e=>{ retSearch = e.target.value; drawReturns(); };
  $('#retFilter').onchange = e=>{ retStatusFilter = e.target.value; drawReturns(); };
  $$('[data-ret-id]').forEach(tr=>{
    tr.onclick = ()=>{
      const row = allRows.find(x=>x.id === tr.dataset.retId);
      if(row)renderReturnDrawer(row);
    };
  });
}

function draw() {
  if (mode === 'kembali') { drawReturns(); return; }
  $('#retDrawerRoot') && ($('#retDrawerRoot').innerHTML = '');
  $('#dash').hidden = mode !== 'dash';
  $('#list').hidden = mode === 'dash';
  if (mode === 'dash') return dash();

  const l = Store.all().filter(b => mode === 'baru' ? b.status === 'menunggu_ga' : ['disetujui', 'ditolak_ga', 'dibatalkan'].includes(b.status));

  $('#list').innerHTML = l.length ? l.map(b => {
    let ex = '';
    if (b.status === 'menunggu_ga') {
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
    return reqCard(b, ex);
  }).join('') : `<div class="card empty">${mode === 'baru' ? 'Tidak ada pengajuan yang menunggu keputusan GA.' : 'Belum ada keputusan.'}</div>`;

  $$('[data-a]').forEach(x => x.onclick = () => decide(x.dataset.a, true));
  $$('[data-r]').forEach(x => x.onclick = () => decide(x.dataset.r, false));
}

function decide(id, ok) {
  const n = $(`[data-n="${id}"]`).value.trim();
  if (!ok && !n) return toast('Isi alasan penolakan.');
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

  function escHtml(v) {
    return String(v ?? '-')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getRows() {
    const list = (typeof Store !== 'undefined' && typeof Store.all === 'function') ? Store.all() : [];
    return list.map((b, i) => {
      const r = b.ruang || {}, k = b.kegiatan || {}, p = b.pemohon || {};
      const t1 = r.tanggalAwal || r.tanggal || '';
      const t2 = r.tanggalAkhir || t1;
      const tgl = !t1 ? '-' : (t1 === t2 ? safeDate(t1) : `${safeDate(t1)} s/d ${safeDate(t2)}`);
      const fas = (Array.isArray(b.fasilitas) && b.fasilitas.length)
        ? b.fasilitas.filter(f => f && f.nama && Number(f.jumlah ?? 1) > 0).map(f => `${f.nama} ×${Number(f.jumlah ?? 1)}`).join(', ') || '-'
        : '-';
      const atasan = b.delegasiAtasan
        ? `${b.delegasiAtasan.namaAtasan || '-'} (${b.delegasiAtasan.tag || 'Kaprodi'})`
        : ((b.pj && b.pj.nama) ? b.pj.nama : '-');
      const accGa = (b.ga && b.ga.nama) ? `${b.ga.nama} (${b.ga.jabatan || 'GA'})` : '-';
      const st = (typeof STATUS !== 'undefined' && STATUS[b.status]) ? STATUS[b.status][0] : (b.status || '-');

      return {
        No: i + 1,
        Kode: b.id || '-',
        Status: st,
        Pemohon: p.nama || '-',
        NIM_NID: p.nid || '-',
        Unit: p.unit || '-',
        Jabatan: p.jab || '-',
        HP_WA: p.hp || '-',
        Email: p.email || '-',
        Kegiatan: k.judul || '-',
        Jenis: (Array.isArray(k.jenis) && k.jenis.length) ? k.jenis.join(', ') : (k.jenis || '-'),
        Ruang: r.nama || '-',
        Gedung: r.gedung || '-',
        Tanggal: tgl,
        Tanggal_Ajuan: safeDate(b.tanggalPengajuan || b.tglPengajuan || b.dibuat || ((typeof nowWIB === 'function') ? nowWIB().date : '')),
        Tanggal_GA: safeDate((b.ga && b.ga.tanggal) || ((typeof nowWIB === 'function') ? nowWIB().date : '')),
        Jam: `${r.mulai || '-'} - ${r.selesai || '-'} WIB`,
        Peserta: k.peserta ? `${k.peserta} orang` : '-',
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

  function renderLembarBukti(item) {
    const r = (item && item.ruang) || {};
    const k = (item && item.kegiatan) || {};
    const p = (item && item.pemohon) || {};
    const kode = item.Kode || 'PJM-FORM';
    const stLower = String(item.Status || '').toLowerCase();
    const isSetuju = stLower.includes('disetujui') || stLower.includes('acc');
    const isTolak = stLower.includes('ditolak');
    const badgeCls = isSetuju ? 'st-ok' : (isTolak ? 'st-bad' : 'st-wait');
    const badgeTxt = isSetuju ? 'DISETUJUI' : (isTolak ? 'DITOLAK' : escHtml(item.Status || 'MENUNGGU'));

    const domLogo = document.querySelector('img[src*="logo"]');
    const logoSrc = (domLogo && domLogo.src) ? domLogo.src : '../assets/img/logo.png';

    return `
      <section class="sheet">
        <div class="kop">
          <div class="kop-logo"><img src="${escHtml(logoSrc)}" alt="Logo CWE"></div>
          <div class="kop-title">
            <div class="judul">BUKTI PERSETUJUAN PENGGUNAAN RUANG</div>
            <div class="sub">Politeknik Kelapa Sawit Citra Widya Edukasi — Arsip General Affair</div>
          </div>
          <table class="kop-meta">
            <tr><td>No. Pengajuan</td><td>${escHtml(kode)}</td></tr>
            <tr><td>Tgl. diajukan</td><td>${escHtml(item.Tanggal_Ajuan)}</td></tr>
            <tr><td>Disetujui GA</td><td>${escHtml(item.Tanggal_GA)}</td></tr>
          </table>
        </div>
        <div class="badge-wrap"><span class="st-badge ${badgeCls}">${badgeTxt}</span></div>
        <div class="sec">A. Data pemohon</div>
        <div class="grid2">
          <div class="box"><div class="lbl">Nama pemohon</div><div class="val">${escHtml(item.Pemohon)}</div></div>
          <div class="box"><div class="lbl">NIDN / NIP / NIM</div><div class="val">${escHtml(item.NIM_NID)}</div></div>
          <div class="box"><div class="lbl">Unit / Prodi / Bagian</div><div class="val">${escHtml(item.Unit)}</div></div>
          <div class="box"><div class="lbl">Jabatan / Identitas</div><div class="val">${escHtml(item.Jabatan)}</div></div>
          <div class="box"><div class="lbl">No. HP / WA</div><div class="val">${escHtml(item.HP_WA)}</div></div>
          <div class="box"><div class="lbl">Email</div><div class="val">${escHtml(item.Email)}</div></div>
        </div>
        <div class="sec">B. Data kegiatan</div>
        <div class="grid2">
          <div class="box span2"><div class="lbl">Nama / judul kegiatan</div><div class="val">${escHtml(item.Kegiatan)}</div></div>
          <div class="box span2"><div class="lbl">Jenis kegiatan</div><div class="val">${escHtml(item.Jenis)}</div></div>
          <div class="box"><div class="lbl">Jumlah peserta</div><div class="val">${escHtml(item.Peserta)}</div></div>
          <div class="box"><div class="lbl">Penanggung jawab kegiatan</div><div class="val">${escHtml(item.PJK)}</div></div>
        </div>
        <div class="sec">C. Detail peminjaman ruang &amp; barang</div>
        <div class="grid3">
          <div class="box"><div class="lbl">Ruang</div><div class="val">${escHtml(`${item.Ruang} (${item.Gedung})`)}</div></div>
          <div class="box"><div class="lbl">Tanggal</div><div class="val">${escHtml(item.Tanggal)}</div></div>
          <div class="box"><div class="lbl">Jam</div><div class="val">${escHtml(item.Jam)}</div></div>
          <div class="box span3"><div class="lbl">Fasilitas / barang</div><div class="val">${escHtml(item.Fasilitas)}</div></div>
        </div>
        <div class="sec">D. Pengesahan</div>
        <div class="grid3">
          <div class="box"><div class="lbl">Pemohon</div><div class="val">${escHtml(item.Pemohon)}</div></div>
          <div class="box"><div class="lbl">Mengetahui / ACC Atasan</div><div class="val">${escHtml(item.Atasan_Kaprodi)}</div></div>
          <div class="box"><div class="lbl">Menyetujui / ACC GA</div><div class="val">${escHtml(item.ACC_Akhir_GA)}</div></div>
        </div>
      </section>`;
  }

  function cetakArsipSepertiPemohon(rows, tglLabel) {
    const docTitle = `Bukti_Arsip_Peminjaman_GA_${tglLabel}`;
    const win = window.open('', '_blank', 'width=940,height=740');
    if (!win) {
      if (typeof toast === 'function') toast('Izinkan pop-up browser agar jendela cetak/simpan PDF dapat terbuka.');
      return;
    }
    const sheets = (rows && rows.length ? rows : [getRows()[0] || {}])
      .map(renderLembarBukti)
      .join('<div class="page-break"></div>');

    win.document.open();
    win.document.write(
      `<!doctype html><html lang="id"><head><meta charset="utf-8"><title>${escHtml(docTitle)}</title>`
      + '<style>'
      + '@page{size:A4 portrait;margin:10mm}'
      + '*{box-sizing:border-box;font-family:"Plus Jakarta Sans",Arial,sans-serif}'
      + 'body{margin:0;background:#fff;color:#0f172a}'
      + '.sheet{padding:4px 0}'
      + '.kop{display:grid;grid-template-columns:82px 1fr 195px;border:1px solid #334155}'
      + '.kop-logo{display:flex;align-items:center;justify-content:center;padding:6px;border-right:1px solid #334155;background:#fff}'
      + '.kop-logo img{max-width:68px;max-height:54px;object-fit:contain}'
      + '.kop-title{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:8px;border-right:1px solid #334155;text-align:center}'
      + '.kop-title .judul{font-size:13px;font-weight:800;letter-spacing:.2px}'
      + '.kop-title .sub{font-size:10px;font-style:italic;color:#475569;margin-top:3px}'
      + '.kop-meta{width:100%;border-collapse:collapse;font-size:10px}'
      + '.kop-meta td{border-bottom:1px solid #334155;padding:4px 7px}'
      + '.kop-meta tr:last-child td{border-bottom:none}'
      + '.kop-meta td:first-child{font-weight:700;background:#f8fafc;border-right:1px solid #334155;width:48%}'
      + '.badge-wrap{margin:10px 0 4px}'
      + '.st-badge{display:inline-block;padding:4px 12px;border-radius:5px;font-size:11px;font-weight:800;border:1.5px solid}'
      + '.st-ok{color:#15803d;border-color:#15803d;background:#f0fdf4}'
      + '.st-bad{color:#b91c1c;border-color:#b91c1c;background:#fef2f2}'
      + '.st-wait{color:#b45309;border-color:#b45309;background:#fffbeb}'
      + '.sec{font-size:12px;font-weight:700;color:#1d4ed8;border-bottom:1.5px solid #cbd5e1;padding-bottom:3px;margin:10px 0 7px}'
      + '.grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px 12px}'
      + '.grid3{display:grid;grid-template-columns:1fr 1fr 1.1fr;gap:8px 12px}'
      + '.span2{grid-column:span 2}'
      + '.span3{grid-column:span 3}'
      + '.box .lbl{font-size:10px;font-weight:700;color:#334155;margin-bottom:3px}'
      + '.box .val{border:1px solid #cbd5e1;border-radius:6px;padding:6px 9px;font-size:11px;background:#fff;min-height:28px}'
      + '.page-break{page-break-after:always;break-after:page;height:0}'
      + '@media print{body{margin:0}}'
      + '</style></head><body>'
      + sheets
      + `<script>document.title=${JSON.stringify(docTitle)};window.onload=function(){setTimeout(function(){window.print();},250);};<\/script>`
      + '</body></html>'
    );
    win.document.close();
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
      const fileBase = `Bukti_Arsip_Peminjaman_GA_${tgl}`;
      if (typeof XLSX !== 'undefined' && XLSX.utils && typeof XLSX.writeFile === 'function') {
        const ws = XLSX.utils.json_to_sheet(rows);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Arsip Peminjaman');
        XLSX.writeFile(wb, `${fileBase}.xlsx`);
      } else {
        const hdr = Object.keys(rows[0] || { No: '', Kode: '', Kegiatan: '' });
        const csv = [hdr.join(';'), ...rows.map(r => hdr.map(h => `"${String(r[h] ?? '').replace(/"/g, '""')}"`).join(';'))].join('\r\n');
        saveBlob('\uFEFF' + csv, `${fileBase}.csv`, 'text/csv;charset=utf-8;');
        if (typeof toast === 'function') toast('Library Excel tidak termuat (offline), file diunduh sebagai CSV yang tetap bisa dibuka di Excel.');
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
      cetakArsipSepertiPemohon(rows, tgl);
      return;
    }

    if (menu && !menu.contains(e.target)) setOpen(false);
  });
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