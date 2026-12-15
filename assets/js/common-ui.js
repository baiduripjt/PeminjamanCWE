<<<<<<< HEAD
/* Komponen UI bersama (Pemohon, Atasan, GA, Security). Semua input pengguna di-escape (esc). */
const fmtWaktu=iso=>iso?new Date(iso).toLocaleString('id-ID',{timeZone:CONFIG.TZ,day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})+' WIB':'-';
const fasText=b=>(b.fasilitas||[]).map(f=>f.nama+' ×'+f.jumlah).join(', ')||'-';
function fasJadwalBeda(b){const w=fasWin(b),r=b.ruang;return w.tanggalAwal!==rStart(r)||w.tanggalAkhir!==rEnd(r)||w.mulai!==r.mulai||w.selesai!==r.selesai}
function fasJadwalText(b){const w=fasWin(b);return(w.tanggalAwal===w.tanggalAkhir?fmtShort(w.tanggalAwal):fmtShort(w.tanggalAwal)+' – '+fmtShort(w.tanggalAkhir))+', '+w.mulai+'–'+w.selesai}
function ageDays(b){const t=((b.log||[]).slice(-1)[0]||{}).t||b.dibuat;return t?Math.floor((Date.now()-new Date(t).getTime())/864e5):0}
function reqCard(b,extra=''){
 const[s,c]=STATUS[b.status]||[b.status,'wait'];const k=b.kegiatan||{},r=b.ruang||{},p=b.pemohon||{},del=b.delegasiAtasan||{};
 let atasan=esc(b.pj&&b.pj.nama||'-');
 if(del.namaAtasan)atasan=`<b>${esc(del.namaAtasan)}</b> <small>(${esc(del.jabatanAtasan||del.tag||'Atasan')})</small>`;
 const pending=['menunggu_pj','menunggu_ga'].includes(b.status),age=pending?ageDays(b):0;
 const log=(b.log||[]).length?`<details style="margin-top:10px"><summary style="cursor:pointer;color:var(--mute);font-size:13px">Riwayat status</summary><ul style="margin:6px 0 0 18px;font-size:13px">${b.log.map(l=>`<li>${esc(fmtWaktu(l.t))} — ${esc((STATUS[l.status]||[l.status])[0])}${l.oleh?' · '+esc(l.oleh):''}</li>`).join('')}</ul></details>`:'';
 const sec=b.security||{};
 return`<article class="req"><header><div><b>${esc(b.id)}</b> · ${esc(k.judul||'-')}</div><span class="badge b-${c}">${esc(s)}${b.status==='menunggu_pj'&&del.namaAtasan?' ('+esc(del.namaAtasan)+')':''}</span></header>${stepsHTML(b)}
 ${age>=1?`<p style="margin:4px 0 8px"><span class="badge b-wait">⏰ Menunggu ${age} hari</span></p>`:''}
 <div class="kv">
  <div><span>Pemohon</span>${esc(p.nama||'-')} (${esc(p.nid||'-')})</div>
  <div><span>Unit / identitas</span>${esc(p.unit||'-')} · ${esc(p.jab||'-')}</div>
  <div><span>HP / WA</span>${esc(p.hp||'-')}</div>
  <div><span>Atasan tujuan</span>${atasan}</div>
  <div><span>Ruang</span>${esc(lokasi(r))}</div>
  <div><span>Tanggal</span>${esc(fmtRange(r))}</div>
  <div><span>Waktu${rStart(r)!==rEnd(r)?' (setiap hari)':''}</span>${esc(r.mulai||'-')}–${esc(r.selesai||'-')} · ${esc(r.sifat||'Sekali pakai')}</div>
  <div><span>Jenis kegiatan</span>${esc((k.jenis||[]).join(', ')||'-')}</div>
  <div><span>Peserta</span>${esc(k.peserta||0)} orang</div>
  <div><span>Fasilitas</span>${esc(fasText(b))}${(b.fasilitas||[]).length&&fasJadwalBeda(b)?`<br><small>Jadwal fasilitas: ${esc(fasJadwalText(b))}</small>`:''}</div>
  ${sec.keluar?`<div><span>Kunci/barang diambil</span>${esc(fmtWaktu(sec.keluar.waktu))}</div>`:''}${sec.kembali?`<div><span>Dikembalikan</span>${esc(fmtWaktu(sec.kembali.waktu))}${sec.kembali.catatan?' · '+esc(sec.kembali.catatan):''}</div>`:''}
 </div>
 ${b.pj&&b.pj.catatan?`<p class="alert wait" style="margin-top:12px">Catatan Atasan (${esc(b.pj.nama||'')}): ${esc(b.pj.catatan)}</p>`:''}
 ${b.ga&&b.ga.catatan?`<p class="alert ${b.status==='disetujui'?'ok':'bad'}" style="margin-top:12px">Catatan GA (${esc(b.ga.nama||'')}): ${esc(b.ga.catatan)}</p>`:''}
 ${b.batal?`<p class="alert bad" style="margin-top:12px">Dibatalkan pemohon pada ${esc(fmtWaktu(b.batal.waktu))}. Alasan: ${esc(b.batal.alasan||'-')}</p>`:''}
 ${b.status==='disetujui'?`<div style="margin-top:14px"><button type="button" class="btn ghost" data-dl="${esc(b.id)}">⬇ Unduh bukti persetujuan (PDF)</button></div>`:''}
 ${extra}${log}</article>`}
function tabs(fn){$$('.tabs button').forEach(t=>t.onclick=()=>{$$('.tabs button').forEach(x=>x.classList.toggle('on',x===t));fn(t.dataset.t)})}
function statCards(a){return`<div class="stats2">`+a.map(x=>`<div class="stat ${x.c||''}"><b>${x.n}</b><span>${x.l}</span></div>`).join('')+`</div>`}
function barRows(a){const m=Math.max(1,...a.map(x=>x.n));return a.map(x=>`<div class="brow"><span>${x.l}</span><div class="meter"><i style="width:${x.n/m*100}%;background:${x.col||'var(--orange)'}"></i></div><b>${x.n}</b></div>`).join('')}
/* sel miniTable berisi HTML: pemanggil WAJIB memakai esc() untuk data pengguna */
function miniTable(rows,cols,empty){return rows.length?`<table class="mini"><thead><tr>${cols.map(c=>`<th>${c[0]}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${cols.map(c=>`<td>${c[1](r)}</td>`).join('')}</tr>`).join('')}</tbody></table>`:`<div class="empty">${empty}</div>`}
const stBadge=b=>{const[s,c]=STATUS[b.status]||[b.status,'wait'];return`<span class="badge b-${c}">${esc(s)}</span>`};
/* ---- Dialog isian teks (alasan pembatalan dsb.) ---- */
function askText(title,label,required=true){return new Promise(res=>{$('#askDlg')?.remove();const d=document.createElement('dialog');d.id='askDlg';d.style.cssText='border:0;border-radius:14px;max-width:440px;width:92%;padding:22px';
 d.innerHTML=`<h3>${esc(title)}</h3><label for="askIn">${esc(label)}</label><textarea id="askIn" rows="3"></textarea><div id="askErr" class="alert bad" hidden style="margin-top:10px"></div><div style="display:flex;gap:8px;margin-top:14px"><button type="button" class="btn or" id="askOk">Kirim</button><button type="button" class="btn ghost" id="askNo">Batal</button></div>`;
 document.body.append(d);d.showModal();let done=false;const fin=v=>{if(done)return;done=true;res(v);try{d.close()}catch{}d.remove()};
 $('#askOk',d).onclick=()=>{const v=$('#askIn',d).value.trim();if(required&&!v){const e=$('#askErr',d);e.hidden=false;e.textContent='Wajib diisi.';return}fin(v)};$('#askNo',d).onclick=()=>fin(null);d.addEventListener('cancel',()=>fin(null))})}
/* ---- Teks WhatsApp otomatis (template siap kirim) ---- */
function waPhone(n){let d=String(n||'').replace(/\D/g,'');if(d.startsWith('0'))d='62'+d.slice(1);else if(d.startsWith('8'))d='62'+d;return d}
const waUrl=(num,text)=>`https://wa.me/${num}?text=${encodeURIComponent(text)}`;
const waTextSecurity=b=>`*PEMBERITAHUAN PEMINJAMAN DISETUJUI*\nNo. Pengajuan: ${b.id}\nKode verifikasi: ${verifCode(b)}\n\nYth. Bapak/Ibu Security / OB,\nMohon dicatat di buku besar dan disiapkan hal berikut:\n\nKegiatan : ${b.kegiatan.judul}\nPemohon : ${b.pemohon.nama} (${b.pemohon.unit})\nNo. HP : ${b.pemohon.hp}\nRuang : ${lokasi(b.ruang)}\nTanggal : ${fmtRange(b.ruang)}\nJam : ${b.ruang.mulai}-${b.ruang.selesai} WIB\nFasilitas : ${fasText(b)}${(b.fasilitas||[]).length&&fasJadwalBeda(b)?'\nJadwal fasilitas : '+fasJadwalText(b):''}\n\nDisetujui oleh ${(b.ga||{}).nama||'GA'} (${(b.ga||{}).tanggal||''}).\nTerima kasih.`;
const waTextPemohon=b=>`Yth. ${b.pemohon.nama},\n\nPengajuan peminjaman *${b.id}* untuk kegiatan "${b.kegiatan.judul}" telah *DISETUJUI*.\n\nRuang : ${lokasi(b.ruang)}\nTanggal : ${fmtRange(b.ruang)}\nJam : ${b.ruang.mulai}-${b.ruang.selesai} WIB\nFasilitas : ${fasText(b)}\n${b.ga&&b.ga.catatan?'Catatan GA : '+b.ga.catatan+'\n':''}\nSilakan unduh bukti persetujuan di sistem dan tunjukkan kepada Security/OB saat mengambil kunci/barang.\n\nTerima kasih.\nGA Politeknik CWE`;
const waTextTolak=(b,oleh)=>`Yth. ${b.pemohon.nama},\n\nPengajuan peminjaman *${b.id}* untuk kegiatan "${b.kegiatan.judul}" *DITOLAK* oleh ${oleh}.\nAlasan: ${(oleh==='GA'?(b.ga||{}).catatan:(b.pj||{}).catatan)||'-'}\n\nAnda dapat mengajukan ulang dari menu Riwayat > Ajukan ulang.\nTerima kasih.`;
const waTextBatal=b=>`*PEMBATALAN PEMINJAMAN*\nNo. Pengajuan: ${b.id}\n\nYth. Bapak/Ibu Security / OB,\nPeminjaman berikut DIBATALKAN, mohon tidak disiapkan:\n\nKegiatan : ${b.kegiatan.judul}\nRuang : ${lokasi(b.ruang)}\nTanggal : ${fmtRange(b.ruang)}\nJam : ${b.ruang.mulai}-${b.ruang.selesai} WIB\nAlasan : ${(b.batal||{}).alasan||'-'}\n\nTerima kasih.`;
const waTextAtasanEmail=b=>`Yth. ${(b.delegasiAtasan||{}).namaAtasan||'Bapak/Ibu'},\n\nTerdapat pengajuan peminjaman ${b.id} dari ${b.pemohon.nama} (${b.pemohon.unit}) untuk kegiatan "${b.kegiatan.judul}", ${lokasi(b.ruang)}, ${fmtRange(b.ruang)}, ${b.ruang.mulai}-${b.ruang.selesai} WIB.\nMohon ditinjau di sistem Peminjaman Ruang & Barang.\n\nTerima kasih.`;
function copyText(t){return(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t):Promise.reject()).catch(()=>{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();try{document.execCommand('copy')}catch{}a.remove()})}
/* ---- Verifikasi bukti ---- */
function verifyBooking(id,kode){const b=Store.all().find(x=>x.id.toLowerCase()===String(id||'').trim().toLowerCase());
 if(!b)return{ok:false,msg:'Nomor pengajuan tidak ditemukan.'};
 if(String(kode||'').trim().toUpperCase()!==verifCode(b))return{ok:false,msg:'Kode verifikasi TIDAK cocok. Dokumen ini tidak valid.'};
 if(b.status==='dibatalkan')return{ok:false,b,msg:'Peminjaman ini sudah DIBATALKAN.'};
 if(b.status!=='disetujui')return{ok:false,b,msg:'Pengajuan belum/tidak disetujui GA.'};
 return{ok:true,b,msg:'Dokumen VALID: peminjaman disetujui.'}}
/* ---- Bukti persetujuan (halaman cetak → "Simpan sebagai PDF") ---- */
function buktiHTML(b){
 const r=b.ruang||{},k=b.kegiatan||{},p=b.pemohon||{},pj=b.pj||{},ga=b.ga||{},del=b.delegasiAtasan||{};
 const logo=new URL(ROOT+'assets/img/logo.png',location.href).href,vurl=new URL(ROOT+'verifikasi.html',location.href).href;
 const box=(l,v,c='')=>`<div class="box ${c}"><div class="lbl">${l}</div><div class="val">${esc(v)}</div></div>`;
 const jam=`${r.mulai||'-'} - ${r.selesai||'-'} WIB`+(rStart(r)!==rEnd(r)?' (setiap hari)':'');
 const sig=(role,nama,jab,tgl,img,note)=>`<td><div class="role">${role}</div><div class="sg">${img?`<img src="${esc(img)}" alt="">`:`<span class="el">${note||''}</span>`}</div><b>${esc(nama||'-')}</b><br><small>${esc(jab||'')}</small><br><small>${esc(tgl?fmtShort(tgl):'')}</small></td>`;
 return`<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Bukti-${esc(b.id)}</title><style>
@page{size:A4 portrait;margin:10mm}*{box-sizing:border-box;font-family:"Plus Jakarta Sans",Arial,sans-serif}body{margin:0;color:#0f172a}
.kop{display:grid;grid-template-columns:82px 1fr 190px;border:1px solid #334155}.kop-logo{display:flex;align-items:center;justify-content:center;padding:6px;border-right:1px solid #334155}.kop-logo img{max-width:68px;max-height:54px}
.kop-title{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:8px;border-right:1px solid #334155;text-align:center}.kop-title .judul{font-size:13px;font-weight:700}.kop-title .sub{font-size:10px;font-style:italic;color:#475569;margin-top:3px}
.kop-meta{width:100%;border-collapse:collapse;font-size:10px}.kop-meta td{border-bottom:1px solid #334155;padding:4px 7px}.kop-meta tr:last-child td{border-bottom:none}.kop-meta td:first-child{font-weight:700;background:#f8fafc;border-right:1px solid #334155;width:48%}
.ok{display:inline-block;margin:10px 0 0;border:2px solid #0a7a3d;color:#0a7a3d;font-weight:800;padding:3px 14px;border-radius:6px;letter-spacing:1px;font-size:12px}
.sec{font-size:12px;font-weight:700;color:#1d4ed8;border-bottom:1.5px solid #cbd5e1;padding-bottom:3px;margin:12px 0 8px}.grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px 12px}.grid3{display:grid;grid-template-columns:1fr 1fr 1.2fr;gap:8px 12px}.span2{grid-column:span 2}.span3{grid-column:span 3}
.box .lbl{font-size:10px;font-weight:700;color:#334155;margin-bottom:3px}.box .val{border:1px solid #cbd5e1;border-radius:6px;padding:6px 9px;font-size:11px;min-height:28px}
table.sigs{width:100%;border-collapse:collapse;margin-top:6px}.sigs td{width:33%;text-align:center;vertical-align:top;padding:6px;font-size:11px;border:1px solid #cbd5e1}.sigs .role{font-weight:700;margin-bottom:4px}.sg{height:64px;display:flex;align-items:center;justify-content:center}.sg img{max-height:60px;max-width:100%}.el{font-size:10px;color:#0a7a3d;border:1px dashed #0a7a3d;border-radius:4px;padding:3px 6px}
.ver{margin-top:12px;border:1px solid #334155;border-radius:6px;padding:8px 12px;font-size:11px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}.ver b{font-size:15px;letter-spacing:2px}.ft{margin-top:10px;font-size:10px;color:#64748b}</style></head><body>
<div class="kop"><div class="kop-logo"><img src="${esc(logo)}" alt=""></div><div class="kop-title"><div class="judul">BUKTI PERSETUJUAN PENGGUNAAN RUANG</div><div class="sub">Politeknik Kelapa Sawit Citra Widya Edukasi</div></div>
<table class="kop-meta"><tr><td>No. Pengajuan</td><td>${esc(b.id)}</td></tr><tr><td>Tgl. diajukan</td><td>${esc(fmtShort((p.tanggal)||(b.dibuat||'').slice(0,10)))}</td></tr><tr><td>Disetujui GA</td><td>${esc(fmtShort(ga.tanggal))}</td></tr></table></div>
<span class="ok">DISETUJUI</span>
<div class="sec">A. Data pemohon</div><div class="grid2">${box('Nama pemohon',p.nama)}${box('NIDN / NIP / NIM',p.nid)}${box('Unit / Prodi / Bagian',p.unit)}${box('Identitas',p.jab)}${box('No. HP / WA',p.hp)}${box('Email',p.email)}</div>
<div class="sec">B. Data kegiatan</div><div class="grid2">${box('Nama / judul kegiatan',k.judul,'span2')}${box('Jenis kegiatan',(k.jenis||[]).join(', ')||'-','span2')}${box('Jumlah peserta',k.peserta?k.peserta+' orang':'-')}${box('Penanggung jawab kegiatan',k.pjk)}</div>
<div class="sec">C. Detail peminjaman ruang &amp; barang</div><div class="grid3">${box('Ruang',lokasi(r))}${box('Tanggal',fmtRangeShort(r))}${box('Jam',jam)}${box('Fasilitas / barang',fasText(b),'span3')}${(b.fasilitas||[]).length&&fasJadwalBeda(b)?box('Jadwal fasilitas',fasJadwalText(b),'span3'):''}</div>
<div class="sec">D. Pengesahan</div><table class="sigs"><tr>${sig('Pemohon',p.nama,p.jab,p.tanggal||(b.dibuat||'').slice(0,10),p.ttd)}${sig('Mengetahui / ACC Atasan',pj.nama||del.namaAtasan,pj.jabatan||del.jabatanAtasan,pj.tanggal,null,'ACC elektronik')}${sig('Menyetujui / ACC GA',ga.nama,ga.jabatan,ga.tanggal,null,'ACC elektronik')}</tr></table>
<div class="ver"><div>Kode verifikasi<br><b>${esc(verifCode(b))}</b></div><div style="max-width:60%">Keaslian dokumen dapat dicek oleh Security/OB pada <b>${esc(vurl)}</b> dengan memasukkan No. Pengajuan dan kode verifikasi di samping.</div></div>
<p class="ft">Dokumen dibuat otomatis oleh sistem pada ${esc(fmtShort(nowWIB().date))} ${esc(nowWIB().time)} WIB. Tunjukkan dokumen ini kepada Security/OB saat penggunaan ruang.</p>
<script>window.onload=function(){setTimeout(function(){window.print()},300)}<\/script></body></html>`}
function downloadBukti(id){const b=Store.all().find(x=>x.id===id);if(!b||b.status!=='disetujui')return toast('Bukti hanya tersedia untuk pengajuan yang sudah disetujui GA.');
 const w=window.open('','_blank');if(!w)return toast('Pop-up diblokir browser. Izinkan pop-up lalu coba lagi.');
 w.document.open();w.document.write(buktiHTML(b));w.document.close();toast('Pada jendela cetak, pilih "Simpan sebagai PDF".')}
document.addEventListener('click',e=>{const d=e.target.closest('[data-dl]');if(d){downloadBukti(d.dataset.dl);return}
 const c=e.target.closest('[data-copy]');if(c){const b=Store.all().find(x=>x.id===c.dataset.copy);if(b){const k=c.dataset.k;copyText(k==='pemohon'?waTextPemohon(b):k==='batal'?waTextBatal(b):waTextSecurity(b)).then(()=>toast('Teks disalin. Tempel di WhatsApp.'))}}});
=======
/* Bagian kartu pengajuan yang dipakai bersama oleh Atasan dan GA */
function reqCard(b,extra=''){
 const[s,c]=STATUS[b.status]||[b.status,'wait'];
 const k=b.kegiatan||{},r=b.ruang||{},p=b.pemohon||{};
 const del=b.delegasiAtasan||{};
 let atasanLabel=b.pj?.nama||'-';
 if(del.namaAtasan){
   const tagText=del.jabatanAtasan||del.tag||'Atasan';
   const eskalasiInfo=del.eskalasiKe&&del.eskalasiKe.nama?` → Lanjut: <b>${del.eskalasiKe.nama}</b> (${del.eskalasiKe.jabatan})`:'';
   const prevInfo=del.disetujuiSebelumnya?` · <small>ACC awal: ${del.disetujuiSebelumnya}</small>`:'';
   atasanLabel=`<b>${del.namaAtasan}</b> <small>(${tagText})</small>${eskalasiInfo}${prevInfo}`;
 }
 const statusKet=b.status==='menunggu_pj'&&del.namaAtasan
   ? `${s} (${del.namaAtasan})`
   : s;
 return`<article class="req"><header><div><b>${b.id}</b> · ${k.judul||'-'}</div><span class="badge b-${c}">${statusKet}</span></header>${stepsHTML(b)}
 <div class="kv">
  <div><span>Pemohon</span>${p.nama||'-'} (${p.nid||'-'})</div>
  <div><span>Unit / jabatan</span>${p.unit||'-'} · ${p.jab||'-'}</div>
  <div><span>HP / WA</span>${p.hp||'-'}</div>
  <div><span>Atasan Tujuan</span>${atasanLabel}</div>
  <div><span>Ruang</span>${r.nama||'-'} (${r.gedung||'-'})</div>
  <div><span>Tanggal</span>${fmtDate(r.tanggal)}</div>
  <div><span>Waktu</span>${r.mulai||'-'}–${r.selesai||'-'} · ${r.sifat||'Sekali pakai'}</div>
  <div><span>Jenis kegiatan</span>${(k.jenis||[]).join(', ')||'-'}</div>
  <div><span>Peserta</span>${k.peserta||0} orang</div>
  <div><span>Fasilitas</span>${(b.fasilitas||[]).map(f=>f.nama+' ×'+f.jumlah).join(', ')||'-'}</div>
 </div>
 ${b.pj?.catatan?`<p class="alert wait" style="margin-top:12px">Catatan Atasan (${b.pj.nama||''}): ${b.pj.catatan}</p>`:''}
 ${b.ga?.catatan?`<p class="alert ${b.status==='disetujui'?'ok':'bad'}" style="margin-top:12px">Catatan GA (${b.ga.nama||''}): ${b.ga.catatan}</p>`:''}
 ${extra}</article>`;
}
function tabs(fn){$$('.tabs button').forEach(t=>t.onclick=()=>{$$('.tabs button').forEach(x=>x.classList.toggle('on',x===t));fn(t.dataset.t)})}

function statCards(a){return`<div class="stats2">`+a.map(x=>`<div class="stat ${x.c||''}"><b>${x.n}</b><span>${x.l}</span></div>`).join('')+`</div>`}
function barRows(a){const m=Math.max(1,...a.map(x=>x.n));return a.map(x=>`<div class="brow"><span>${x.l}</span><div class="meter"><i style="width:${x.n/m*100}%;background:${x.col||'var(--orange)'}"></i></div><b>${x.n}</b></div>`).join('')}
function miniTable(rows,cols,empty){return rows.length?`<table class="mini"><thead><tr>${cols.map(c=>`<th>${c[0]}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${cols.map(c=>`<td>${c[1](r)}</td>`).join('')}</tr>`).join('')}</tbody></table>`:`<div class="empty">${empty}</div>`}
const stBadge=b=>{const[s,c]=STATUS[b.status]||[b.status,'wait'];return`<span class="badge b-${c}">${s}</span>`};
>>>>>>> 0b8c15b75263d3bf8ceb4064e1d313358c8fcab5
