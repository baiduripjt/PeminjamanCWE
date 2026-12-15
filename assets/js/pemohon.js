const U=Auth.guard('pemohon');if(!U)throw new Error('Belum masuk');header();tickClock();
$('#nm').textContent=U.nama;$('#tgl').value=fmtDate(nowWIB().date);
const FAS=[{id:'meja',nama:'Meja'},{id:'kursi',nama:'Kursi'},...EQUIPMENT.map(e=>({id:e.id,nama:e.name||e.nama})),{id:'ac',nama:'AC / Kipas Angin'},{id:'wifi',nama:'Akses Internet / Wi-Fi'},{id:'konsumsi',nama:'Konsumsi (Snack / Makan)'}];

// Mapping lengkap 28 Pimpinan Unit/Prodi dari Daftar_Nama_dan_Jabatan_Pimpinan_Unit_MPOMB.xlsx & Tabel Aturan Kegiatan (No 7 - 29)
// Alur persetujuan: Pemohon -> Atasan / Bagian / Kaprodi -> langsung otomatis ke GA.
const DAFTAR_UNIT_KEPALA = [
  {
    no: 29,
    label: 'D4 - Teknologi Rekayasa Perangkat Lunak',
    unitValue: 'D4 - Teknologi Rekayasa Perangkat Lunak',
    kepalaNama: 'Azhar Basyir Rantawi, S.T.P., M.Eng.',
    jabatanKepala: 'Kepala Program Studi D4 - Teknologi Rekayasa Perangkat Lunak',
    usernameAtasan: 'kaprodi_trpl',
    tagRole: 'Kaprodi',
    contohKegiatan: 'Kuliah/Praktikum coding, Workshop IT',
    keywords: ['trpl', 'rekayasa perangkat lunak', 'coding', 'workshop it', 'pemrograman', 'software'],
    eskalasiKe: null
  },
  {
    no: 25,
    label: 'D3 - Budidaya Perkebunan Kelapa Sawit',
    unitValue: 'D3 - Budidaya Perkebunan Kelapa Sawit',
    kepalaNama: 'Sylvia Madusari, S.Si., M.Si., Ph.D.',
    jabatanKepala: 'Kepala Program Studi D3 - Budidaya Perkebunan Kelapa Sawit',
    usernameAtasan: 'kaprodi_bpks',
    tagRole: 'Kaprodi',
    contohKegiatan: 'Kuliah/Praktikum budidaya sawit, Rapat prodi',
    keywords: ['bpks', 'budidaya perkebunan', 'budidaya sawit'],
    eskalasiKe: null
  },
  {
    no: 26,
    label: 'D3 - Manajemen Logistik',
    unitValue: 'D3 - Manajemen Logistik',
    kepalaNama: 'Ir. M. Hudori, S.T., M.T., I.P.M.',
    jabatanKepala: 'Kepala Program Studi D3 - Manajemen Logistik',
    usernameAtasan: 'kaprodi_ml',
    tagRole: 'Kaprodi',
    contohKegiatan: 'Kuliah logistik, Seminar logistik, Rapat prodi',
    keywords: ['manajemen logistik', 'kuliah logistik', 'seminar logistik'],
    eskalasiKe: null
  },
  {
    no: 27,
    label: 'D3 - Pengolahan Hasil Perkebunan Kelapa Sawit',
    unitValue: 'D3 - Pengolahan Hasil Perkebunan Kelapa Sawit',
    kepalaNama: 'Yudi Dermawan, S.T., M.M.',
    jabatanKepala: 'Kepala Program Studi D3 - Pengolahan Hasil Perkebunan Kelapa Sawit',
    usernameAtasan: 'kaprodi_phpks',
    tagRole: 'Kaprodi',
    contohKegiatan: 'Praktikum pengolahan sawit, Ujian praktik',
    keywords: ['phpks', 'pengolahan hasil', 'pengolahan sawit'],
    eskalasiKe: null
  },
  {
    no: 28,
    label: 'D4 - Teknologi Produksi Tanaman Perkebunan',
    unitValue: 'D4 - Teknologi Produksi Tanaman Perkebunan',
    kepalaNama: 'Halida Adistya Putri, S.P., M.Si.',
    jabatanKepala: 'Kepala Program Studi D4 - Teknologi Produksi Tanaman Perkebunan',
    usernameAtasan: 'kaprodi_tptp',
    tagRole: 'Kaprodi',
    contohKegiatan: 'Kuliah produksi tanaman, Praktikum kebun',
    keywords: ['tptp', 'produksi tanaman', 'praktikum kebun'],
    eskalasiKe: null
  },
  {
    no: 24,
    label: 'Ketua Jurusan',
    unitValue: 'Jurusan',
    kepalaNama: 'Yuliyanto, S.Si., M.Si.',
    jabatanKepala: 'Ketua Jurusan',
    usernameAtasan: 'kajur',
    tagRole: 'Ketua Jurusan',
    contohKegiatan: 'Rapat jurusan, Evaluasi kurikulum',
    keywords: ['rapat jurusan', 'evaluasi kurikulum', 'jurusan', 'kajur'],
    eskalasiKe: null
  },
  {
    no: 7,
    label: 'Pusat Penjaminan Mutu (PPM)',
    unitValue: 'PPM',
    kepalaNama: 'Iin Nuraeni, S.A.B.',
    jabatanKepala: 'Kepala Pusat Penjaminan Mutu (PPM)',
    usernameAtasan: 'ppm',
    tagRole: 'Kepala Unit',
    contohKegiatan: 'Rapat audit mutu, Sosialisasi akreditasi',
    keywords: ['audit mutu', 'sosialisasi akreditasi', 'akreditasi', 'penjaminan mutu', 'ppm'],
    eskalasiKe: null
  },
  {
    no: 8,
    label: 'Pusat Penelitian dan Pengabdian Kepada Masyarakat (PPPM)',
    unitValue: 'PPPM',
    kepalaNama: 'Sylvia Madusari, S.P., M.Si., Ph.D.',
    jabatanKepala: 'Kepala Pusat Penelitian dan Pengabdian Kepada Masyarakat (PPPM)',
    usernameAtasan: 'pppm',
    tagRole: 'Kepala Unit',
    contohKegiatan: 'Seminar hasil penelitian, Rapat pengabdian',
    keywords: ['hasil penelitian', 'rapat pengabdian', 'penelitian', 'pengabdian', 'pppm'],
    eskalasiKe: null
  },
  {
    no: 9,
    label: 'Laboratorium Dasar',
    unitValue: 'Laboratorium Dasar',
    kepalaNama: 'Asyhar Sururi Juniarwan, S.T., M.Eng.',
    jabatanKepala: 'Kepala Laboratorium Dasar',
    usernameAtasan: 'labdasar',
    tagRole: 'Kepala Unit',
    contohKegiatan: 'Praktikum mahasiswa, Pelatihan alat lab',
    keywords: ['pelatihan alat lab', 'laboratorium dasar', 'lab dasar'],
    eskalasiKe: null
  },
  {
    no: 10,
    label: 'Laboratorium Terapan',
    unitValue: 'Laboratorium Terapan',
    kepalaNama: 'Fransiska Natalia Purba, S.P., M.Si.',
    jabatanKepala: 'Kepala Laboratorium Terapan',
    usernameAtasan: 'labterapan',
    tagRole: 'Kepala Unit',
    contohKegiatan: 'Praktikum terapan, Uji coba alat',
    keywords: ['praktikum terapan', 'uji coba alat', 'laboratorium terapan', 'lab terapan'],
    eskalasiKe: null
  },
  {
    no: 11,
    label: 'Kebun Percobaan',
    unitValue: 'Kebun Percobaan',
    kepalaNama: 'Ebenezer Muaratama Sibarani, S.P., M.Si.',
    jabatanKepala: 'Kepala Kebun Percobaan',
    usernameAtasan: 'kebunpercobaan',
    tagRole: 'Kepala Unit',
    contohKegiatan: 'Rapat penelitian kebun, Pelatihan lapangan',
    keywords: ['penelitian kebun', 'pelatihan lapangan', 'kebun percobaan'],
    eskalasiKe: null
  },
  {
    no: 12,
    label: 'Workshop',
    unitValue: 'Workshop',
    kepalaNama: 'Yudi Dermawan, S.T., M.M.',
    jabatanKepala: 'Kepala Workshop',
    usernameAtasan: 'workshop',
    tagRole: 'Kepala Unit',
    contohKegiatan: 'Pelatihan bengkel, Praktik mahasiswa',
    keywords: ['pelatihan bengkel', 'bengkel', 'workshop'],
    eskalasiKe: null
  },
  {
    no: 13,
    label: 'Bagian Administrasi Akademik (BAA)',
    unitValue: 'BAA',
    kepalaNama: 'Sufiyanti, S.E., M.M.',
    jabatanKepala: 'Kepala Bagian Administrasi Akademik (BAA)',
    usernameAtasan: 'baa',
    tagRole: 'Kepala Bagian',
    contohKegiatan: 'Rapat akademik, Pengurusan wisuda',
    keywords: ['rapat akademik', 'pengurusan wisuda', 'administrasi akademik', 'baa'],
    eskalasiKe: null
  },
  {
    no: 14,
    label: 'Bagian Akuntansi dan Keuangan',
    unitValue: 'Akuntansi dan Keuangan',
    kepalaNama: 'Muqtasidah, S.E., M.Ak.',
    jabatanKepala: 'Kepala Bagian Akuntansi dan Keuangan',
    usernameAtasan: 'keuangan',
    tagRole: 'Kepala Bagian',
    contohKegiatan: 'Rapat anggaran, Laporan keuangan',
    keywords: ['rapat anggaran', 'laporan keuangan', 'anggaran', 'akuntansi', 'keuangan', 'rab'],
    eskalasiKe: null
  },
  {
    no: 15,
    label: 'Bagian Sumber Daya Manusia (SDM)',
    unitValue: 'SDM',
    kepalaNama: 'Isnainny, S.A.B., M.A.B.',
    jabatanKepala: 'Kepala Bagian Sumber Daya Manusia (SDM)',
    usernameAtasan: 'sdm',
    tagRole: 'Kepala Bagian',
    contohKegiatan: 'Rapat kepegawaian, Wawancara dosen baru',
    keywords: ['kepegawaian', 'wawancara dosen', 'sumber daya manusia', 'sdm'],
    eskalasiKe: null
  },
  {
    no: 16,
    label: 'Bagian Kemahasiswaan & Alumni',
    unitValue: 'Kemahasiswaan & Alumni',
    kepalaNama: 'Febrianto Edwin Kusuma, S.Psi.',
    jabatanKepala: 'Kepala Bagian Kemahasiswaan & Alumni',
    usernameAtasan: 'kemahasiswaan',
    tagRole: 'Kepala Bagian',
    contohKegiatan: 'Rapat UKM, Persiapan wisuda / reuni',
    keywords: ['rapat ukm', 'reuni', 'kemahasiswaan', 'alumni', 'ukm', 'hima', 'bem'],
    eskalasiKe: null
  },
  {
    no: 17,
    label: 'UPT Komputer',
    unitValue: 'UPT Komputer',
    kepalaNama: 'Mutiah Khairani, S.Kom.',
    jabatanKepala: 'Kepala UPT Komputer',
    usernameAtasan: 'uptkomputer',
    tagRole: 'Kepala UPT',
    contohKegiatan: 'Pelatihan komputer, Ujian berbasis komputer',
    keywords: ['pelatihan komputer', 'ujian berbasis komputer', 'cbt', 'upt komputer', 'jarkom'],
    eskalasiKe: null
  },
  {
    no: 18,
    label: 'UPT Perpustakaan',
    unitValue: 'UPT Perpustakaan',
    kepalaNama: 'Istiqomah, S.IP.',
    jabatanKepala: 'Kepala UPT Perpustakaan',
    usernameAtasan: 'perpustakaan',
    tagRole: 'Kepala UPT',
    contohKegiatan: 'Sosialisasi literasi, Rapat perpustakaan',
    keywords: ['sosialisasi literasi', 'literasi', 'perpustakaan'],
    eskalasiKe: null
  },
  {
    no: 19,
    label: 'Bagian Marketing dan Admisi',
    unitValue: 'Marketing dan Admisi',
    kepalaNama: 'Alisa Haningdya Putri, A.Md.',
    jabatanKepala: 'Kepala Bagian Marketing dan Admisi',
    usernameAtasan: 'marketingadmisi',
    tagRole: 'Kepala Bagian',
    contohKegiatan: 'Promosi PMB, Rapat penerimaan maba',
    keywords: ['promosi pmb', 'pmb', 'penerimaan maba', 'maba', 'marketing', 'admisi'],
    eskalasiKe: null
  },
  {
    no: 20,
    label: 'Bagian Umum',
    unitValue: 'Bagian Umum',
    kepalaNama: 'Dedi Suryanto, A.Md.',
    jabatanKepala: 'Kepala Bagian Umum',
    usernameAtasan: 'umum',
    tagRole: 'Kepala Bagian',
    contohKegiatan: 'Rapat sarana, Briefing OB / security',
    keywords: ['rapat sarana', 'briefing ob', 'security', 'bagian umum'],
    eskalasiKe: null
  },
  {
    no: 21,
    label: 'Bagian Pembelian & Logistik',
    unitValue: 'Pembelian & Logistik',
    kepalaNama: 'Mercy Nurhayati, A.Md.',
    jabatanKepala: 'Kepala Bagian Pembelian & Logistik',
    usernameAtasan: 'logistik',
    tagRole: 'Kepala Bagian',
    contohKegiatan: 'Rapat pengadaan barang, Inventaris',
    keywords: ['pengadaan barang', 'inventaris', 'pembelian', 'logistik'],
    eskalasiKe: null
  },
  {
    no: 22,
    label: 'Bagian Kerja Sama',
    unitValue: 'Kerja Sama',
    kepalaNama: 'Elisabet Susilowati Handayani, S.E.',
    jabatanKepala: 'Kepala Bagian Kerja Sama',
    usernameAtasan: 'kerjasama',
    tagRole: 'Kepala Bagian',
    contohKegiatan: 'Rapat MoU, Kunjungan mitra',
    keywords: ['mou', 'kunjungan mitra', 'kerja sama', 'kerjasama'],
    eskalasiKe: null
  },
  {
    no: 23,
    label: 'Sekretaris Direksi',
    unitValue: 'Sekretaris Direksi',
    kepalaNama: 'Wardah Agus Setiyani, A.Md.',
    jabatanKepala: 'Sekretaris Direksi',
    usernameAtasan: 'sekdir',
    tagRole: 'Sekretaris Direksi',
    contohKegiatan: 'Rapat pimpinan, Rapat direksi',
    keywords: ['rapat pimpinan', 'rapat direksi', 'sekretaris direksi', 'sekdir'],
    eskalasiKe: null
  },
  {
    no: 1,
    label: 'Direktur',
    unitValue: 'Pimpinan - Direktur',
    kepalaNama: 'Ir. St. Nugroho Kristono, M.T.',
    jabatanKepala: 'Direktur',
    usernameAtasan: 'direktur',
    tagRole: 'Pimpinan',
    contohKegiatan: 'Kebijakan institusi & direksi',
    keywords: ['direktur'],
    eskalasiKe: null
  },
  {
    no: 2,
    label: 'Wakil Direktur I',
    unitValue: 'Pimpinan - Wakil Direktur I',
    kepalaNama: 'Ahmad Mahfud, S.T., M.T., I.P.M.',
    jabatanKepala: 'Wakil Direktur I',
    usernameAtasan: 'wadir1',
    tagRole: 'Pimpinan',
    contohKegiatan: 'Koordinasi bidang akademik',
    keywords: ['wakil direktur i', 'wadir 1', 'wadir1'],
    eskalasiKe: null
  },
  {
    no: 3,
    label: 'Wakil Direktur II',
    unitValue: 'Pimpinan - Wakil Direktur II',
    kepalaNama: 'Y.B. Rodjimin, S.E., M.M.',
    jabatanKepala: 'Wakil Direktur II',
    usernameAtasan: 'wadir2',
    tagRole: 'Pimpinan',
    contohKegiatan: 'Koordinasi keuangan, SDM & sarpras',
    keywords: ['wakil direktur ii', 'wadir 2', 'wadir2'],
    eskalasiKe: null
  },
  {
    no: 4,
    label: 'Wakil Direktur III',
    unitValue: 'Pimpinan - Wakil Direktur III',
    kepalaNama: 'Ir. Rufinusta Sinuraya, M.M.',
    jabatanKepala: 'Wakil Direktur III',
    usernameAtasan: 'wadir3',
    tagRole: 'Pimpinan',
    contohKegiatan: 'Koordinasi kemahasiswaan & alumni',
    keywords: ['wakil direktur iii', 'wadir 3', 'wadir3'],
    eskalasiKe: null
  },
  {
    no: 5,
    label: 'Wakil Direktur IV',
    unitValue: 'Pimpinan - Wakil Direktur IV',
    kepalaNama: 'Dr. Aang Kuvaini, S.Hut., M.Si.',
    jabatanKepala: 'Wakil Direktur IV',
    usernameAtasan: 'wadir4',
    tagRole: 'Pimpinan',
    contohKegiatan: 'Koordinasi kerja sama & pengembangan',
    keywords: ['wakil direktur iv', 'wadir 4', 'wadir4'],
    eskalasiKe: null
  }
];

/* ===== Routing atasan: kecocokan berbasis KATA UTUH (bukan potongan kata) ===== */
const norm=t=>' '+String(t||'').toLowerCase().replace(/[^a-z0-9& ]+/g,' ').replace(/\s+/g,' ').trim()+' ';
const hasKw=(text,kw)=>{const k=norm(kw);return k.trim()!==''&&text.includes(k)};
const exactUnit=t=>{const s=String(t||'').toLowerCase().trim();return s?DAFTAR_UNIT_KEPALA.find(d=>d.unitValue.toLowerCase()===s||d.label.toLowerCase()===s)||null:null};
function findUnitByKeyword(text){const raw=String(text||'').trim();if(!raw)return null;const ex=exactUnit(raw);if(ex)return ex;const n=norm(raw);
 return DAFTAR_UNIT_KEPALA.find(d=>Array.isArray(d.keywords)&&d.keywords.some(kw=>hasKw(n,kw)))||null}
const byUser=u=>DAFTAR_UNIT_KEPALA.find(d=>d.usernameAtasan===u)||null;
/* Urutan: (1) unit yang dipilih sendiri oleh pemohon, (2) judul kegiatan, (3) ruang/barang yang dipinjam, (4) unit pemohon */
function detectTargetAtasan({unitText,judulText,ruangObj,fasList,manual}){
 if(manual){const u=exactUnit(unitText);if(u)return u}
 const byJudul=findUnitByKeyword(judulText);if(byJudul)return byJudul;
 const rn=String((ruangObj&&(ruangObj.name||ruangObj.nama))||'').toLowerCase(),fn=(fasList||[]).map(f=>String(f.nama||'').toLowerCase()).join(' ');
 if(/himatrpl|lab komputer|jarkom/.test(rn))return byUser('kaprodi_trpl');
 if(/himatphp/.test(rn))return byUser('kaprodi_phpks');
 if(/himatptp/.test(rn))return byUser('kaprodi_tptp');
 if(/lab dasar|lab fisika|lab kimia|lab biologi 2\.6/.test(rn))return byUser('labdasar');
 if(/kultur jaringan|metrologi|baktery|biorektor|mikrologi|lab terapan/.test(rn))return byUser('labterapan');
 if(/workshop|bengkel/.test(rn)||/bor tanah|power drill|gergaji mesin|drilling machine|mist blower/.test(fn))return byUser('workshop');
 if(/kebun/.test(rn)||/egrek|dodos|tojok|gancu|kacamata panen/.test(fn))return byUser('kebunpercobaan');
 if(/perpustakaan/.test(rn))return byUser('perpustakaan');
 if(/sekertaris rektorat|direktur/.test(rn))return byUser('sekdir');
 return exactUnit(unitText)||findUnitByKeyword(unitText)}
let extras=[];
const fasFromForm=()=>{const l=FAS.map(f=>({id:f.id,nama:f.nama,jumlah:+($('#f_'+f.id)?.value||0)})).filter(f=>f.jumlah>0);extras.forEach(x=>l.push({id:x.id,nama:x.nama,jumlah:x.jumlah}));return l};
function getCurrentFormRouting(){const rObj=ROOMS.find(x=>+x.id===+($('#ruang')?.value||0))||null;
 return detectTargetAtasan({unitText:$('#unit')?.value||'',judulText:($('#judul')?.value||'').trim(),ruangObj:rObj,fasList:fasFromForm(),manual:$('#unit')?.dataset.manualPicked==='1'})}
function refreshAtasanTagPreview(){const sel=$('#unit');if(!sel)return;let box=$('#infoKepalaUnit');if(!box){box=document.createElement('div');box.id='infoKepalaUnit';box.style.cssText='margin-top:6px;font-size:12px;color:#334155';sel.insertAdjacentElement('afterend',box)}
 const c=getCurrentFormRouting();window.__ATASAN_TERPILIH_UNIT=c||null;
 box.innerHTML=c?`<span style="display:inline-block;padding:4px 10px;border-radius:999px;background:#eff6ff;color:#1d4ed8;font-weight:600">Persetujuan ${esc(c.tagRole||'Atasan')}: ${esc(c.kepalaNama)}</span> <span>→ lalu GA</span>`:'<span style="color:var(--bad)">Pilih Unit / Prodi / Bagian agar pengajuan bisa diteruskan.</span>'}
function setupUnit(){const sel=$('#unit');sel.innerHTML='<option value="">-- Pilih Unit / Prodi / Bagian --</option>'+DAFTAR_UNIT_KEPALA.map(d=>`<option value="${esc(d.unitValue)}">${esc(d.label)}</option>`).join('');
 sel.addEventListener('change',ev=>{if(ev.isTrusted)sel.dataset.manualPicked='1';refreshAtasanTagPreview();check()});
 $('#judul').addEventListener('input',()=>{const u=findUnitByKeyword($('#judul').value);if(u&&sel.dataset.manualPicked!=='1')sel.value=u.unitValue;refreshAtasanTagPreview()})}
function fill(){$('#nama').value=U.nama;$('#nid').value=U.nid||'';$('#jab').value=U.jab||'';$('#hp').value=U.hp||'';$('#email').value=U.email||'';
 const sel=$('#unit');delete sel.dataset.manualPicked;const m=exactUnit(U.unit)||findUnitByKeyword(U.unit);sel.value=m?m.unitValue:'';refreshAtasanTagPreview()}
setupUnit();fill();

const JENIS=['Perkuliahan / KBM','Ujian (UTS/UAS/Sidang)','Rapat / Meeting Internal','Seminar / Workshop / Pelatihan','Kegiatan Kemahasiswaan / UKM','Tamu / Kunjungan Eksternal','Lainnya'];
$('#jenisK').innerHTML=JENIS.map(j=>`<label><input type="checkbox" value="${j}"> ${j}</label>`).join('');
const minDate=workdaysFromToday(2);$('#tanggalAwal').min=minDate;$('#tanggalAkhir').min=minDate;
$('#fas').innerHTML=FAS.map(f=>`<div><label for="f_${f.id}">${esc(f.nama)}</label><input type="number" min="0" value="0" id="f_${f.id}" data-f="${f.id}"></div>`).join('');
/* Barang lainnya: boleh banyak item dengan jumlah masing-masing */
function renderExtras(){$('#listLain').innerHTML=extras.map((x,i)=>`<span class="chip on" style="cursor:default">${esc(x.nama)} ×${x.jumlah} <a href="#" data-rm="${i}" style="color:#fff;margin-left:6px" aria-label="Hapus ${esc(x.nama)}">✕</a></span>`).join(' ');
 $$('[data-rm]').forEach(a=>a.onclick=e=>{e.preventDefault();extras.splice(+a.dataset.rm,1);renderExtras();refreshAtasanTagPreview();check()})}
$('#btnAddLain').onclick=()=>{const id=$('#fasLainnya').value,it=INVENTARIS_CWE.find(x=>x.id===id),n=it&&it.name,q=Math.max(1,+$('#fasLainnyaQty').value||1);if(!n)return toast('Pilih barang terlebih dahulu.');const ex=extras.find(x=>x.id===id);if(ex)ex.jumlah+=q;else extras.push({id,nama:n,jumlah:q});$('#fasLainnya').value='';$('#fasLainnyaQty').value=1;renderExtras();refreshAtasanTagPreview();check()};

function roomOpts(){const g=$('#gedung').value,j=$('#jenisR').value;
 $('#ruang').innerHTML=ROOMS.filter(r=>{if(g&&r.gedung!==g)return false;if(!j)return true;if(r.jenis)return String(r.jenis).toLowerCase()===String(j).toLowerCase();return j==='Lainnya'?!/kelas|rapat|lab|auditorium|lapangan|terbuka/i.test(r.name):new RegExp(j,'i').test(r.name)})
  .map(r=>`<option value="${r.id}">${esc(r.name)}${r.seats>0?` (${r.seats} kursi)`:''}</option>`).join('')||'<option value="">Tidak ada ruang</option>';check();refreshAtasanTagPreview()}
function syncGedungDanJenis(fromGedung=false){const g=$('#gedung').value,j=$('#jenisR');if(fromGedung){if(g==='Lapangan Sarana')j.value='Ruangan Terbuka';else if(j.value==='Ruangan Terbuka')j.value=''}roomOpts()}

/* ===== Validasi (dipakai oleh pesan di layar DAN tombol kirim) ===== */
function formState(){const g=s=>($(s)?.value||'').trim(),t1=g('#tanggalAwal');return{id:+g('#ruang'),t1,t2:g('#tanggalAkhir')||t1,m:g('#mulai'),s:g('#selesai'),ft1:g('#fasTglAwal'),ft2:g('#fasTglAkhir'),fm:g('#fasMulai'),fs:g('#fasSelesai')}}
const fasWindowForm=st=>({tanggalAwal:st.ft1||st.t1,tanggalAkhir:st.ft2||st.ft1||st.t2,mulai:st.fm||st.m,selesai:st.fs||st.s});
function problems(){const st=formState(),P=[],W=[];
 if(!st.id)P.push('Pilih ruang.');
 if(st.t1&&st.t1<minDate)P.push(`Tanggal awal minimal ${fmtShort(minDate)} (2 hari kerja dari hari ini).`);
 if(st.t1&&st.t2<st.t1)P.push('Tanggal akhir tidak boleh sebelum tanggal awal.');
 const okT=st.t1&&st.t2>=st.t1,okJ=st.m&&st.s&&st.s>st.m;
 if(st.m&&st.s&&st.s<=st.m)P.push('Jam selesai harus setelah jam mulai.');
 if(st.id&&okT&&okJ){const c=roomConflicts(st.id,st.t1,st.t2,st.m,st.s);if(c.length)P.push(`Ruang bentrok dengan jadwal "${c[0].kegiatan.judul}" (${fmtRangeShort(c[0].ruang)}, ${c[0].ruang.mulai}–${c[0].ruang.selesai}).`)}
 const r=ROOMS.find(x=>+x.id===st.id),pes=+($('#peserta')?.value||0);if(r&&r.seats>0&&pes>r.seats)W.push(`Jumlah peserta (${pes}) melebihi kapasitas ${r.seats} kursi.`);
 const fl=fasFromForm();
 if(fl.length&&okT){const fw=fasWindowForm(st);
  if(fw.tanggalAkhir<fw.tanggalAwal)P.push('Tanggal akhir fasilitas tidak boleh sebelum tanggal awal fasilitas.');
  else if(fw.selesai<=fw.mulai)P.push('Jam selesai fasilitas harus setelah jam mulai fasilitas.');
  else fl.forEach(f=>{const e=ALL_ITEMS.find(x=>x.id===f.id);if(!e)return;const sisa=e.total-equipUsedMax(f.id,fw);if(f.jumlah>sisa)P.push(`Stok ${f.nama} tidak cukup pada rentang itu: diminta ${f.jumlah}, tersedia ${Math.max(0,sisa)}.`)})}
 return{st,P,W}}
function check(){const i=$('#info'),{st,P,W}=problems();if(!st.id||!st.t1||!st.m||!st.s){i.hidden=true;return}
 i.hidden=false;if(P.length){i.className='alert bad';i.innerHTML=P.map(esc).join('<br>')}else{i.className='alert ok';i.innerHTML='Ruang & fasilitas tersedia pada rentang tanggal &amp; waktu ini.'+(W.length?'<br>⚠ '+W.map(esc).join('<br>⚠ '):'')}}
$('#tanggalAwal').addEventListener('change',()=>{const a=$('#tanggalAwal').value;if(a){$('#tanggalAkhir').min=a>minDate?a:minDate;if(!$('#tanggalAkhir').value||$('#tanggalAkhir').value<a)$('#tanggalAkhir').value=a}check()});
['ruang','tanggalAkhir','mulai','selesai','fasTglAwal','fasTglAkhir','fasMulai','fasSelesai','peserta'].forEach(id=>{const el=$('#'+id);if(el){el.onchange=check;el.oninput=check}});
$$('#fas input').forEach(inp=>inp.addEventListener('input',()=>{refreshAtasanTagPreview();check()}));
$('#gedung').onchange=()=>syncGedungDanJenis(true);$('#jenisR').onchange=()=>syncGedungDanJenis(false);syncGedungDanJenis(false);
let sig=null;
$('#sigClear').onclick=()=>sig&&sig.clear();
function gate(){const on=isOnline();$('#offline').hidden=on;$('#kirim').disabled=!on}
document.addEventListener('tick',gate);gate();

let lastSubmitted=null;
$('#form').addEventListener('submit',e=>{e.preventDefault();
 if(!isOnline())return toast('Pengajuan offline. Coba lagi pukul 08:00-17:00 WIB.');
 const{st,P}=problems(),fasList=fasFromForm(),rObj=ROOMS.find(x=>+x.id===st.id)||{},chosen=getCurrentFormRouting();
 if(!chosen)P.push('Pilih Unit / Prodi / Bagian agar pengajuan dapat diteruskan ke atasan.');
 if(!sig||sig.isEmpty())P.push('Tanda tangan pemohon wajib diisi.');
 if(P.length){check();return toast(P[0])}
 const g=s=>($(s)?.value||'').trim(),win=fasWindowForm(st);
 const payload={status:'menunggu_pj',
  pemohon:{username:U.u,nama:g('#nama'),nid:g('#nid'),unit:g('#unit'),jab:g('#jab'),hp:g('#hp'),email:g('#email'),ttd:sig.data(),tanggal:nowWIB().date},
  kegiatan:{judul:g('#judul'),jenis:[...document.querySelectorAll('#jenisK input:checked')].map(x=>x.value),peserta:+g('#peserta'),pjk:g('#pjk')},
  ruang:{roomId:rObj.id,nama:rObj.name,gedung:rObj.gedung,tanggal:st.t1,tanggalAwal:st.t1,tanggalAkhir:st.t2,mulai:st.m,selesai:st.s,sifat:g('#sifat'),jadwal:g('#jadwal')},
  fasilitas:fasList,fasilitasJadwal:fasList.length?win:{tanggalAwal:'',tanggalAkhir:'',mulai:'',selesai:''},
  delegasiAtasan:{namaAtasan:chosen.kepalaNama,jabatanAtasan:chosen.jabatanKepala,usernameAtasan:chosen.usernameAtasan,tag:chosen.tagRole||'Atasan',eskalasiKe:chosen.eskalasiKe||null},
  pj:{username:chosen.usernameAtasan,nama:chosen.kepalaNama,jabatan:chosen.jabatanKepala}};
 const b=Store.add(payload);lastSubmitted=b.id;
 toast(`Pengajuan ${b.id} terkirim ke ${chosen.kepalaNama} (${chosen.jabatanKepala}). Setelah ACC diteruskan ke GA.`);
 e.target.reset();extras=[];renderExtras();sig.clear();delete $('#unit').dataset.manualPicked;fill();syncGedungDanJenis(false);$('#info').hidden=true;show('riwayat')});

/* ===== Pengajuan ulang: isi formulir dari pengajuan lama ===== */
function prefill(b){const r=b.ruang,k=b.kegiatan;show('form');
 $('#gedung').value=r.gedung;syncGedungDanJenis(true);$('#ruang').value=r.roomId;
 ['tanggalAwal','tanggalAkhir','fasTglAwal','fasTglAkhir','fasMulai','fasSelesai'].forEach(i=>$('#'+i).value='');
 $('#mulai').value=r.mulai;$('#selesai').value=r.selesai;$('#sifat').value=r.sifat||'Sekali pakai';$('#jadwal').value=r.jadwal||'';
 $('#judul').value=k.judul;$('#peserta').value=k.peserta;$('#pjk').value=k.pjk;$$('#jenisK input').forEach(x=>x.checked=(k.jenis||[]).includes(x.value));
 FAS.forEach(f=>$('#f_'+f.id).value=0);extras=[];(b.fasilitas||[]).forEach(f=>{if(f.id.startsWith('lain:')||INVENTARIS_CWE.some(x=>x.id===f.id))extras.push({id:f.id,nama:f.nama,jumlah:f.jumlah});else if($('#f_'+f.id))$('#f_'+f.id).value=f.jumlah});renderExtras();
 const u=exactUnit(b.pemohon.unit);if(u){$('#unit').value=u.unitValue}refreshAtasanTagPreview();check();toast('Data pengajuan lama dimuat. Pilih tanggal baru, tanda tangan, lalu kirim.')}

/* ===== Riwayat ===== */
let fStat='all';
const GRP={pending:['menunggu_pj','menunggu_ga'],ditolak:['ditolak_pj','ditolak_ga','dibatalkan'],disetujui:['disetujui']};
function cardActions(b){const t=nowWIB().date;let h='';
 if(['menunggu_pj','menunggu_ga'].includes(b.status)||(b.status==='disetujui'&&rStart(b.ruang)>t))h+=`<button type="button" class="btn ghost" data-cancel="${esc(b.id)}">Batalkan pengajuan</button>`;
 if(['ditolak_pj','ditolak_ga','dibatalkan'].includes(b.status))h+=`<button type="button" class="btn or" data-redo="${esc(b.id)}">Ajukan ulang</button>`;
 if(b.status==='dibatalkan'&&b.batal&&b.batal.setelahDisetujui)h+=`<a class="btn ghost" target="_blank" rel="noopener" href="${waUrl(CONFIG.SECURITY_WA,waTextBatal(b))}">Kabari Security via WhatsApp</a>`;
 return h?`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">${h}</div>`:''}
function riwayat(){const all=Store.all().filter(b=>b.pemohon.username===U.u),cnt=k=>k==='all'?all.length:all.filter(b=>GRP[k].includes(b.status)).length;
 const l=fStat==='all'?all:all.filter(b=>GRP[fStat].includes(b.status));
 const nav=`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px">${[['all','Semua'],['pending','Pending'],['ditolak','Ditolak / Batal'],['disetujui','Disetujui']].map(([k,n])=>`<button type="button" class="btn ${fStat===k?'or':'ghost'}" data-fs="${k}">${n} (${cnt(k)})</button>`).join('')}</div>`;
 let notice='';if(lastSubmitted){const b=all.find(x=>x.id===lastSubmitted);if(b){const a=AKUN().find(x=>x.username===(b.delegasiAtasan||{}).usernameAtasan);
  notice=`<div class="alert ok">Pengajuan <b>${esc(b.id)}</b> terkirim ke <b>${esc(b.delegasiAtasan.namaAtasan)}</b>. ${a&&a.email?`Agar cepat diproses, <a href="mailto:${esc(a.email)}?subject=${encodeURIComponent('Pengajuan peminjaman '+b.id)}&body=${encodeURIComponent(waTextAtasanEmail(b))}"><b>kabari atasan via email</b></a>. `:''}<a href="#" id="dismissNotice">Tutup</a></div>`}}
 $('#riwayat').innerHTML=nav+notice+(l.length?l.map(b=>reqCard(b,cardActions(b))).join(''):'<div class="card empty">Tidak ada pengajuan dengan status ini.</div>');
 $$('[data-fs]').forEach(x=>x.onclick=()=>{fStat=x.dataset.fs;riwayat()});$('#dismissNotice')&&($('#dismissNotice').onclick=e=>{e.preventDefault();lastSubmitted=null;riwayat()});
 $$('[data-redo]').forEach(x=>x.onclick=()=>{const b=Store.all().find(y=>y.id===x.dataset.redo);if(b&&b.pemohon.username===U.u)prefill(b)});
 $$('[data-cancel]').forEach(x=>x.onclick=async()=>{const id=x.dataset.cancel,b0=Store.all().find(y=>y.id===id);if(!b0||b0.pemohon.username!==U.u)return;
  const alasan=await askText('Batalkan pengajuan '+id,'Alasan pembatalan');if(alasan===null)return;
  const cur=Store.all().find(y=>y.id===id);if(!cur||!(['menunggu_pj','menunggu_ga'].includes(cur.status)||(cur.status==='disetujui'&&rStart(cur.ruang)>nowWIB().date)))return toast('Pengajuan ini tidak dapat dibatalkan lagi.');
  Store.update(id,b=>{b.batal={waktu:new Date().toISOString(),alasan,setelahDisetujui:b.status==='disetujui',oleh:U.nama};b.status='dibatalkan'},U.nama);
  toast('Pengajuan dibatalkan.'+(cur.status==='disetujui'?' Kabari Security lewat tombol WhatsApp di kartu.':''));riwayat()})}
/* ===== Dashboard ===== */
function dash(){const m=Store.all().filter(b=>b.pemohon.username===U.u),t=nowWIB().date,n=s=>m.filter(b=>s.includes(b.status)).length;
 const up=m.filter(b=>b.status==='disetujui'&&rEnd(b.ruang)>=t).sort((a,b)=>rStart(a.ruang).localeCompare(rStart(b.ruang)));
 const seen=localStorage.getItem(seenKey(U))||'',logs=[];m.forEach(b=>(b.log||[]).slice(1).forEach(l=>logs.push({b,l})));logs.sort((a,b)=>b.l.t.localeCompare(a.l.t));
 $('#dash').innerHTML=statCards([{n:m.length,l:'Total pengajuan',c:'hl'},{n:n(['menunggu_pj','menunggu_ga']),l:'Sedang diproses'},{n:n(['disetujui']),l:'Disetujui',c:'hl'},{n:n(['ditolak_pj','ditolak_ga','dibatalkan']),l:'Ditolak / dibatalkan'}])+
 `<div class="card" style="margin-bottom:16px"><h3>Pembaruan terbaru</h3>${logs.length?`<ul style="margin:0;padding-left:18px">${logs.slice(0,6).map(x=>`<li style="${x.l.t>seen?'font-weight:700':''}">${esc(x.b.id)} · ${esc(x.b.kegiatan.judul)} — ${esc((STATUS[x.l.status]||[x.l.status])[0])} <small style="color:var(--mute)">(${esc(fmtWaktu(x.l.t))})</small>${x.l.t>seen?' <span class="badge b-wait">baru</span>':''}</li>`).join('')}</ul>`:'<div class="empty">Belum ada pembaruan.</div>'}</div>`+
 `<div class="dgrid"><div class="card"><h3>Peminjaman Anda yang akan datang</h3>${miniTable(up,[['Kegiatan',b=>esc(b.kegiatan.judul)],['Ruang',b=>esc(b.ruang.nama)],['Waktu',b=>esc(fmtRangeShort(b.ruang))+'<br>'+esc(b.ruang.mulai)+'–'+esc(b.ruang.selesai)]],'Belum ada peminjaman yang disetujui. <a href="#" id="go2">Ajukan peminjaman pertama Anda</a>')}</div>
 <div class="card"><h3>Status pengajuan</h3>${barRows([{l:'Menunggu Atasan',n:n(['menunggu_pj']),col:'var(--gold)'},{l:'Menunggu GA',n:n(['menunggu_ga']),col:'var(--gold)'},{l:'Disetujui',n:n(['disetujui']),col:'var(--ok)'},{l:'Ditolak',n:n(['ditolak_pj','ditolak_ga']),col:'var(--bad)'},{l:'Dibatalkan',n:n(['dibatalkan']),col:'var(--mute)'}])}
 <p style="color:var(--mute);font-size:13px">Pengajuan dibuka 08:00–17:00 WIB.</p><button class="btn or" id="go">Buat pengajuan baru</button></div></div>`;
 $('#go').onclick=()=>show('form');$('#go2')&&($('#go2').onclick=e=>{e.preventDefault();show('form')});
 if(logs.some(x=>x.l.t>seen)){localStorage.setItem(seenKey(U),new Date().toISOString());header()}}
function show(t){$$('.tabs button').forEach(x=>x.classList.toggle('on',x.dataset.t===t));$('#dash').hidden=t!=='dash';$('#form').hidden=t!=='form';$('#riwayat').hidden=t!=='riwayat';
 if(t==='form'&&!sig)sig=sigPad($('#sig'));if(t==='riwayat')riwayat();if(t==='dash')dash()}
tabs(show);show('dash');

$('#fasLainnya').innerHTML='<option value="">-- Pilih alat / barang inventaris --</option>'+INVENTARIS_CWE.map(x=>`<option value="${x.id}">[${x.kategori}] ${x.name}</option>`).join('');
