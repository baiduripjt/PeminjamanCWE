/* Inti aplikasi: penyimpanan, jam operasional, sesi, header, tanggal, ketersediaan.
   Catatan: data masih localStorage (per-browser). Ganti objek Store & Auth dengan API backend saat siap. */
const CONFIG={OPEN:8,CLOSE:17,TZ:'Asia/Jakarta',SECURITY_WA:'6283160386792',DEFAULT_PW:'Cwe@2026'};
const ROLE_PAGE={pemohon:'pages/pemohon.html',pj:'pages/Atasan.html',ga:'pages/ga.html',security:'pages/Security.html'};
const ROLE_LABEL={pemohon:'Pemohon',pj:'Atasan',ga:'GA / Sarpras',security:'Security / OB'};
const ROOT=document.body.dataset.root||'';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const STATUS={
  menunggu_pj:['Menunggu Atasan','wait'],ditolak_pj:['Ditolak Atasan','bad'],
  menunggu_ga:['Menunggu persetujuan GA','wait'],disetujui:['Disetujui GA','ok'],
  ditolak_ga:['Ditolak GA','bad'],dibatalkan:['Dibatalkan','bad']
};
/* ---- SHA-256 (sinkron, tanpa dependensi; crypto.subtle tidak tersedia di http non-localhost) ---- */
const sha256=(()=>{const K=[],H0=[];let n=2,c=0;const fr=x=>Math.floor((x-Math.floor(x))*4294967296);
 while(c<64){let p=true;for(let i=2;i*i<=n;i++)if(n%i===0){p=false;break}if(p){if(c<8)H0.push(fr(Math.sqrt(n)));K.push(fr(Math.cbrt(n)));c++}n++}
 const rr=(x,k)=>(x>>>k)|(x<<(32-k));
 return s=>{const b=[...new TextEncoder().encode(String(s))],l=b.length*8;b.push(0x80);while(b.length%64!==56)b.push(0);
  b.push(0,0,0,0,(l>>>24)&255,(l>>>16)&255,(l>>>8)&255,l&255);const H=H0.slice();
  for(let o=0;o<b.length;o+=64){const w=new Array(64);for(let i=0;i<16;i++)w[i]=(b[o+4*i]<<24)|(b[o+4*i+1]<<16)|(b[o+4*i+2]<<8)|b[o+4*i+3];
   for(let i=16;i<64;i++){const s0=rr(w[i-15],7)^rr(w[i-15],18)^(w[i-15]>>>3),s1=rr(w[i-2],17)^rr(w[i-2],19)^(w[i-2]>>>10);w[i]=(w[i-16]+s0+w[i-7]+s1)|0}
   let[a,bb,cc,d,e,f,g,h]=H;
   for(let i=0;i<64;i++){const S1=rr(e,6)^rr(e,11)^rr(e,25),ch=(e&f)^(~e&g),t1=(h+S1+ch+K[i]+w[i])|0,S0=rr(a,2)^rr(a,13)^rr(a,22),mj=(a&bb)^(a&cc)^(bb&cc),t2=(S0+mj)|0;
    h=g;g=f;f=e;e=(d+t1)|0;d=cc;cc=bb;bb=a;a=(t1+t2)|0}
   H[0]=(H[0]+a)|0;H[1]=(H[1]+bb)|0;H[2]=(H[2]+cc)|0;H[3]=(H[3]+d)|0;H[4]=(H[4]+e)|0;H[5]=(H[5]+f)|0;H[6]=(H[6]+g)|0;H[7]=(H[7]+h)|0}
  return H.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('')}})();
const hashPw=(u,p)=>sha256('cwe|'+String(u).toLowerCase()+'|'+p);
/* ---- Tanggal (semua dihitung di zona WIB / UTC, tidak bergantung zona waktu perangkat) ---- */
function nowWIB(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:CONFIG.TZ,hour:'2-digit',minute:'2-digit',second:'2-digit',year:'numeric',month:'2-digit',day:'2-digit',hour12:false}).formatToParts(new Date()).map(x=>[x.type,x.value]));
 return{h:+p.hour%24,m:+p.minute,s:+p.second,date:`${p.year}-${p.month}-${p.day}`,time:`${p.hour}:${p.minute}:${p.second}`}}
const isOnline=()=>{const n=nowWIB();return n.h>=CONFIG.OPEN&&n.h<CONFIG.CLOSE};
const rStart=r=>(r&&(r.tanggalAwal||r.tanggal))||'';
const rEnd=r=>(r&&r.tanggalAkhir)||rStart(r);
function addDaysISO(iso,n){const d=new Date(iso+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)}
function eachDate(s,e){const o=[];let d=s;while(d&&d<=e&&o.length<366){o.push(d);d=addDaysISO(d,1)}return o}
function workdaysFromToday(n){let d=nowWIB().date,c=0;while(c<n){d=addDaysISO(d,1);if(new Date(d+'T00:00:00Z').getUTCDay()%6)c++}return d}
const fmtDate=d=>d?new Date(d+'T00:00:00Z').toLocaleDateString('id-ID',{timeZone:'UTC',weekday:'long',day:'numeric',month:'long',year:'numeric'}):'-';
const fmtShort=d=>d?new Date(d+'T00:00:00Z').toLocaleDateString('id-ID',{timeZone:'UTC',day:'numeric',month:'long',year:'numeric'}):'-';
const fmtRange=r=>rStart(r)===rEnd(r)?fmtDate(rStart(r)):fmtDate(rStart(r))+' s/d '+fmtDate(rEnd(r));
const fmtRangeShort=r=>rStart(r)===rEnd(r)?fmtShort(rStart(r)):fmtShort(rStart(r))+' – '+fmtShort(rEnd(r));
const lokasi=r=>!r?'-':(r.nama===r.gedung||!r.gedung)?(r.nama||'-'):r.nama+' ('+r.gedung+')';
function pillHTML(){return isOnline()?'<span class="pill on"><i></i>Online · pengajuan dibuka</span>':'<span class="pill off"><i></i>Offline · pengajuan ditutup</span>'}
function tickClock(){const n=nowWIB();$$('[data-clock]').forEach(e=>e.textContent=n.time+' WIB');$$('[data-date]').forEach(e=>e.textContent=fmtDate(n.date));$$('[data-pill]').forEach(e=>e.innerHTML=pillHTML());document.dispatchEvent(new CustomEvent('tick',{detail:isOnline()}))}
/* ---- STORE (localStorage; ganti dengan fetch ke API nanti) ---- */
const Store={
 all(){try{const a=JSON.parse(localStorage.getItem('cwe_bookings')||'[]');return Array.isArray(a)?a.filter(x=>x&&x.ruang):[]}catch{return[]}},
 save(a){localStorage.setItem('cwe_bookings',JSON.stringify(a))},
 add(b){const a=this.all();const n=a.reduce((m,x)=>Math.max(m,parseInt(String(x.id||'').replace(/\D/g,''),10)||0),0)+1;
  b.id='PJM-'+String(n).padStart(4,'0');b.dibuat=new Date().toISOString();b.log=[{t:b.dibuat,status:b.status,oleh:(b.pemohon&&b.pemohon.nama)||''}];a.unshift(b);this.save(a);return b},
 update(id,fn,by){const a=this.all();const b=a.find(x=>x.id===id);if(!b)return null;const old=b.status;fn(b);
  if(b.status!==old)(b.log=b.log||[]).push({t:new Date().toISOString(),status:b.status,oleh:by||(Auth.get()||{}).nama||''});this.save(a);return b},
 approvedOn(date){return this.all().filter(b=>b.status==='disetujui'&&rStart(b.ruang)<=date&&date<=rEnd(b.ruang))}
};
/* ---- Ketersediaan ---- */
function overlap(a1,a2,b1,b2){return a1<b2&&b1<a2}
/* roomConflicts(roomId, tglAwal, tglAkhir, jamMulai, jamSelesai, exceptId) */
function roomConflicts(roomId,t1,t2,m,s,exceptId){const e=t2||t1;
 return Store.all().filter(b=>b.status==='disetujui'&&b.id!==exceptId&&Number(b.ruang.roomId)===Number(roomId)&&rStart(b.ruang)<=e&&rEnd(b.ruang)>=t1&&overlap(m,s,b.ruang.mulai,b.ruang.selesai))}
const bookingConflicts=b=>roomConflicts(b.ruang.roomId,rStart(b.ruang),rEnd(b.ruang),b.ruang.mulai,b.ruang.selesai,b.id);
function fasWin(b){const j=b.fasilitasJadwal||{},r=b.ruang||{};return{tanggalAwal:j.tanggalAwal||rStart(r),tanggalAkhir:j.tanggalAkhir||j.tanggalAwal||rEnd(r),mulai:j.mulai||r.mulai,selesai:j.selesai||r.selesai}}
function equipUsed(id,date,exceptId){return Store.all().filter(b=>b.status==='disetujui'&&b.id!==exceptId&&!isReturnedAccepted(b)).filter(b=>{const w=fasWin(b);return w.tanggalAwal<=date&&date<=w.tanggalAkhir})
 .reduce((s,b)=>s+((b.fasilitas||[]).find(f=>f.id===id)?.jumlah||0),0)}
function equipUsedMax(id,win,exceptId){return Math.max(0,...eachDate(win.tanggalAwal,win.tanggalAkhir).map(d=>equipUsed(id,d,exceptId)))}
/* ---- Kode verifikasi bukti persetujuan ---- */
const verifCode=b=>sha256([b.id,b.ruang.roomId,rStart(b.ruang),rEnd(b.ruang),b.ruang.mulai,b.ruang.selesai,(b.ga||{}).tanggal,(b.ga||{}).nama].join('|')).slice(0,8).toUpperCase();
/* ---- Sesi & akun ---- */
const AKUN=()=>Array.isArray(window.AKUN_LOKAL_CWE)?window.AKUN_LOKAL_CWE:[];
const pwOverride=()=>{try{return JSON.parse(localStorage.getItem('cwe_pwd_override')||'{}')}catch{return{}}};
const ROLE_MAP={atasan:'pj',ga:'ga',security:'security'};
const Auth={
 get(){try{return JSON.parse(sessionStorage.getItem('cwe_user'))}catch{return null}},
 users(){try{return JSON.parse(localStorage.getItem('cwe_pemohon')||'[]')}catch{return[]}},
 register(d){const u=String(d.u||'').trim(),uLow=u.toLowerCase(),l=this.users();
  if(l.some(x=>x.u.toLowerCase()===uLow)||AKUN().some(x=>x.username.toLowerCase()===uLow))return'Username sudah dipakai.';
  if(l.some(x=>x.nid===d.nid))return'NIDN/NIP/NIM sudah terdaftar.';
  l.push({u,ph:hashPw(uLow,d.p),nama:d.nama,nid:d.nid,hp:d.hp,unit:d.unit,jab:d.jab,email:d.email});localStorage.setItem('cwe_pemohon',JSON.stringify(l));return''},
 auto(u,p){const uLow=String(u||'').trim().toLowerCase();if(!uLow)return null;
  const a=AKUN().find(x=>x.username.toLowerCase()===uLow);
  if(a){const h=pwOverride()[uLow]||a.ph;if(h!==hashPw(uLow,p))return null;const role=ROLE_MAP[a.role]||'pj';
   sessionStorage.setItem('cwe_user',JSON.stringify({role,u:a.username,username:a.username,nama:a.nama,jabatan:a.jabatan,unit:a.unit,email:a.email,defaultPw:p===CONFIG.DEFAULT_PW&&!pwOverride()[uLow]}));return role}
  const m=this.users().find(x=>x.u.toLowerCase()===uLow&&(x.ph?x.ph===hashPw(uLow,p):x.p===p));
  if(m){sessionStorage.setItem('cwe_user',JSON.stringify({role:'pemohon',u:m.u,nama:m.nama,nid:m.nid,unit:m.unit,jab:m.jab,hp:m.hp,email:m.email}));return'pemohon'}
  return null},
 changePassword(oldP,newP){const s=this.get();if(!s)return'Sesi berakhir. Masuk lagi.';const uLow=String(s.u).toLowerCase();
  if(String(newP).length<6)return'Sandi baru minimal 6 karakter.';if(newP===CONFIG.DEFAULT_PW)return'Sandi baru tidak boleh sama dengan sandi default.';
  const a=AKUN().find(x=>x.username.toLowerCase()===uLow);
  if(a){if((pwOverride()[uLow]||a.ph)!==hashPw(uLow,oldP))return'Sandi lama salah.';const o=pwOverride();o[uLow]=hashPw(uLow,newP);localStorage.setItem('cwe_pwd_override',JSON.stringify(o))}
  else{const l=this.users(),m=l.find(x=>x.u.toLowerCase()===uLow);if(!m)return'Akun tidak ditemukan.';if(!(m.ph?m.ph===hashPw(uLow,oldP):m.p===oldP))return'Sandi lama salah.';m.ph=hashPw(uLow,newP);delete m.p;localStorage.setItem('cwe_pemohon',JSON.stringify(l))}
  s.defaultPw=false;sessionStorage.setItem('cwe_user',JSON.stringify(s));return''},
 logout(){sessionStorage.removeItem('cwe_user');location.href=ROOT+'index.html'},
 guard(role){const s=this.get();const ok=s&&(Array.isArray(role)?role.includes(s.role):s.role===role);if(!ok){location.href=ROOT+'login.html?role='+(Array.isArray(role)?role[0]:role);return null}return s}
};
/* Antrean atasan: dicocokkan KETAT lewat username (tanpa akun generik yang bisa melihat semua) */
function assignedTo(b,s){if(!b||!s)return false;const me=String(s.u||'').toLowerCase();
 const t=String((b.delegasiAtasan&&b.delegasiAtasan.usernameAtasan)||(b.pj&&b.pj.username)||'').toLowerCase();
 return(!!t&&t===me)||(Array.isArray(b.riwayatAtasan)&&b.riwayatAtasan.some(x=>String(x.username||'').toLowerCase()===me))}
const seenKey=s=>'cwe_seen_'+String(s.u).toLowerCase();
const unreadLogs=s=>{const seen=localStorage.getItem(seenKey(s))||'';const out=[];Store.all().filter(b=>b.pemohon&&b.pemohon.username===s.u).forEach(b=>(b.log||[]).slice(1).forEach(l=>{if(l.t>seen)out.push({b,l})}));return out};
function pendingCountFor(s){if(!s)return 0;const a=Store.all(),t=nowWIB().date;
 if(s.role==='pj')return a.filter(b=>b.status==='menunggu_pj'&&assignedTo(b,s)).length;
 if(s.role==='ga')return a.filter(b=>b.status==='menunggu_ga').length;
 if(s.role==='security')return a.filter(b=>b.status==='disetujui'&&rStart(b.ruang)<=t&&t<=rEnd(b.ruang)&&!(b.security&&b.security.kembali)).length;
 if(s.role==='pemohon')return unreadLogs(s).length;return 0}
function openPwDialog(){$('#pwDlg')?.remove();const d=document.createElement('dialog');d.id='pwDlg';d.style.cssText='border:0;border-radius:14px;max-width:400px;width:92%;padding:22px';
 d.innerHTML=`<h3>Ganti sandi</h3><label for="pwOld">Sandi lama</label><input type="password" id="pwOld" autocomplete="current-password"><label for="pwNew" style="margin-top:10px">Sandi baru (min. 6 karakter)</label><input type="password" id="pwNew" autocomplete="new-password"><label for="pwNew2" style="margin-top:10px">Ulangi sandi baru</label><input type="password" id="pwNew2" autocomplete="new-password"><div id="pwErr" class="alert bad" hidden style="margin-top:12px"></div><div style="display:flex;gap:8px;margin-top:14px"><button type="button" class="btn or" id="pwOk">Simpan</button><button type="button" class="btn ghost" id="pwCancel">Batal</button></div>`;
 document.body.append(d);d.showModal();$('#pwCancel',d).onclick=()=>d.close();
 $('#pwOk',d).onclick=()=>{const e=$('#pwErr',d);if($('#pwNew',d).value!==$('#pwNew2',d).value){e.hidden=false;e.textContent='Sandi baru tidak sama.';return}
  const m=Auth.changePassword($('#pwOld',d).value,$('#pwNew',d).value);if(m){e.hidden=false;e.textContent=m;return}d.close();toast('Sandi berhasil diganti.');$('#pwBanner')?.closest('.alert')?.remove()}}
function header(active){
 const s=Auth.get();const n=pendingCountFor(s);
 const roleNav=s?`<a href="${ROOT}${ROLE_PAGE[s.role]}" class="${active!=='home'?'on':''}">${ROLE_LABEL[s.role]}${n?` <span class="nbadge" title="${s.role==='pemohon'?'Pembaruan baru':'Perlu perhatian'}">${n}</span>`:''}</a><span class="who">${esc(s.nama)}</span><a href="#" id="pwLink">Ganti sandi</a><a href="#" id="out">Keluar</a>`
  :`<a href="${ROOT}register.html">Daftar</a><a href="${ROOT}login.html" class="btn or" style="color:#fff">Masuk</a>`;
 $('#top').innerHTML=`<div class="wrap"><a class="brand" href="${ROOT}index.html"><img src="${ROOT}assets/img/logo.png" alt="Logo Politeknik CWE"><span><b>Peminjaman Ruang &amp; Barang</b><small>Politeknik Kelapa Sawit Citra Widya Edukasi</small></span></a>
 <nav><span data-pill></span><a href="${ROOT}index.html" class="${active==='home'?'on':''}">Beranda</a>${roleNav}</nav></div>${s&&s.defaultPw?'<div class="alert bad" style="margin:0;border-radius:0;text-align:center">Anda masih memakai sandi default. <a href="#" id="pwBanner"><b>Ganti sandi sekarang</b></a></div>':''}`;
 $('#out')?.addEventListener('click',e=>{e.preventDefault();Auth.logout()});
 $('#pwLink')?.addEventListener('click',e=>{e.preventDefault();openPwDialog()});$('#pwBanner')?.addEventListener('click',e=>{e.preventDefault();openPwDialog()})}
function toast(t){const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.append(e);setTimeout(()=>e.remove(),3500)}
function stepsHTML(b){const st=b.status;
 const a=st==='ditolak_pj'?'no':st==='menunggu_pj'?'now':(st==='dibatalkan'&&!(b.log||[]).some(l=>l.status==='menunggu_ga'))?'':'done';
 const g=st==='ditolak_ga'?'no':st==='menunggu_ga'?'now':st==='disetujui'?'done':(st==='dibatalkan'&&(b.log||[]).some(l=>l.status==='disetujui'))?'done':'';
 return`<div class="steps"><span class="done">Diajukan</span><span class="${a}">Atasan</span><span class="${g}">GA</span>${st==='dibatalkan'?'<span class="no">Dibatalkan</span>':''}</div>`}
/* ---- Tanda tangan (canvas) ---- */
function sigPad(c){const x=c.getContext('2d');let d=false,empty=true;const r=()=>c.getBoundingClientRect();
 c.width=Math.max(300,r().width*2);c.height=300;x.scale(2,2);x.lineWidth=2;x.lineCap='round';x.strokeStyle='#12285a';
 const pt=e=>({x:e.clientX-r().left,y:e.clientY-r().top});
 c.onpointerdown=e=>{d=true;empty=false;const p=pt(e);x.beginPath();x.moveTo(p.x,p.y);c.setPointerCapture&&c.setPointerCapture(e.pointerId)};
 c.onpointermove=e=>{if(!d)return;const p=pt(e);x.lineTo(p.x,p.y);x.stroke()};c.onpointerup=()=>d=false;
 return{clear(){x.clearRect(0,0,c.width,c.height);empty=true},isEmpty:()=>empty,data:()=>c.toDataURL('image/png')}}

function borrowedItemEntries(date, statuses=['menunggu_pj','menunggu_ga','disetujui']){
  const out=[];
  Store.all().forEach(b=>{
    if(!statuses.includes(b.status)||isReturnedAccepted(b))return;
    const fl=Array.isArray(b.fasilitas)?b.fasilitas:[];
    fl.forEach(f=>{
      const fw=f.window||{tanggalAwal:b.ruang?.tanggal,tanggalAkhir:b.ruang?.tanggalAkhir||b.ruang?.tanggal,mulai:b.ruang?.mulai||'',selesai:b.ruang?.selesai||''};
      const onDate=!date||(date>=fw.tanggalAwal&&date<=fw.tanggalAkhir);
      if(!onDate)return;
      const meta=typeof ALL_ITEMS!=='undefined'?ALL_ITEMS.find(x=>x.id===f.id||x.name===f.nama):null;
      const kode=f.kode_barang||f.kode||(meta&&meta.kode)||(typeof getItemCode==='function'?getItemCode(f.id):'-');
      out.push({
        bookingId:b.id,
        id:f.id,
        nama:f.nama||(meta&&meta.name)||f.id,
        kode_barang:kode,
        jumlah:Number(f.jumlah||1),
        status:b.status,
        peminjam:b.pemohon?.nama||'-',
        unit:b.pemohon?.unit||'-',
        tanggalAwal:fw.tanggalAwal,
        tanggalAkhir:fw.tanggalAkhir,
        mulai:fw.mulai,
        selesai:fw.selesai
      });
    });
  });
  return out;
}


/* ---- Pengembalian Barang & Denda Otomatis ---- */
const DENDA_PER_HARI = 25000;
function getReturnInfo(b){
  if(!b)return null;
  if(b.pengembalian && typeof b.pengembalian==='object')return b.pengembalian;
  try{const map=JSON.parse(localStorage.getItem('cwe_returns')||'{}');return map[b.id]||null}catch{return null}
}
function setReturnInfo(id,data){
  const a=Store.all();
  const b=a.find(x=>x.id===id);
  if(b){b.pengembalian=data;Store.save(a)}
  try{const map=JSON.parse(localStorage.getItem('cwe_returns')||'{}');map[id]=data;localStorage.setItem('cwe_returns',JSON.stringify(map))}catch{}
}
function calcLateDays(dueISO, returnISO){
  if(!dueISO)return 0;
  const endD=returnISO||nowWIB().date;
  const t1=Date.parse(dueISO+'T00:00:00Z'),t2=Date.parse(endD+'T00:00:00Z');
  if(isNaN(t1)||isNaN(t2)||t2<=t1)return 0;
  return Math.round((t2-t1)/864e5);
}
function calcFine(b, kondisi='Baik'){
  const ret=getReturnInfo(b)||{};
  const due=rEnd(b.ruang);
  const hariTelat=calcLateDays(due, ret.tanggalKembali||nowWIB().date);
  let denda=hariTelat*DENDA_PER_HARI;
  if(kondisi==='Rusak')denda+=50000;
  if(kondisi==='Hilang')denda+=250000;
  return{hariTelat,denda};
}
function isReturnedAccepted(b){
  const r=getReturnInfo(b);
  return !!(r && r.status==='selesai');
}
function invCodeForBooking(b, idx=0){
  const f=(b.fasilitas&&b.fasilitas[idx])||{};
  if(f.kode_inventaris)return f.kode_inventaris;
  const yr=(rStart(b.ruang)||nowWIB().date).slice(0,4)||'2026';
  const seq=String((parseInt(String(b.id||'1').replace(/\D/g,''),10)||1)+idx).padStart(4,'0');
  const k=String(f.kode_barang||f.id||'BRG').replace(/[^A-Za-z0-9]/g,'').toUpperCase().slice(0,4)||'BRG';
  return `INV-BKL-${yr}-${seq}`;
}

setInterval(tickClock,1000);
