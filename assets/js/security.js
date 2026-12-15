const U = Auth.guard('security');
if (!U) throw new Error('Belum masuk');
header(); tickClock();
let mode = 'hari';

function draw() {
  const t = nowWIB().date, all = Store.all();
  $('#list').hidden = mode === 'verif'; $('#verif').hidden = mode !== 'verif';
  if (mode === 'verif') return;
  const approved = all.filter(b => b.status === 'disetujui');
  let html = '';
  if (mode === 'hari') {
    const l = approved.filter(b => rStart(b.ruang) <= t && t <= rEnd(b.ruang)).sort((a, b) => a.ruang.mulai.localeCompare(b.ruang.mulai));
    html = l.length ? l.map(b => {
      const s = b.security || {};
      let ex = '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;align-items:center">';
      if (!s.keluar) ex += `<button type="button" class="btn or" data-out="${esc(b.id)}">Catat kunci/barang diambil</button>`;
      else if (!s.kembali) ex += `<span class="badge b-wait">Sedang dipakai</span><button type="button" class="btn ok" data-in="${esc(b.id)}">Catat dikembalikan</button>`;
      else ex += '<span class="badge b-ok">Sudah dikembalikan</span>';
      ex += `<small style="color:var(--mute)">Kode verifikasi: <b>${esc(verifCode(b))}</b></small></div>`;
      return reqCard(b, ex);
    }).join('') : '<div class="card empty">Tidak ada peminjaman yang disetujui untuk hari ini.</div>';
  } else {
    const batal = all.filter(b => b.status === 'dibatalkan' && b.batal && b.batal.setelahDisetujui && rEnd(b.ruang) >= t);
    const up = approved.filter(b => rStart(b.ruang) > t).sort((a, b) => rStart(a.ruang).localeCompare(rStart(b.ruang)));
    html = (batal.length ? '<h3>Dibatalkan (jangan disiapkan)</h3>' + batal.map(b => reqCard(b)).join('') : '') +
      '<h3>Akan datang</h3>' + (up.length ? up.map(b => reqCard(b)).join('') : '<div class="card empty">Belum ada peminjaman yang akan datang.</div>');
  }
  $('#list').innerHTML = html;
  $$('[data-out]').forEach(x => x.onclick = () => { Store.update(x.dataset.out, b => { b.security = Object.assign({}, b.security, { dicatat: true, keluar: { waktu: new Date().toISOString(), oleh: U.nama } }); }, U.nama); toast('Pengambilan tercatat.'); draw(); });
  $$('[data-in]').forEach(x => x.onclick = async () => {
    const cat = await askText('Catat pengembalian', 'Kondisi kunci/barang (opsional)', false); if (cat === null) return;
    Store.update(x.dataset.in, b => { b.security = Object.assign({}, b.security, { kembali: { waktu: new Date().toISOString(), oleh: U.nama, catatan: cat } }); }, U.nama); toast('Pengembalian tercatat.'); draw();
  });
}
tabs(t => { mode = t; draw(); }); draw();

$('#vGo').onclick = () => {
  const r = verifyBooking($('#vId').value, $('#vKode').value), o = $('#vOut');
  o.innerHTML = `<div class="alert ${r.ok ? 'ok' : 'bad'}"><b>${esc(r.msg)}</b></div>` + (r.b && (r.ok || r.b.status === 'dibatalkan') ? reqCard(r.b) : '');
};
