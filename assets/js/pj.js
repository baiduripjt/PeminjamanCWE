const U=Auth.guard('pj');header();tickClock();let cur=null,mode='dash';const dlg=$('#dlg');

const badge=$('#badgeAkunAtasan');
if(badge){badge.innerHTML='';badge.style.display='none';}

if(U){
  const jabFull=String(U.jabatan||'Atasan').trim();
  const shortMap={
    'Direktur':'Persetujuan Direktur',
    'Wakil Direktur I':'Persetujuan Wadir I',
    'Wakil Direktur II':'Persetujuan Wadir II',
    'Wakil Direktur III':'Persetujuan Wadir III',
    'Wakil Direktur IV':'Persetujuan Wadir IV',
    'Kepala Pusat Penjaminan Mutu (PPM)':'Persetujuan Kepala PPM',
    'Kepala Pusat Penelitian dan Pengabdian Kepada Masyarakat (PPPM)':'Persetujuan Kepala PPPM',
    'Kepala Laboratorium Dasar':'Persetujuan Kepala Lab Dasar',
    'Kepala Laboratorium Terapan':'Persetujuan Kepala Lab Terapan',
    'Kepala Kebun Percobaan':'Persetujuan Kepala Kebun Percobaan',
    'Kepala Workshop':'Persetujuan Kepala Workshop',
    'Kepala Bagian Administrasi Akademik (BAA)':'Persetujuan Kabag BAA',
    'Kepala Bagian Akuntansi dan Keuangan':'Persetujuan Kabag Keuangan',
    'Kepala Bagian Sumber Daya Manusia (SDM)':'Persetujuan Kabag SDM',
    'Kepala Bagian Kemahasiswaan & Alumni':'Persetujuan Kabag Kemahasiswaan',
    'Kepala UPT Komputer':'Persetujuan Kepala UPT Komputer',
    'Kepala UPT Perpustakaan':'Persetujuan Kepala UPT Perpustakaan',
    'Kepala Bagian Marketing dan Admisi':'Persetujuan Kabag Marketing & Admisi',
    'Kepala Bagian Umum':'Persetujuan Kabag Umum',
    'General Affair / Kepala Bagian Umum':'Persetujuan GA',
    'Kepala Bagian Pembelian & Logistik':'Persetujuan Kabag Logistik',
    'Kepala Bagian Kerja Sama':'Persetujuan Kabag Kerja Sama',
    'Sekretaris Direksi':'Persetujuan Sekretaris Direksi',
    'Ketua Jurusan':'Persetujuan Ketua Jurusan',
    'Kepala Program Studi D3 - Budidaya Perkebunan Kelapa Sawit':'Persetujuan Kaprodi BPKS',
    'Kepala Program Studi D3 - Manajemen Logistik':'Persetujuan Kaprodi ML',
    'Kepala Program Studi D3 - Pengolahan Hasil Perkebunan Kelapa Sawit':'Persetujuan Kaprodi PHPKS',
    'Kepala Program Studi D4 - Teknologi Produksi Tanaman Perkebunan':'Persetujuan Kaprodi TPTP',
    'Kepala Program Studi D4 - Teknologi Rekayasa Perangkat Lunak':'Persetujuan Kaprodi TRPL'
  };
  const h1=$('h1');
  if(h1) h1.textContent=shortMap[jabFull]||`Persetujuan ${jabFull}`;
}

function isAssignedToMe(b){
  if(!b||!U)return false;
  const myUser=String(U.u||U.username||'').toLowerCase().trim();
  const myNama=String(U.nama||'').toLowerCase().trim();
  // Akun fallback generik 'atasan' dapat memantau semua antrean jika dipakai pengujian
  if(myUser==='atasan')return true;

  const del=b.delegasiAtasan||{};
  const targetUser=String(del.usernameAtasan||'').toLowerCase().trim();
  const targetNama=String(del.namaAtasan||'').toLowerCase().trim();

  if(targetUser && targetUser===myUser)return true;
  if(targetNama && myNama && targetNama===myNama)return true;

  // Cek apakah sudah pernah diproses oleh akun ini
  if(Array.isArray(b.riwayatAtasan)&&b.riwayatAtasan.some(x=>String(x.username||'').toLowerCase()===myUser))return true;
  if(b.pj&&String(b.pj.username||'').toLowerCase()===myUser)return true;
  return false;
}

function getNextStepInfo(b){
  return{
    isEscalation:false,
    nama:'General Affair (GA)',
    jabatan:'Persetujuan Akhir GA'
  };
}

function dash(){
  const a=Store.all().filter(isAssignedToMe);
  const c=s=>a.filter(b=>s.includes(b.status)).length;
  const w=a.filter(b=>b.status==='menunggu_pj');
  $('#dash').innerHTML=statCards([
    {n:w.length,l:'Perlu Anda periksa',c:'hl'},
    {n:c(['menunggu_ga','disetujui','ditolak_ga']),l:'Sudah Anda setujui'},
    {n:c(['ditolak_pj']),l:'Anda tolak'},
    {n:a.length,l:'Total pengajuan unit Anda'}
  ])+
  `<div class="dgrid"><div class="card"><h3>Menunggu persetujuan Anda (${U.jabatan||'Atasan'})</h3>${miniTable(w.slice(0,6),[['Pemohon',b=>b.pemohon.nama],['Kegiatan',b=>b.kegiatan.judul],['Tanggal',b=>b.ruang.tanggal]],'Tidak ada pengajuan yang menunggu untuk akun Anda.')}${w.length?'<button class="btn or" id="go" style="margin-top:12px">Periksa sekarang</button>':''}</div>
  <div class="card"><h3>Status pengajuan unit Anda</h3>${barRows([{l:'Menunggu GA',n:c(['menunggu_ga']),col:'var(--gold)'},{l:'Disetujui GA',n:c(['disetujui']),col:'var(--ok)'},{l:'Ditolak GA',n:c(['ditolak_ga']),col:'var(--bad)'},{l:'Ditolak Atasan',n:c(['ditolak_pj']),col:'var(--bad)'}])}</div></div>`;
  $('#go')&&($('#go').onclick=()=>{mode='baru';$$('.tabs button').forEach(x=>x.classList.toggle('on',x.dataset.t==='baru'));draw()});
}

function draw(){
  $('#dash').hidden=mode!=='dash';
  $('#list').hidden=mode==='dash';
  if(mode==='dash')return dash();
  const mine=Store.all().filter(isAssignedToMe);
  const l=mine.filter(b=>mode==='baru'?b.status==='menunggu_pj':(b.status!=='menunggu_pj'||(Array.isArray(b.riwayatAtasan)&&b.riwayatAtasan.length>0)));
  $('#list').innerHTML=l.length?l.map(b=>{
    const next=getNextStepInfo(b);
    const infoAlur=b.status==='menunggu_pj'
      ? `<div style="margin-top:10px;font-size:12.5px;color:#1e40af;background:#eff6ff;padding:7px 10px;border-radius:8px">Setelah Anda ACC, laporan otomatis diteruskan ke: <b>${next.nama}</b> (${next.jabatan}).</div>`
      : '';
    const btn=b.status==='menunggu_pj'?`<button class="btn or" style="margin-top:12px" data-id="${b.id}">Tinjau &amp; setujui</button>`:'';
    return reqCard(b,infoAlur+btn);
  }).join(''):`<div class="card empty">${mode==='baru'?'Tidak ada pengajuan yang perlu diperiksa untuk akun Anda.':'Belum ada pengajuan yang diproses.'}</div>`;

  $$('[data-id]').forEach(x=>x.onclick=()=>{
    cur=x.dataset.id;
    const b=Store.all().find(y=>y.id===cur);
    const next=getNextStepInfo(b);
    $('#dInfo').textContent=`${b.id} · ${b.kegiatan.judul} · ${b.pemohon.nama}`;
    const dNext=$('#dNext');
    if(dNext){
      dNext.innerHTML=next.isEscalation
        ? `Alur lanjutan: Setelah Anda ACC, pengajuan diteruskan ke Atasan Lanjutan <b>${next.nama}</b> (${next.jabatan}), lalu ke <b>GA</b>.`
        : `Alur lanjutan: Setelah Anda ACC, laporan pengajuan langsung diteruskan ke <b>General Affair (GA)</b> untuk ACC akhir.`;
    }
    $('#cat').value='';
    dlg.showModal();
  });
}

tabs(t=>{mode=t;draw()});draw();$('#cancel').onclick=()=>dlg.close();

function decide(ok){
  if(!ok&&!$('#cat').value.trim())return toast('Isi catatan alasan penolakan.');
  let toastMsg='';
  Store.update(cur,b=>{
    const cat=$('#cat').value.trim();
    if(!Array.isArray(b.riwayatAtasan))b.riwayatAtasan=[];
    b.riwayatAtasan.push({
      username:U.u||U.username||'',
      nama:U.nama,
      jabatan:U.jabatan,
      status:ok?'disetujui':'ditolak',
      tanggal:nowWIB().date,
      catatan:cat
    });

    if(!ok){
      b.status='ditolak_pj';
      b.pj={username:U.u||U.username||'',nama:U.nama,jabatan:U.jabatan,tanggal:nowWIB().date,ttd:null,catatan:cat};
      toastMsg='Pengajuan ditolak.';
      return;
    }

    // ACC Atasan / Bagian / Kaprodi selesai -> Langsung otomatis diteruskan ke GA
    b.status='menunggu_ga';
    b.pj={username:U.u||U.username||'',nama:U.nama,jabatan:U.jabatan,tanggal:nowWIB().date,ttd:null,catatan:cat};
    toastMsg='ACC berhasil. Laporan pengajuan langsung otomatis diteruskan ke GA.';
  });
  dlg.close();
  toast(toastMsg);
  draw();
}

$('#yes').onclick=()=>decide(true);
$('#no').onclick=()=>decide(false);
