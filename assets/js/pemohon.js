<<<<<<< HEAD
const U=Auth.guard('pemohon');if(!U)throw new Error('Belum masuk');header();tickClock();
$('#nm').textContent=U.nama;$('#tgl').value=fmtDate(nowWIB().date);
const FAS=[{id:'meja',nama:'Meja'},{id:'kursi',nama:'Kursi'},...EQUIPMENT.map(e=>({id:e.id,nama:e.name||e.nama})),{id:'ac',nama:'AC / Kipas Angin'},{id:'wifi',nama:'Akses Internet / Wi-Fi'},{id:'konsumsi',nama:'Konsumsi (Snack / Makan)'}];
=======
const U=Auth.guard('pemohon');header();tickClock();
$('#nm').textContent=U.nama;$('#tgl').value=fmtDate(nowWIB().date);

const FAS=[{id:'meja',nama:'Meja'},{id:'kursi',nama:'Kursi'},...EQUIPMENT,{id:'ac',nama:'AC / Kipas Angin'},{id:'wifi',nama:'Akses Internet / Wi-Fi'},{id:'konsumsi',nama:'Konsumsi (Snack / Makan)'}];
let selectedFasLainnya = [];
>>>>>>> 0b8c15b75263d3bf8ceb4064e1d313358c8fcab5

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

<<<<<<< HEAD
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
=======
function findUnitByKeyword(text) {
  const s = String(text || '').toLowerCase().trim();
  if (!s) return null;
  const exact = DAFTAR_UNIT_KEPALA.find(
    (d) => d.unitValue.toLowerCase() === s || d.label.toLowerCase() === s
  );
  if (exact) return exact;

  for (const item of DAFTAR_UNIT_KEPALA) {
    if (Array.isArray(item.keywords) && item.keywords.some((kw) => s.includes(kw))) {
      return item;
    }
  }

  return DAFTAR_UNIT_KEPALA.find(
    (d) => d.label.toLowerCase().includes(s) || s.includes(d.unitValue.toLowerCase())
  ) || null;
}

function detectTargetAtasan({ unitText, judulText, ruangObj, fasList }) {
  const judulNorm = String(judulText || '').toLowerCase().trim();
  const ruangNama = String((ruangObj && (ruangObj.name || ruangObj.nama)) || '').toLowerCase();
  const fasNames = Array.isArray(fasList) ? fasList.map((f) => String(f.nama || '').toLowerCase()).join(' ') : '';
  const combinedBarangKegiatan = `${judulNorm} ${ruangNama} ${fasNames}`.trim();

  if (judulNorm) {
    const byJudul = findUnitByKeyword(judulNorm);
    if (byJudul) return byJudul;
  }

  if (/himatrpl|lab komputer|jarkom/.test(ruangNama)) {
    return DAFTAR_UNIT_KEPALA.find((d) => d.usernameAtasan === 'kaprodi_trpl');
  }
  if (/himatphp/.test(ruangNama)) {
    return DAFTAR_UNIT_KEPALA.find((d) => d.usernameAtasan === 'kaprodi_phpks');
  }
  if (/himatptp/.test(ruangNama)) {
    return DAFTAR_UNIT_KEPALA.find((d) => d.usernameAtasan === 'kaprodi_tptp');
  }
  if (/lab dasar|lab fisika|lab kimia|lab biologi 2\.6/.test(ruangNama)) {
    return DAFTAR_UNIT_KEPALA.find((d) => d.usernameAtasan === 'labdasar');
  }
  if (/kultur jaringan|metrologi|baktery|biorektor|mikrologi|lab terapan/.test(ruangNama)) {
    return DAFTAR_UNIT_KEPALA.find((d) => d.usernameAtasan === 'labterapan');
  }
  if (/workshop|bengkel/.test(ruangNama) || /bor tanah|power drill|gergaji mesin|drilling machine|mist blower|bor duduk|bor tangan|gerinda|mesin las|trafo las/.test(fasNames)) {
    return DAFTAR_UNIT_KEPALA.find((d) => d.usernameAtasan === 'workshop');
  }
  if (/kebun/.test(ruangNama) || /egrek|dodos|tojok|gancu|kaca mata panen|angkong|cangkul|arit|kenapsack/.test(fasNames)) {
    return DAFTAR_UNIT_KEPALA.find((d) => d.usernameAtasan === 'kebunpercobaan');
  }
  if (/perpustakaan/.test(ruangNama)) {
    return DAFTAR_UNIT_KEPALA.find((d) => d.usernameAtasan === 'perpustakaan');
  }
  if (/sekertaris rektorat|direktur/.test(ruangNama)) {
    return DAFTAR_UNIT_KEPALA.find((d) => d.usernameAtasan === 'sekdir');
  }

  if (unitText) {
    const byUnit = findUnitByKeyword(unitText);
    if (byUnit) return byUnit;
  }

  if (combinedBarangKegiatan) {
    return findUnitByKeyword(combinedBarangKegiatan);
  }
  return null;
}

function getCurrentFormRouting() {
  const unitVal = ($('#unit')?.value || '').trim();
  const judulVal = ($('#judul')?.value || '').trim();
  const ruangId = +($('#ruang')?.value || 0);
  const ruangObj = ROOMS.find((x) => +x.id === ruangId) || null;
  const fasList = FAS
    .map((f) => ({ id: f.id, nama: f.name || f.nama, jumlah: +($(`#f_${f.id}`)?.value || 0) }))
    .filter((f) => f.jumlah > 0);
  selectedFasLainnya.forEach((item) => {
    if (item.jumlah > 0) fasList.push({ id: item.id || 'lainnya', nama: item.nama, jumlah: item.jumlah });
  });
  const fasLain = ($('#fasLainnya')?.value || '').trim();
  const fasLainQty = Math.max(1, +($('#fasLainnyaQty')?.value || 1));
  if (fasLain && !selectedFasLainnya.some(x => x.nama === fasLain)) {
    const opt = $('#fasLainnya')?.options[$('#fasLainnya').selectedIndex];
    fasList.push({ id: opt?.dataset?.id || 'lainnya', nama: fasLain, jumlah: fasLainQty });
  }

  return detectTargetAtasan({
    unitText: unitVal,
    judulText: judulVal,
    ruangObj,
    fasList
  });
}

function refreshAtasanTagPreview() {
  const select = document.getElementById('unit');
  if (!select) return;
  let tagBox = document.getElementById('infoKepalaUnit');
  if (!tagBox) {
    tagBox = document.createElement('div');
    tagBox.id = 'infoKepalaUnit';
    tagBox.style.cssText = 'margin-top:6px;font-size:12px;color:#334155;';
    select.insertAdjacentElement('afterend', tagBox);
  }

  const chosen = getCurrentFormRouting();
  window.__ATASAN_TERPILIH_UNIT = chosen || null;

  if (!chosen) {
    tagBox.innerHTML = '';
    return;
  }

  tagBox.innerHTML =
    `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:2px;">` +
    `<span style="display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;background:#eff6ff;color:#1d4ed8;font-weight:600;">` +
    `${chosen.tagRole || 'Atasan'}: ${chosen.kepalaNama}` +
    `</span>` +
    `</div>`;
}

function upgradeUnitField() {
  const oldEl = document.getElementById('unit');
  if (!oldEl) return;

  let select = oldEl;
  if (oldEl.tagName !== 'SELECT') {
    select = document.createElement('select');
    select.id = 'unit';
    select.name = oldEl.name || 'unit';
    select.required = oldEl.required;
    select.className = oldEl.className || '';
    oldEl.replaceWith(select);
  }

  if (!select.options.length) {
    const ph = document.createElement('option');
    ph.value = '';
    ph.textContent = '-- Pilih Unit / Prodi / Bagian --';
    select.appendChild(ph);

    DAFTAR_UNIT_KEPALA.forEach((item) => {
      const opt = document.createElement('option');
      opt.value = item.unitValue;
      opt.textContent = item.label;
      select.appendChild(opt);
    });
  }

  if (!select.__boundUnitChange) {
    select.addEventListener('change', (ev) => {
      if (ev.isTrusted) select.dataset.manualPicked = '1';
      refreshAtasanTagPreview();
    });
    select.__boundUnitChange = true;
  }
  refreshAtasanTagPreview();
}

upgradeUnitField();

const judulEl = $('#judul');
if (judulEl && !judulEl.__boundAutoUnit) {
  judulEl.addEventListener('input', () => {
    const unitEl = $('#unit');
    const byJudul = findUnitByKeyword(judulEl.value);
    if (unitEl && byJudul && unitEl.dataset.manualPicked !== '1') {
      unitEl.value = byJudul.unitValue;
    }
    refreshAtasanTagPreview();
  });
  judulEl.__boundAutoUnit = true;
}

function fill(){
  $('#nama').value=U.nama;
  $('#nid').value=U.nid||'';
  $('#jab').value=U.jab||'';
  $('#hp').value=U.hp||'';
  $('#email').value=U.email||'';

  upgradeUnitField();
  const unitEl = $('#unit');
  if (unitEl) {
    delete unitEl.dataset.manualPicked;
    if (U.unit) {
      const matched = findUnitByKeyword(U.unit);
      unitEl.value = matched ? matched.unitValue : '';
    }
    refreshAtasanTagPreview();
  }
}
fill();
>>>>>>> 0b8c15b75263d3bf8ceb4064e1d313358c8fcab5

const JENIS=['Perkuliahan / KBM','Ujian (UTS/UAS/Sidang)','Rapat / Meeting Internal','Seminar / Workshop / Pelatihan','Kegiatan Kemahasiswaan / UKM','Tamu / Kunjungan Eksternal','Lainnya'];
$('#jenisK').innerHTML=JENIS.map(j=>`<label><input type="checkbox" value="${j}"> ${j}</label>`).join('');
const minDate=workdaysFromToday(2);$('#tanggalAwal').min=minDate;$('#tanggalAkhir').min=minDate;
<<<<<<< HEAD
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
=======
$('#tanggalAwal').addEventListener('change',()=>{if($('#tanggalAwal').value){$('#tanggalAkhir').min=$('#tanggalAwal').value;if(!$('#tanggalAkhir').value||$('#tanggalAkhir').value<$('#tanggalAwal').value)$('#tanggalAkhir').value=$('#tanggalAwal').value}check()});
$('#fas').innerHTML=FAS.map(f=>`<div><label for="f_${f.id}">${f.name||f.nama} <small style="font-weight:500;color:var(--mute)">(Jumlah item)</small></label><input type="number" min="0" value="0" id="f_${f.id}" data-f="${f.id}" placeholder="0 item"></div>`).join('');

// Sinkronisasi stok real-time dari data.js (EQUIPMENT + INVENTARIS_CWE) tanpa menampilkan teks "Tersedia" di label
function syncStokInventarisForm() {
  if (typeof getEquipmentWithStock !== 'function' || typeof getAllEquipmentPool !== 'function') return;

  const pool = getEquipmentWithStock(getAllEquipmentPool());
  if (!pool.length) return;

  // Pastikan tidak ada label teks stok yang ditampilkan
  document.querySelectorAll('#fas .stok-info').forEach((el) => el.remove());

  // 1. Isi / perbarui dropdown #fasLainnya dengan daftar barang dari INVENTARIS_CWE (tanpa teks tersedia)
  const selLain = document.getElementById('fasLainnya');
  if (selLain) {
    const prevVal = selLain.value;
    const extraOnly = pool.filter((item) => !EQUIPMENT.some((eq) => eq.id === item.id));
    selLain.innerHTML = '<option value="">-- Pilih alat / barang inventaris --</option>' +
      extraOnly.map((item) => (
        `<option value="${item.name}" data-id="${item.id}" data-stok="${item.tersedia}" ${item.tersedia <= 0 ? 'disabled' : ''}>` +
        `${item.kategori ? `[${item.kategori}] ` : ''}${item.name}` +
        `</option>`
      )).join('');
    if (prevVal && [...selLain.options].some((o) => o.value === prevVal && !o.disabled)) {
      selLain.value = prevVal;
    }
  }

  // 2. Atur batas maksimal input fasilitas utama (#f_proyektor, #f_laptop, dll.) tanpa teks label tersedia
  pool.forEach((item) => {
    const inp = document.getElementById(`f_${item.id}`);
    if (!inp) return;

    inp.max = String(item.tersedia);
    if (Number(inp.value || 0) > item.tersedia) {
      inp.value = String(item.tersedia);
    }

    if (!inp.__boundStokGuard) {
      inp.addEventListener('input', () => {
        const latest = getEquipmentWithStock([item])[0] || item;
        const maxTersedia = Number(latest.tersedia || 0);
        const val = Math.max(0, Number(inp.value || 0));
        if (val > maxTersedia) {
          inp.value = String(maxTersedia);
          toast(`Maksimal ${item.name} saat ini: ${maxTersedia} unit.`);
        }
      });
      inp.__boundStokGuard = true;
    }
  });
}

syncStokInventarisForm();
window.addEventListener('storage', syncStokInventarisForm);

function renderFasLainnyaList() {
  const wrap = $('#fasLainnyaList');
  if (!wrap) return;
  if (!selectedFasLainnya.length) {
    wrap.innerHTML = '';
    return;
  }
  wrap.innerHTML = selectedFasLainnya.map((item, idx) => `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--bg);">
      <div>
        <div style="font-weight:700;font-size:14px;">${item.nama}</div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;">
        <span style="font-size:12px;font-weight:600;color:var(--mute);">Jumlah item:</span>
        <button type="button" class="btn ghost" data-lain-dec="${idx}" style="padding:4px 10px;">-</button>
        <input type="number" min="1" max="${item.stok}" value="${item.jumlah}" data-lain-qty="${idx}" style="width:72px;text-align:center;padding:5px 6px;">
        <button type="button" class="btn ghost" data-lain-inc="${idx}" style="padding:4px 10px;">+</button>
        <button type="button" class="btn bad" data-lain-del="${idx}" style="padding:4px 10px;">Hapus</button>
      </div>
    </div>
  `).join('');

  wrap.querySelectorAll('[data-lain-dec]').forEach(btn => {
    btn.onclick = () => {
      const i = +btn.dataset.lainDec;
      if (selectedFasLainnya[i].jumlah > 1) selectedFasLainnya[i].jumlah--;
      renderFasLainnyaList();
      refreshAtasanTagPreview();
    };
  });
  wrap.querySelectorAll('[data-lain-inc]').forEach(btn => {
    btn.onclick = () => {
      const i = +btn.dataset.lainInc;
      if (selectedFasLainnya[i].jumlah < selectedFasLainnya[i].stok) {
        selectedFasLainnya[i].jumlah++;
      } else {
        toast(`Maksimal stok ${selectedFasLainnya[i].nama} adalah ${selectedFasLainnya[i].stok} unit.`);
      }
      renderFasLainnyaList();
      refreshAtasanTagPreview();
    };
  });
  wrap.querySelectorAll('[data-lain-qty]').forEach(inp => {
    inp.oninput = () => {
      const i = +inp.dataset.lainQty;
      let val = Math.max(1, +inp.value || 1);
      if (val > selectedFasLainnya[i].stok) {
        val = selectedFasLainnya[i].stok;
        toast(`Maksimal stok ${selectedFasLainnya[i].nama} adalah ${selectedFasLainnya[i].stok} unit.`);
      }
      selectedFasLainnya[i].jumlah = val;
      refreshAtasanTagPreview();
    };
  });
  wrap.querySelectorAll('[data-lain-del]').forEach(btn => {
    btn.onclick = () => {
      const i = +btn.dataset.lainDel;
      selectedFasLainnya.splice(i, 1);
      renderFasLainnyaList();
      refreshAtasanTagPreview();
    };
  });
}

function tambahItemLainnya() {
  const sel = $('#fasLainnya');
  const qtyEl = $('#fasLainnyaQty');
  if (!sel) return;
  const nama = (sel.value || '').trim();
  if (!nama) {
    toast('Pilih alat / barang lainnya terlebih dahulu.');
    return;
  }
  const opt = sel.options[sel.selectedIndex];
  const itemId = opt?.dataset?.id || 'lainnya';
  const stok = +(opt?.dataset?.stok ?? 999);
  if (stok <= 0) {
    toast(`Stok ${nama} sedang habis.`);
    return;
  }
  const reqQty = Math.max(1, +(qtyEl?.value || 1));

  const ex = selectedFasLainnya.find(x => x.nama === nama);
  if (ex) {
    ex.jumlah = Math.min(stok, ex.jumlah + reqQty);
  } else {
    selectedFasLainnya.push({ id: itemId, nama, stok, jumlah: Math.min(stok, reqQty) });
  }
  if (reqQty > stok) {
    toast(`Jumlah disesuaikan ke stok maksimal (${stok} unit).`);
  }
  sel.value = '';
  if (qtyEl) { qtyEl.value = 1; qtyEl.removeAttribute('max'); }
  renderFasLainnyaList();
  refreshAtasanTagPreview();
}

function roomOpts(){
  const ruangEl = $('#ruang');
  const gedungEl = $('#gedung');
  const jenisEl = $('#jenisR');
  if (!ruangEl || !gedungEl || !jenisEl) return;

  const g = gedungEl.value;
  const j = jenisEl.value;

  ruangEl.innerHTML = ROOMS.filter(r=>{
    if(g && r.gedung!==g) return false;
    if(!j) return true;
    if(r.jenis) return String(r.jenis).toLowerCase()===String(j).toLowerCase();
    return j==='Lainnya'
      ? !/kelas|rapat|lab|auditorium|lapangan|terbuka/i.test(r.name)
      : new RegExp(j,'i').test(r.name);
  }).map(r=>{
    const labelRuang=(r.gedung==='Prasarana'||String(r.jenis).toLowerCase()==='ruangan terbuka'||/lapangan|terbuka/i.test(r.name))?'Lapangan Sarana':r.name;
    return `<option value="${r.id}">${labelRuang} (${r.seats} kursi)</option>`;
  }).join('')||'<option value="">Tidak ada ruang</option>';
  check();
  refreshAtasanTagPreview();
}

function check(){
  const ruangEl=$('#ruang'),t1El=$('#tanggalAwal'),t2El=$('#tanggalAkhir'),mEl=$('#mulai'),sEl=$('#selesai'),i=$('#info');
  if(!ruangEl||!t1El||!mEl||!sEl||!i)return;
  const id=+ruangEl.value,t1=t1El.value,t2=(t2El&&t2El.value)||t1,m=mEl.value,s=sEl.value;
  if(!id||!t1||!m||!s){i.hidden=true;return;}
  if(t2<t1){i.hidden=false;i.className='alert bad';i.textContent='Tanggal akhir peminjaman tidak boleh sebelum tanggal awal.';return;}
  if(s<=m){i.hidden=false;i.className='alert bad';i.textContent='Jam selesai harus setelah jam mulai.';return;}
  const c=roomConflicts(id,t1,t2,m,s);
  if(c.length){i.hidden=false;i.className='alert bad';i.textContent=`Ruang bentrok dengan jadwal "${c[0].kegiatan.judul}" (${c[0].ruang.mulai}–${c[0].ruang.selesai}).`;}
  else{i.hidden=false;i.className='alert ok';i.textContent='Ruang tersedia pada rentang tanggal & waktu ini. Kebutuhan fasilitas akan dicek stoknya oleh GA.';}
}

function syncGedungDanJenis(fromGedung = false) {
  const gEl = $('#gedung');
  const jEl = $('#jenisR');
  if (!gEl || !jEl) return;

  const g = gEl.value;

  if (fromGedung) {
    if (g === 'Prasarana') {
      jEl.value = 'Ruangan Terbuka';
    } else if (jEl.value === 'Ruangan Terbuka') {
      jEl.value = '';
    }
  }

  roomOpts();
}

['ruang','tanggalAwal','tanggalAkhir','mulai','selesai'].forEach(id=>{
  const el=$('#'+id);
  if(el) el.onchange=()=>{ check(); refreshAtasanTagPreview(); };
});
if($('#fasLainnya')) {
  $('#fasLainnya').onchange = function() {
    const opt = this.options[this.selectedIndex];
    const stok = +(opt?.dataset?.stok || 0);
    const qtyEl = $('#fasLainnyaQty');
    if (qtyEl) {
      qtyEl.value = 1;
      if (stok > 0) qtyEl.max = stok;
      else qtyEl.removeAttribute('max');
    }
    refreshAtasanTagPreview();
  };
}
if($('#btnTambahLainnya')) $('#btnTambahLainnya').onclick = tambahItemLainnya;
$$('#fas input').forEach(inp => inp.addEventListener('input', refreshAtasanTagPreview));

$('#gedung').onchange = () => syncGedungDanJenis(true);
$('#jenisR').onchange = () => syncGedungDanJenis(false);
syncGedungDanJenis(false);

(function rapikanGridTanggalJam() {
  const pasangan = [
    ['tanggalAwal', 'tanggalAkhir'],
    ['mulai', 'selesai'],
    ['sifat', 'jadwal'],
    ['fasTglAwal', 'fasTglAkhir'],
    ['fasMulai', 'fasSelesai']
  ];

  pasangan.forEach(([id1, id2]) => {
    const el1 = document.getElementById(id1);
    const el2 = document.getElementById(id2);
    if (!el1 || !el2) return;

    const box1 = el1.closest('div');
    const box2 = el2.closest('div');
    if (!box1 || !box2) return;

    let row = box1.parentElement;
    if (!row || !row.contains(box2)) return;

    const gridCols = getComputedStyle(row).gridTemplateColumns;
    const isThreeCol = gridCols && gridCols.split(' ').filter(Boolean).length >= 3;

    if (isThreeCol) {
      const pairWrap = document.createElement('div');
      pairWrap.style.cssText = 'grid-column: 1 / -1; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 18px; width: 100%;';
      row.insertBefore(pairWrap, box1);
      pairWrap.appendChild(box1);
      pairWrap.appendChild(box2);
      row = pairWrap;
    } else {
      row.style.display = 'grid';
      row.style.gridTemplateColumns = 'repeat(2, minmax(0, 1fr))';
      row.style.gap = '14px 18px';
      row.style.width = '100%';
    }

    [box1, box2].forEach((box) => {
      box.style.gridColumn = 'auto';
      box.style.gridRow = 'auto';
      box.style.width = '100%';
      box.style.minWidth = '0';
      const lbl = box.querySelector('label');
      if (lbl) {
        lbl.style.display = 'block';
        lbl.style.width = '100%';
      }
    });

    [el1, el2].forEach((inp) => {
      inp.style.width = '100%';
      inp.style.maxWidth = 'none';
      inp.style.boxSizing = 'border-box';
    });
  });
})();

function gate(){const on=isOnline();$('#offline').hidden=on;$('#kirim').disabled=!on}
document.addEventListener('tick',gate);gate();
$('#form').addEventListener('submit',e=>{
  e.preventDefault();
  if(!isOnline())return toast('Pengajuan offline. Coba lagi pukul 08:00-17:00 WIB.');
  try{
    const g=sel=>($(sel)?.value||'').trim();
    const jenisChecked=[...document.querySelectorAll('#jenisK input:checked')].map(x=>x.value);
    const fasList=FAS.map(f=>({id:f.id,nama:f.name||f.nama,jumlah:+($(`#f_${f.id}`)?.value||0)})).filter(f=>f.jumlah>0);
    selectedFasLainnya.forEach(item => {
      if (item.jumlah > 0) {
        fasList.push({ id: item.id || 'lainnya', nama: item.nama, jumlah: item.jumlah });
      }
    });
    const fasLain = g('#fasLainnya');
    const fasLainQty = Math.max(1, +($('#fasLainnyaQty')?.value || 1));
    if (fasLain && !selectedFasLainnya.some(x => x.nama === fasLain)) {
      const opt = $('#fasLainnya')?.options[$('#fasLainnya').selectedIndex];
      fasList.push({ id: opt?.dataset?.id || 'lainnya', nama: fasLain, jumlah: fasLainQty });
    }
    const rObj=ROOMS.find(x=>+x.id===+$('#ruang')?.value)||{};
    const namaRuangTampil=(rObj.gedung==='Prasarana'||String(rObj.jenis||'').toLowerCase()==='ruangan terbuka'||/lapangan|terbuka/i.test(rObj.name||''))
      ? 'Lapangan Sarana'
      : (rObj.name||rObj.nama||g('#ruang'));

    const chosenUnit = detectTargetAtasan({
      unitText: g('#unit'),
      judulText: g('#judul'),
      ruangObj: rObj,
      fasList
    });

    const payload = {
      status:'menunggu_pj',
      pemohon:{username:U.u,nama:g('#nama'),nid:g('#nid'),unit:g('#unit'),jab:g('#jab'),hp:g('#hp'),email:g('#email')},
      kegiatan:{judul:g('#judul'),jenis:jenisChecked,peserta:+g('#peserta'),pjk:g('#pjk')},
      ruang:{
        roomId:rObj.id||+$('#ruang')?.value||'',
        nama:namaRuangTampil,
        gedung:rObj.gedung||g('#gedung'),
        tanggal:g('#tanggalAwal'),
        tanggalAwal:g('#tanggalAwal'),
        tanggalAkhir:g('#tanggalAkhir')||g('#tanggalAwal'),
        mulai:g('#mulai'),
        selesai:g('#selesai'),
        sifat:g('#sifat'),
        jadwal:g('#jadwal')
      },
      fasilitas:fasList,
      fasilitasJadwal:{
        tanggalAwal:g('#fasTglAwal'),
        tanggalAkhir:g('#fasTglAkhir'),
        mulai:g('#fasMulai'),
        selesai:g('#fasSelesai')
      }
    };

    if (chosenUnit) {
      payload.delegasiAtasan = {
        namaAtasan: chosenUnit.kepalaNama,
        jabatanAtasan: chosenUnit.jabatanKepala,
        usernameAtasan: chosenUnit.usernameAtasan,
        tag: chosenUnit.tagRole || 'Atasan',
        eskalasiKe: chosenUnit.eskalasiKe || null
      };
      payload.pj = {
        username: chosenUnit.usernameAtasan,
        nama: chosenUnit.kepalaNama,
        jabatan: chosenUnit.jabatanKepala
      };
    }

    Store.add(payload);
    const notifMsg = chosenUnit
      ? (chosenUnit.eskalasiKe
          ? `Pengajuan terkirim ke ${chosenUnit.kepalaNama} (${chosenUnit.tagRole}). Setelah ACC akan diteruskan ke ${chosenUnit.eskalasiKe.nama} lalu ke GA.`
          : `Pengajuan terkirim ke ${chosenUnit.kepalaNama} (${chosenUnit.jabatanKepala}). Setelah ACC langsung diteruskan ke GA.`)
      : 'Pengajuan terkirim ke Atasan.';
    toast(notifMsg);
    e.target.reset();
    selectedFasLainnya = [];
    renderFasLainnyaList();
    syncStokInventarisForm();
    if(typeof fill==='function')fill();
    syncGedungDanJenis(false);
    show('riwayat');
  }catch(err){
    console.error(err);
    toast('Gagal mengirim pengajuan: '+(err.message||err));
  }
});

let fStat='all';
function riwayat(){
 const all=Store.all().filter(b=>b.pemohon.username===U.u);
 const l=all.filter(b=>{
  if(fStat==='pending')return ['menunggu_pj','menunggu_ga'].includes(b.status);
  if(fStat==='ditolak')return ['ditolak_pj','ditolak_ga'].includes(b.status);
  if(fStat==='disetujui')return b.status==='disetujui';
  return true;
 });
 const cAll=all.length,
       cPend=all.filter(b=>['menunggu_pj','menunggu_ga'].includes(b.status)).length,
       cTolak=all.filter(b=>['ditolak_pj','ditolak_ga'].includes(b.status)).length,
       cSetuju=all.filter(b=>b.status==='disetujui').length;
 const nav=`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px">
  <button type="button" class="btn ${fStat==='all'?'or':'ghost'}" data-fs="all">Semua (${cAll})</button>
  <button type="button" class="btn ${fStat==='pending'?'or':'ghost'}" data-fs="pending">Pending (${cPend})</button>
  <button type="button" class="btn ${fStat==='ditolak'?'or':'ghost'}" data-fs="ditolak">Ditolak (${cTolak})</button>
  <button type="button" class="btn ${fStat==='disetujui'?'or':'ghost'}" data-fs="disetujui">Disetujui (${cSetuju})</button>
 </div>`;
 const body=l.length?l.map(b=>reqCard(b)).join(''):`<div class="card empty">Tidak ada pengajuan dengan status ini.</div>`;
 $('#riwayat').innerHTML=nav+body;
 $$('[data-fs]').forEach(btn=>btn.onclick=()=>{fStat=btn.dataset.fs;riwayat()});
}

function dash(){const m=Store.all().filter(b=>b.pemohon.username===U.u),t=nowWIB().date,n=s=>m.filter(b=>s.includes(b.status)).length;
 const up=m.filter(b=>b.status==='disetujui'&&b.ruang.tanggal>=t).sort((a,b)=>a.ruang.tanggal.localeCompare(b.ruang.tanggal));
 $('#dash').innerHTML=statCards([{n:m.length,l:'Total pengajuan',c:'hl'},{n:n(['menunggu_pj','menunggu_ga']),l:'Sedang diproses'},{n:n(['disetujui']),l:'Disetujui',c:'hl'},{n:n(['ditolak_pj','ditolak_ga']),l:'Ditolak'}])+
 `<div class="dgrid"><div class="card"><h3>Peminjaman Anda yang akan datang</h3>${miniTable(up,[['Kegiatan',b=>b.kegiatan.judul],['Ruang',b=>b.ruang.nama],['Waktu',b=>fmtDate(b.ruang.tanggal).replace(/^\w+, /,'')+'<br>'+b.ruang.mulai+'–'+b.ruang.selesai]],'Belum ada peminjaman yang disetujui. <a href="#" id="go2">Ajukan peminjaman pertama Anda</a>')}</div>
 <div class="card"><h3>Status pengajuan</h3>${barRows([{l:'Menunggu Atasan',n:n(['menunggu_pj']),col:'var(--gold)'},{l:'Menunggu GA',n:n(['menunggu_ga']),col:'var(--gold)'},{l:'Disetujui',n:n(['disetujui']),col:'var(--ok)'},{l:'Ditolak',n:n(['ditolak_pj','ditolak_ga']),col:'var(--bad)'}])}
 <p style="color:var(--mute);font-size:13px">Pengajuan dibuka 08:00–17:00 WIB.</p><button class="btn or" id="go">Buat pengajuan baru</button></div></div>`;$('#go').onclick=()=>show('form');$('#go2')&&($('#go2').onclick=e=>{e.preventDefault();show('form')})}
function show(t){$$('.tabs button').forEach(x=>x.classList.toggle('on',x.dataset.t===t));$('#dash').hidden=t!=='dash';$('#form').hidden=t!=='form';$('#riwayat').hidden=t!=='riwayat';if(t==='riwayat')riwayat();if(t==='dash')dash();if(t==='form')syncStokInventarisForm()}
tabs(show);show('dash');

(function attachPerCardDownloadDisetujui() {
  function isApprovedRow(b) {
    const s = String((b && b.status) || '').toLowerCase().trim();
    return s === 'disetujui' || s === 'disetujui_ga' || s === 'acc_ga' || s === 'acc_atasan' || s === 'menunggu_ga'
      || s.includes('disetujui') || s.includes('acc');
  }

  function fmtTgl(v) {
    if (!v) return '-';
    if (typeof fmtDate === 'function') {
      try {
        const r = fmtDate(v);
        if (r && !String(r).toLowerCase().includes('invalid')) return String(r);
      } catch (_) {}
    }
    const d = new Date(String(v));
    if (!Number.isNaN(d.getTime())) {
      return d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    }
    return String(v);
  }

  function escHtml(v) {
    return String(v ?? '-')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderKartuPdf(item) {
    const r = (item && item.ruang) || {};
    const k = (item && item.kegiatan) || {};
    const p = (item && item.pemohon) || {};
    const kode = (item && (item.id || item.kode || item.nomor)) || 'PJM-FORM';
    const versi = (item && item.versi) || '01';
    const tglBerlaku = (item && item.tglBerlaku) || '18 Mei 2026';
    const tglAjuan = fmtTgl((item && (item.tanggalPengajuan || item.tglPengajuan || item.dibuat)) || new Date().toISOString().slice(0, 10));

    const t1 = r.tanggalAwal || r.tanggal || '';
    const t2 = r.tanggalAkhir || t1;
    const tglPinjam = !t1 ? '-' : (t1 === t2 ? fmtTgl(t1) : `${fmtTgl(t1)} s/d ${fmtTgl(t2)}`);
    const jamPinjam = (r.mulai || r.selesai) ? `${r.mulai || '-'} - ${r.selesai || '-'} WIB` : '-';
    const jenisKeg = Array.isArray(k.jenis) && k.jenis.length ? k.jenis.join(', ') : (k.jenis || '-');
    const fasText = Array.isArray(item && item.fasilitas) && item.fasilitas.length
      ? item.fasilitas.filter(f => f && f.nama && Number(f.jumlah ?? 1) > 0)
          .map(f => `${f.nama} (x${Number(f.jumlah ?? 1)})`).join(', ') || '-'
      : '-';

    const st = String((item && item.status) || '').toLowerCase();
    const atasanNama = (item && item.delegasiAtasan && item.delegasiAtasan.namaAtasan)
      ? `${item.delegasiAtasan.namaAtasan} (${item.delegasiAtasan.tag || 'Atasan'})`
      : ((item && item.pj && item.pj.nama) ? item.pj.nama : 'Atasan');
    const gaNama = (item && item.ga && item.ga.nama) ? item.ga.nama : 'General Affair';
    const gaText = ['disetujui', 'disetujui_ga', 'acc_ga'].includes(st)
      ? `DISETUJUI / ACC (${gaNama})`
      : 'MENUNGGU / PROSES ACC GA';

    const domLogo = document.querySelector('#form img[src*="logo"]') || document.querySelector('img[src*="logo"]');
    const logoSrc = (domLogo && domLogo.src) ? domLogo.src : '../assets/img/logo.png';

    return `
      <section class="sheet">
        <div class="kop">
          <div class="kop-logo"><img src="${escHtml(logoSrc)}" alt="Logo CWE"></div>
          <div class="kop-title">
            <div class="judul">FORMULIR PENGGUNAAN RUANG</div>
            <div class="sub">(Ruang Kelas / Ruang Meeting / Auditorium)</div>
          </div>
          <table class="kop-meta">
            <tr><td>Kode / No.</td><td>${escHtml(kode)}</td></tr>
            <tr><td>Versi / Revisi</td><td>${escHtml(versi)}</td></tr>
            <tr><td>Tgl. Berlaku</td><td>${escHtml(tglBerlaku)}</td></tr>
          </table>
        </div>
        <div class="sec">A. Data pemohon</div>
        <div class="grid2">
          <div class="box"><div class="lbl">Tanggal pengajuan</div><div class="val">${escHtml(tglAjuan)}</div></div>
          <div class="box"><div class="lbl">Nama pemohon</div><div class="val">${escHtml(p.nama || '-')}</div></div>
          <div class="box"><div class="lbl">NIDN / NIP / NIM</div><div class="val">${escHtml(p.nid || '-')}</div></div>
          <div class="box"><div class="lbl">Unit / Prodi / Bagian</div><div class="val">${escHtml(p.unit || '-')}</div></div>
          <div class="box"><div class="lbl">Jabatan</div><div class="val">${escHtml(p.jab || '-')}</div></div>
          <div class="box"><div class="lbl">No. HP / WA</div><div class="val">${escHtml(p.hp || '-')}</div></div>
          <div class="box span2"><div class="lbl">Email</div><div class="val">${escHtml(p.email || '-')}</div></div>
        </div>
        <div class="sec">B. Data kegiatan</div>
        <div class="grid2">
          <div class="box span2"><div class="lbl">Nama / judul kegiatan</div><div class="val">${escHtml(k.judul || '-')}</div></div>
          <div class="box span2"><div class="lbl">Jenis kegiatan</div><div class="val">${escHtml(jenisKeg)}</div></div>
          <div class="box"><div class="lbl">Jumlah peserta</div><div class="val">${escHtml(k.peserta ? `${k.peserta} orang` : '-')}</div></div>
          <div class="box"><div class="lbl">Penanggung jawab kegiatan</div><div class="val">${escHtml(k.pjk || '-')}</div></div>
        </div>
        <div class="sec">C. Detail peminjaman ruang &amp; barang yang dipinjam</div>
        <div class="grid3">
          <div class="box"><div class="lbl">Gedung</div><div class="val">${escHtml(r.gedung || '-')}</div></div>
          <div class="box"><div class="lbl">Ruang yang dipinjam</div><div class="val">${escHtml(r.nama || '-')}</div></div>
          <div class="box"><div class="lbl">Tanggal &amp; Jam</div><div class="val">${escHtml(`${tglPinjam} (${jamPinjam})`)}</div></div>
          <div class="box span3"><div class="lbl">Fasilitas / barang yang dipinjam</div><div class="val">${escHtml(fasText)}</div></div>
        </div>
        <div class="sec">D. Status persetujuan (ACC Atasan &amp; GA)</div>
        <div class="grid2">
          <div class="box"><div class="lbl">ACC Atasan</div><div class="val">${escHtml(`${atasanNama} — DISETUJUI (ACC)`)}</div></div>
          <div class="box"><div class="lbl">ACC General Affair</div><div class="val">${escHtml(gaText)}</div></div>
        </div>
      </section>`;
  }

  function bukaCetakSatuItem(item) {
    const win = window.open('', '_blank', 'width=920,height=720');
    if (!win) {
      alert('Izinkan pop-up browser agar jendela cetak/simpan PDF dapat terbuka.');
      return;
    }
    win.document.open();
    win.document.write(
      '<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Formulir Penggunaan Ruang</title>'
      + '<style>'
      + '@page{size:A4 portrait;margin:10mm}'
      + '*{box-sizing:border-box;font-family:"Plus Jakarta Sans",Arial,sans-serif}'
      + 'body{margin:0;background:#fff;color:#0f172a}'
      + '.sheet{padding:4px 0}'
      + '.kop{display:grid;grid-template-columns:82px 1fr 190px;border:1px solid #334155}'
      + '.kop-logo{display:flex;align-items:center;justify-content:center;padding:6px;border-right:1px solid #334155;background:#fff}'
      + '.kop-logo img{max-width:68px;max-height:54px;object-fit:contain}'
      + '.kop-title{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:8px;border-right:1px solid #334155;text-align:center}'
      + '.kop-title .judul{font-size:13px;font-weight:700}'
      + '.kop-title .sub{font-size:10px;font-style:italic;color:#475569;margin-top:3px}'
      + '.kop-meta{width:100%;border-collapse:collapse;font-size:10px}'
      + '.kop-meta td{border-bottom:1px solid #334155;padding:4px 7px}'
      + '.kop-meta tr:last-child td{border-bottom:none}'
      + '.kop-meta td:first-child{font-weight:700;background:#f8fafc;border-right:1px solid #334155;width:48%}'
      + '.sec{font-size:12px;font-weight:700;color:#1d4ed8;border-bottom:1.5px solid #cbd5e1;padding-bottom:3px;margin:12px 0 8px}'
      + '.grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px 12px}'
      + '.grid3{display:grid;grid-template-columns:1fr 1fr 1.2fr;gap:8px 12px}'
      + '.span2{grid-column:span 2}'
      + '.span3{grid-column:span 3}'
      + '.box .lbl{font-size:10px;font-weight:700;color:#334155;margin-bottom:3px}'
      + '.box .val{border:1px solid #cbd5e1;border-radius:6px;padding:6px 9px;font-size:11px;background:#fff;min-height:28px}'
      + '@media print{body{margin:0}}'
      + '</style></head><body>'
      + renderKartuPdf(item)
      + '<script>window.onload=function(){setTimeout(function(){window.print();},250);};<\/script>'
      + '</body></html>'
    );
    win.document.close();
  }

  function cariWadahKartu(box, kode) {
    if (!box || !kode) return null;
    const candidates = Array.from(box.querySelectorAll('div, article, section'));
    candidates.sort((a, b) => b.querySelectorAll('*').length - a.querySelectorAll('*').length);
    for (const el of candidates) {
      if (el === box) continue;
      const txt = el.textContent || '';
      if (txt.includes(kode) && (txt.includes('Disetujui') || txt.includes('ACC') || txt.includes('Pemohon') || txt.includes('Ruang'))) {
        if (el.offsetHeight >= 90 && el.offsetHeight <= 600) return el;
      }
    }
    return null;
  }

  function injectButtons() {
    const box = document.getElementById('riwayat');
    if (!box || typeof Store === 'undefined' || typeof Store.all !== 'function') return;
    const approved = Store.all().filter(isApprovedRow);
    if (!approved.length) return;

    approved.forEach((item) => {
      const kode = String((item && (item.id || item.kode || item.nomor)) || '').trim();
      if (!kode) return;
      const card = cariWadahKartu(box, kode);
      if (!card || card.querySelector(`.btn-dl-per-card[data-kode="${kode}"]`)) return;

      const wrap = document.createElement('div');
      wrap.style.cssText = 'display:flex;justify-content:flex-end;margin-top:10px;';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn ok btn-dl-per-card';
      btn.setAttribute('data-kode', kode);
      btn.textContent = 'Download';
      btn.addEventListener('click', (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        bukaCetakSatuItem(item);
      });

      wrap.appendChild(btn);
      card.appendChild(wrap);
    });
  }

  const origRiwayat = typeof window.riwayat === 'function' ? window.riwayat : null;
  if (origRiwayat) {
    window.riwayat = function () {
      const res = origRiwayat.apply(this, arguments);
      setTimeout(injectButtons, 0);
      return res;
    };
  }

  const observer = new MutationObserver(() => injectButtons());
  const target = document.getElementById('riwayat') || document.body;
  if (target) observer.observe(target, { childList: true, subtree: true });
  setTimeout(injectButtons, 200);
})();
>>>>>>> 0b8c15b75263d3bf8ceb4064e1d313358c8fcab5
