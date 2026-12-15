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
