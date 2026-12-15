/* Inti aplikasi: penyimpanan, jam operasional, sesi, header, dan autentikasi 29 akun CWE. */
const CONFIG={OPEN:8,CLOSE:17,TZ:'Asia/Jakarta',SECURITY_WA:'6283160386792',
 USERS:{
  pj:{u:'atasan',p:'atasan123',nama:'Azhar Basyir Rantawi, S.T.P., M.Eng.',jabatan:'Kepala Program Studi D4 - Teknologi Rekayasa Perangkat Lunak'},
  ga:{u:'ga',p:'ga123',nama:'Dedi Suryanto, A.Md.',jabatan:'General Affair / Kepala Bagian Umum'}}};
const ROLE_PAGE={pemohon:'pages/pemohon.html',pj:'pages/Atasan.html',ga:'pages/ga.html'};
const ROLE_LABEL={pemohon:'Pemohon',pj:'Atasan',ga:'GA / Sarpras'};
const ROOT=document.body.dataset.root||'';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const STATUS={
  menunggu_pj:['Menunggu Atasan','wait'],
  ditolak_pj:['Ditolak Atasan','bad'],
  menunggu_ga:['Menunggu persetujuan GA','wait'],
  disetujui:['Disetujui GA','ok'],
  ditolak_ga:['Ditolak GA','bad']
};
/* ---- STORE (localStorage) ---- */
const Store={
 all(){try{return JSON.parse(localStorage.getItem('cwe_bookings')||'[]')}catch{return[]}},
 save(a){localStorage.setItem('cwe_bookings',JSON.stringify(a))},
 add(b){const a=this.all();b.id='PJM-'+String(a.length+1).padStart(4,'0');b.dibuat=new Date().toISOString();a.unshift(b);this.save(a);return b},
 update(id,fn){const a=this.all();const b=a.find(x=>x.id===id);if(b){fn(b);this.save(a)}},
 approvedOn(date){return this.all().filter(b=>b&&b.status==='disetujui'&&b.ruang&&b.ruang.tanggal===date)}
};
/* ---- Jam operasional ---- */
function nowWIB(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:CONFIG.TZ,hour:'2-digit',minute:'2-digit',second:'2-digit',year:'numeric',month:'2-digit',day:'2-digit',hour12:false}).formatToParts(new Date()).map(x=>[x.type,x.value]));
 return{h:+p.hour%24,m:+p.minute,s:+p.second,date:`${p.year}-${p.month}-${p.day}`,time:`${p.hour}:${p.minute}:${p.second}`}}
const isOnline=()=>{const n=nowWIB();return n.h>=CONFIG.OPEN&&n.h<CONFIG.CLOSE};
function fmtDate(d){return d?new Date(d+'T00:00:00').toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'}):'-'}
function pillHTML(){return isOnline()?'<span class="pill on"><i></i>Online · pengajuan dibuka</span>':'<span class="pill off"><i></i>Offline · pengajuan ditutup</span>'}
function tickClock(){const n=nowWIB();$$('[data-clock]').forEach(e=>e.textContent=n.time+' WIB');$$('[data-date]').forEach(e=>e.textContent=fmtDate(n.date));$$('[data-pill]').forEach(e=>e.innerHTML=pillHTML());document.dispatchEvent(new CustomEvent('tick',{detail:isOnline()}))}
/* ---- Sesi ---- */
function getAkunLokalList(){
  if(Array.isArray(window.AKUN_LOKAL_CWE)&&window.AKUN_LOKAL_CWE.length) return window.AKUN_LOKAL_CWE;
  try{
    const raw=JSON.parse(localStorage.getItem('cwe_akun_lokal_users')||'[]');
    return Array.isArray(raw)?raw:[];
  }catch{return[]}
}
const Auth={
 get(){try{return JSON.parse(sessionStorage.getItem('cwe_user'))}catch{return null}},
 users(){try{return JSON.parse(localStorage.getItem('cwe_pemohon')||'[]')}catch{return[]}},
 register(d){
  const l=this.users();
  if(l.some(x=>x.u.toLowerCase()===d.u.toLowerCase()))return'Username sudah dipakai.';
  if(getAkunLokalList().some(x=>String(x.username||'').toLowerCase()===d.u.toLowerCase()))return'Username sudah dipakai oleh akun pimpinan/unit.';
  if(l.some(x=>x.nid===d.nid))return'NIDN/NIP/NIM sudah terdaftar.';
  l.push(d);localStorage.setItem('cwe_pemohon',JSON.stringify(l));return'';
 },
 auto(u,p){
  const uLow=String(u||'').trim().toLowerCase();
  const akunLokal=getAkunLokalList().find(x=>String(x.username||'').toLowerCase()===uLow&&x.password===p);
  if(akunLokal){
    const mappedRole=akunLokal.role==='ga'?'ga':'pj';
    sessionStorage.setItem('cwe_user',JSON.stringify({
      role:mappedRole,
      u:akunLokal.username,
      username:akunLokal.username,
      nama:akunLokal.nama,
      jabatan:akunLokal.jabatan,
      unit:akunLokal.unit,
      email:akunLokal.email,
      eskalasiKe:akunLokal.eskalasiKe||null
    }));
    return mappedRole;
  }
  for(const r of['pj','ga']){
    const c=CONFIG.USERS[r];
    if(c.u.toLowerCase()===uLow&&c.p===p){this.login(r,u,p);return r;}
  }
  const m=this.users().find(x=>x.u.toLowerCase()===uLow&&x.p===p);
  if(m){this.login('pemohon',u,p);return'pemohon';}
  return null;
 },
 login(role,u,p){
  let c=null;
  const uLow=String(u||'').trim().toLowerCase();
  if(role==='pemohon')c=this.users().find(x=>x.u.toLowerCase()===uLow&&x.p===p);
  else{
    const akunLokal=getAkunLokalList().find(x=>String(x.username||'').toLowerCase()===uLow&&x.password===p&&(role==='ga'?x.role==='ga':x.role==='atasan'));
    if(akunLokal){
      c={u:akunLokal.username,username:akunLokal.username,nama:akunLokal.nama,jabatan:akunLokal.jabatan,unit:akunLokal.unit,email:akunLokal.email,eskalasiKe:akunLokal.eskalasiKe||null};
    }else{
      c=CONFIG.USERS[role];
      if(!(c&&c.u.toLowerCase()===uLow&&c.p===p))c=null;
    }
  }
  if(!c)return false;
  sessionStorage.setItem('cwe_user',JSON.stringify({role,...c,p:undefined}));
  return true;
 },
 logout(){sessionStorage.removeItem('cwe_user');location.href=ROOT+'index.html'},
 guard(role){const s=this.get();if(!s||s.role!==role){location.href=ROOT+'login.html?role='+role;return null}return s}
};
function header(active){
 const s=Auth.get();
 document.body.classList.remove('has-sidebar');
 document.getElementById('sidebar')?.remove();
 document.getElementById('sbBackdrop')?.remove();
 const pageTabs=document.querySelector('main .tabs');
 if(pageTabs) pageTabs.classList.remove('tabs-hidden-desktop');

 const roleNavHTML=s?`
   <a href="${ROOT}${ROLE_PAGE[s.role]}" class="${active!=='home'?'on':''}">${ROLE_LABEL[s.role]}</a>
   <span class="who">${s.nama}</span>
   <a href="#" id="out">Keluar</a>
 `:`
   <a href="${ROOT}register.html">Daftar</a>
   <a href="${ROOT}login.html" class="btn or" style="color:#fff">Masuk</a>
 `;

 $('#top').innerHTML=`<div class="wrap">
   <a class="brand" href="${ROOT}index.html">
     <img src="${ROOT}assets/img/logo.png" alt="Logo Politeknik CWE">
     <span><b>Peminjaman Ruang &amp; Barang</b><small>Politeknik Kelapa Sawit Citra Widya Edukasi</small></span>
   </a>
   <nav>
     <span data-pill></span>
     <a href="${ROOT}index.html" class="${active==='home'?'on':''}">Beranda</a>
     ${roleNavHTML}
   </nav>
 </div>`;
 $('#out')?.addEventListener('click',e=>{e.preventDefault();Auth.logout()});
}
function toast(t){const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.append(e);setTimeout(()=>e.remove(),3000)}
function stepsHTML(b){
 const st=b.status;
 const a=st==='ditolak_pj'?'no':st==='menunggu_pj'?'now':'done';
 const g=st==='ditolak_ga'?'no':st==='menunggu_ga'?'now':st==='disetujui'?'done':'';
 return`<div class="steps"><span class="done">Diajukan</span><span class="${a}">Atasan</span><span class="${g}">GA</span></div>`;
}
/* ---- Tanda tangan (canvas) ---- */
function sigPad(c){const x=c.getContext('2d');let d=false,empty=true;const r=()=>c.getBoundingClientRect();
 c.width=r().width*2;c.height=300;x.scale(2,2);x.lineWidth=2;x.lineCap='round';x.strokeStyle='#12285a';
 const pt=e=>({x:e.clientX-r().left,y:e.clientY-r().top});
 c.onpointerdown=e=>{d=true;empty=false;const p=pt(e);x.beginPath();x.moveTo(p.x,p.y);c.setPointerCapture(e.pointerId)};
 c.onpointermove=e=>{if(!d)return;const p=pt(e);x.lineTo(p.x,p.y);x.stroke()};c.onpointerup=()=>d=false;
 return{clear(){x.clearRect(0,0,c.width,c.height);empty=true},isEmpty:()=>empty,data:()=>c.toDataURL('image/png')}}
/* ---- Ketersediaan ---- */
function overlap(a1,a2,b1,b2){return a1<b2&&b1<a2}
function roomConflicts(roomId,t1,t2,m,s,exceptId){
  const startD=t1||'',endD=t2||startD;
  return Store.all().filter(b=>{
    if(!b||b.status!=='disetujui'||b.id===exceptId||!b.ruang)return false;
    if(Number(b.ruang.roomId)!==Number(roomId))return false;
    const bStart=b.ruang.tanggalAwal||b.ruang.tanggal||'';
    const bEnd=b.ruang.tanggalAkhir||bStart;
    const dateHit=(!startD||!endD||!bStart||!bEnd)?(b.ruang.tanggal===startD):(bStart<=endD&&bEnd>=startD);
    return dateHit&&overlap(m,s,b.ruang.mulai,b.ruang.selesai);
  });
}
function equipUsed(id,date){
  return Store.approvedOn(date).reduce((s,b)=>s+(Array.isArray(b.fasilitas)?(b.fasilitas.find(f=>f.id===id)?.jumlah||0):0),0);
}
function workdaysFromToday(n){const d=new Date(nowWIB().date+'T00:00:00');let c=0;while(c<n){d.setDate(d.getDate()+1);if(d.getDay()%6)c++}return d.toISOString().slice(0,10)}
setInterval(tickClock,1000);
