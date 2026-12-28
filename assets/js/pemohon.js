const U=Auth.guard('pemohon');if(!U)throw new Error('Belum masuk');header();tickClock();
if($('#nm'))$('#nm').textContent=U.nama;
if($('#tgl'))$('#tgl').value=fmtDate(nowWIB().date);

// Mapping kode barang dari Aset Gedung 1 (2027) & Aset Gedung 2 (2027)
const KODE_BARANG_ASET = {
  'meja': '1',
  'kursi': '2',
  'kursi acara': '2',
  'lemari arsip': '9',
  'speaker': '12',
  'sound system': '12',
  'stand mic': '12',
  'power': '12',
  'ac': '16',
  // --- Mapping tambahan (sesuaikan kode bila sudah ada kolom kode resmi di Excel) ---
  'kaca mata panen': '16',
  'kenapsack': '16',
  'bor duduk': '12',
  'bor tangan': '12',
  'gerinda': '12',
  'gerinda tangan': '12',
  'kunci set pasring': '12',
  'mph 4331 matsumoto bor tanah': '12',
  'mesin inpek rens': '12',
  'mesin las': '12',
  'obeng set': '12',
  'palu': '12',
  'palu godam': '12',
  'tasco mist blower md 160': '12',
  'tasco mist blower mtf 700': '12',
  'trafo las': '12'
};

function getKodeBarangAset(item) {
  const nama = String(item?.name || item?.nama || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();

  if (KODE_BARANG_ASET[nama]) return KODE_BARANG_ASET[nama];

  // Kecocokan berbasis kata utuh agar 'ac' tidak cocok ke 'kaca' / 'kenapsack'
  const words = nama.split(/[^a-z0-9]+/).filter(Boolean);
  const key = Object.keys(KODE_BARANG_ASET).find(k => {
    const kWords = k.split(/[^a-z0-9]+/).filter(Boolean);
    if (kWords.length === 1) return words.includes(kWords[0]);
    return (` ${nama} `).includes(` ${k} `);
  });
  if (key) return KODE_BARANG_ASET[key];

  if (item?.kode) return String(item.kode).trim();
  return String(item?.kode_barang || item?.kode || '').trim();
}

function formatLabelInventaris(item) {
  const kode = getKodeBarangAset(item);
  const nama = String(item?.name || item?.nama || 'ITEM').trim();
  return kode ? `${kode} — ${nama}` : nama;
}

const EQUIP_LIST = Array.isArray(window.EQUIPMENT) ? window.EQUIPMENT : (typeof EQUIPMENT !== 'undefined' ? EQUIPMENT : []);
const ROOMS_LIST = Array.isArray(window.ROOMS) ? window.ROOMS : (typeof ROOMS !== 'undefined' ? ROOMS : []);
const ALL_ITEMS_LIST = Array.isArray(window.ALL_ITEMS) ? window.ALL_ITEMS : (typeof ALL_ITEMS !== 'undefined' ? ALL_ITEMS : []);
const INV_LIST = Array.isArray(window.INVENTARIS_CWE) ? window.INVENTARIS_CWE : (typeof INVENTARIS_CWE !== 'undefined' ? INVENTARIS_CWE : []);

const FAS=[{id:'meja',nama:'Meja'},{id:'kursi',nama:'Kursi'},...EQUIP_LIST.map(e=>({id:e.id,nama:e.name||e.nama,kode_barang:getKodeBarangAset(e)})),{id:'ac',nama:'AC / Kipas Angin'},{id:'wifi',nama:'Akses Internet / Wi-Fi'},{id:'konsumsi',nama:'Konsumsi (Snack / Makan)'}];

// Mapping lengkap 28 Pimpinan Unit/Prodi dari Daftar_Nama_dan_Jabatan_Pimpinan_Unit_MPOMB.xlsx & Tabel Aturan Kegiatan (No 7 - 29)
// Alur persetujuan: Pemohon -> Atasan / Bagian / Kaprodi -> langsung otomatis ke GA.
const DAFTAR_UNIT_KEPALA = [
  { no: 29, label: 'D4 - Teknologi Rekayasa Perangkat Lunak', unitValue: 'D4 - Teknologi Rekayasa Perangkat Lunak', kepalaNama: 'Azhar Basyir Rantawi, S.T.P., M.Eng.', jabatanKepala: 'Kepala Program Studi D4 - Teknologi Rekayasa Perangkat Lunak', usernameAtasan: 'kaprodi_trpl', tagRole: 'Kaprodi', contohKegiatan: 'Kuliah/Praktikum coding, Workshop IT', keywords: ['trpl', 'rekayasa perangkat lunak', 'coding', 'workshop it', 'pemrograman', 'software'], eskalasiKe: null },
  { no: 25, label: 'D3 - Budidaya Perkebunan Kelapa Sawit', unitValue: 'D3 - Budidaya Perkebunan Kelapa Sawit', kepalaNama: 'Sylvia Madusari, S.Si., M.Si., Ph.D.', jabatanKepala: 'Kepala Program Studi D3 - Budidaya Perkebunan Kelapa Sawit', usernameAtasan: 'kaprodi_bpks', tagRole: 'Kaprodi', contohKegiatan: 'Kuliah/Praktikum budidaya sawit, Rapat prodi', keywords: ['bpks', 'budidaya perkebunan', 'budidaya sawit'], eskalasiKe: null },
  { no: 26, label: 'D3 - Manajemen Logistik', unitValue: 'D3 - Manajemen Logistik', kepalaNama: 'Ir. M. Hudori, S.T., M.T., I.P.M.', jabatanKepala: 'Kepala Program Studi D3 - Manajemen Logistik', usernameAtasan: 'kaprodi_ml', tagRole: 'Kaprodi', contohKegiatan: 'Kuliah logistik, Seminar logistik, Rapat prodi', keywords: ['manajemen logistik', 'kuliah logistik', 'seminar logistik'], eskalasiKe: null },
  { no: 27, label: 'D3 - Pengolahan Hasil Perkebunan Kelapa Sawit', unitValue: 'D3 - Pengolahan Hasil Perkebunan Kelapa Sawit', kepalaNama: 'Yudi Dermawan, S.T., M.M.', jabatanKepala: 'Kepala Program Studi D3 - Pengolahan Hasil Perkebunan Kelapa Sawit', usernameAtasan: 'kaprodi_phpks', tagRole: 'Kaprodi', contohKegiatan: 'Praktikum pengolahan sawit, Ujian praktik', keywords: ['phpks', 'pengolahan hasil', 'pengolahan sawit'], eskalasiKe: null },
  { no: 28, label: 'D4 - Teknologi Produksi Tanaman Perkebunan', unitValue: 'D4 - Teknologi Produksi Tanaman Perkebunan', kepalaNama: 'Halida Adistya Putri, S.P., M.Si.', jabatanKepala: 'Kepala Program Studi D4 - Teknologi Produksi Tanaman Perkebunan', usernameAtasan: 'kaprodi_tptp', tagRole: 'Kaprodi', contohKegiatan: 'Kuliah produksi tanaman, Praktikum kebun', keywords: ['tptp', 'produksi tanaman', 'praktikum kebun'], eskalasiKe: null },
  { no: 24, label: 'Ketua Jurusan', unitValue: 'Jurusan', kepalaNama: 'Yuliyanto, S.Si., M.Si.', jabatanKepala: 'Ketua Jurusan', usernameAtasan: 'kajur', tagRole: 'Ketua Jurusan', contohKegiatan: 'Rapat jurusan, Evaluasi kurikulum', keywords: ['rapat jurusan', 'evaluasi kurikulum', 'jurusan', 'kajur'], eskalasiKe: null },
  { no: 7, label: 'Pusat Penjaminan Mutu (PPM)', unitValue: 'PPM', kepalaNama: 'Iin Nuraeni, S.A.B.', jabatanKepala: 'Kepala Pusat Penjaminan Mutu (PPM)', usernameAtasan: 'ppm', tagRole: 'Kepala Unit', contohKegiatan: 'Rapat audit mutu, Sosialisasi akreditasi', keywords: ['audit mutu', 'sosialisasi akreditasi', 'akreditasi', 'penjaminan mutu', 'ppm'], eskalasiKe: null },
  { no: 8, label: 'Pusat Penelitian dan Pengabdian Kepada Masyarakat (PPPM)', unitValue: 'PPPM', kepalaNama: 'Sylvia Madusari, S.P., M.Si., Ph.D.', jabatanKepala: 'Kepala Pusat Penelitian dan Pengabdian Kepada Masyarakat (PPPM)', usernameAtasan: 'pppm', tagRole: 'Kepala Unit', contohKegiatan: 'Seminar hasil penelitian, Rapat pengabdian', keywords: ['hasil penelitian', 'rapat pengabdian', 'penelitian', 'pengabdian', 'pppm'], eskalasiKe: null },
  { no: 9, label: 'Laboratorium Dasar', unitValue: 'Laboratorium Dasar', kepalaNama: 'Asyhar Sururi Juniarwan, S.T., M.Eng.', jabatanKepala: 'Kepala Laboratorium Dasar', usernameAtasan: 'labdasar', tagRole: 'Kepala Unit', contohKegiatan: 'Praktikum mahasiswa, Pelatihan alat lab', keywords: ['pelatihan alat lab', 'laboratorium dasar', 'lab dasar'], eskalasiKe: null },
  { no: 10, label: 'Laboratorium Terapan', unitValue: 'Laboratorium Terapan', kepalaNama: 'Fransiska Natalia Purba, S.P., M.Si.', jabatanKepala: 'Kepala Laboratorium Terapan', usernameAtasan: 'labterapan', tagRole: 'Kepala Unit', contohKegiatan: 'Praktikum terapan, Uji coba alat', keywords: ['praktikum terapan', 'uji coba alat', 'laboratorium terapan', 'lab terapan'], eskalasiKe: null },
  { no: 11, label: 'Kebun Percobaan', unitValue: 'Kebun Percobaan', kepalaNama: 'Ebenezer Muaratama Sibarani, S.P., M.Si.', jabatanKepala: 'Kepala Kebun Percobaan', usernameAtasan: 'kebunpercobaan', tagRole: 'Kepala Unit', contohKegiatan: 'Rapat penelitian kebun, Pelatihan lapangan', keywords: ['penelitian kebun', 'pelatihan lapangan', 'kebun percobaan'], eskalasiKe: null },
  { no: 12, label: 'Workshop', unitValue: 'Workshop', kepalaNama: 'Yudi Dermawan, S.T., M.M.', jabatanKepala: 'Kepala Workshop', usernameAtasan: 'workshop', tagRole: 'Kepala Unit', contohKegiatan: 'Pelatihan bengkel, Praktik mahasiswa', keywords: ['pelatihan bengkel', 'bengkel', 'workshop'], eskalasiKe: null },
  { no: 13, label: 'Bagian Administrasi Akademik (BAA)', unitValue: 'BAA', kepalaNama: 'Sufiyanti, S.E., M.M.', jabatanKepala: 'Kepala Bagian Administrasi Akademik (BAA)', usernameAtasan: 'baa', tagRole: 'Kepala Bagian', contohKegiatan: 'Rapat akademik, Pengurusan wisuda', keywords: ['rapat akademik', 'pengurusan wisuda', 'administrasi akademik', 'baa'], eskalasiKe: null },
  { no: 14, label: 'Bagian Akuntansi dan Keuangan', unitValue: 'Akuntansi dan Keuangan', kepalaNama: 'Muqtasidah, S.E., M.Ak.', jabatanKepala: 'Kepala Bagian Akuntansi dan Keuangan', usernameAtasan: 'keuangan', tagRole: 'Kepala Bagian', contohKegiatan: 'Rapat anggaran, Laporan keuangan', keywords: ['rapat anggaran', 'laporan keuangan', 'anggaran', 'akuntansi', 'keuangan', 'rab'], eskalasiKe: null },
  { no: 15, label: 'Bagian Sumber Daya Manusia (SDM)', unitValue: 'SDM', kepalaNama: 'Isnainny, S.A.B., M.A.B.', jabatanKepala: 'Kepala Bagian Sumber Daya Manusia (SDM)', usernameAtasan: 'sdm', tagRole: 'Kepala Bagian', contohKegiatan: 'Rapat kepegawaian, Wawancara dosen baru', keywords: ['kepegawaian', 'wawancara dosen', 'sumber daya manusia', 'sdm'], eskalasiKe: null },
  { no: 16, label: 'Bagian Kemahasiswaan & Alumni', unitValue: 'Kemahasiswaan & Alumni', kepalaNama: 'Febrianto Edwin Kusuma, S.Psi.', jabatanKepala: 'Kepala Bagian Kemahasiswaan & Alumni', usernameAtasan: 'kemahasiswaan', tagRole: 'Kepala Bagian', contohKegiatan: 'Rapat UKM, Persiapan wisuda / reuni', keywords: ['rapat ukm', 'reuni', 'kemahasiswaan', 'alumni', 'ukm', 'hima', 'bem'], eskalasiKe: null },
  { no: 17, label: 'UPT Komputer', unitValue: 'UPT Komputer', kepalaNama: 'Mutiah Khairani, S.Kom.', jabatanKepala: 'Kepala UPT Komputer', usernameAtasan: 'uptkomputer', tagRole: 'Kepala UPT', contohKegiatan: 'Pelatihan komputer, Ujian berbasis komputer', keywords: ['pelatihan komputer', 'ujian berbasis komputer', 'cbt', 'upt komputer', 'jarkom'], eskalasiKe: null },
  { no: 18, label: 'UPT Perpustakaan', unitValue: 'UPT Perpustakaan', kepalaNama: 'Istiqomah, S.IP.', jabatanKepala: 'Kepala UPT Perpustakaan', usernameAtasan: 'perpustakaan', tagRole: 'Kepala UPT', contohKegiatan: 'Sosialisasi literasi, Rapat perpustakaan', keywords: ['sosialisasi literasi', 'literasi', 'perpustakaan'], eskalasiKe: null },
  { no: 19, label: 'Bagian Marketing dan Admisi', unitValue: 'Marketing dan Admisi', kepalaNama: 'Alisa Haningdya Putri, A.Md.', jabatanKepala: 'Kepala Bagian Marketing dan Admisi', usernameAtasan: 'marketingadmisi', tagRole: 'Kepala Bagian', contohKegiatan: 'Promosi PMB, Rapat penerimaan maba', keywords: ['promosi pmb', 'pmb', 'penerimaan maba', 'maba', 'marketing', 'admisi'], eskalasiKe: null },
  { no: 20, label: 'Bagian Umum', unitValue: 'Bagian Umum', kepalaNama: 'Dedi Suryanto, A.Md.', jabatanKepala: 'Kepala Bagian Umum', usernameAtasan: 'umum', tagRole: 'Kepala Bagian', contohKegiatan: 'Rapat sarana, Briefing OB / security', keywords: ['rapat sarana', 'briefing ob', 'security', 'bagian umum'], eskalasiKe: null },
  { no: 21, label: 'Bagian Pembelian & Logistik', unitValue: 'Pembelian & Logistik', kepalaNama: 'Mercy Nurhayati, A.Md.', jabatanKepala: 'Kepala Bagian Pembelian & Logistik', usernameAtasan: 'logistik', tagRole: 'Kepala Bagian', contohKegiatan: 'Rapat pengadaan barang, Inventaris', keywords: ['pengadaan barang', 'inventaris', 'pembelian', 'logistik'], eskalasiKe: null },
  { no: 22, label: 'Bagian Kerja Sama', unitValue: 'Kerja Sama', kepalaNama: 'Elisabet Susilowati Handayani, S.E.', jabatanKepala: 'Kepala Bagian Kerja Sama', usernameAtasan: 'kerjasama', tagRole: 'Kepala Bagian', contohKegiatan: 'Rapat MoU, Kunjungan mitra', keywords: ['mou', 'kunjungan mitra', 'kerja sama', 'kerjasama'], eskalasiKe: null },
  { no: 23, label: 'Sekretaris Direksi', unitValue: 'Sekretaris Direksi', kepalaNama: 'Wardah Agus Setiyani, A.Md.', jabatanKepala: 'Sekretaris Direksi', usernameAtasan: 'sekdir', tagRole: 'Sekretaris Direksi', contohKegiatan: 'Rapat pimpinan, Rapat direksi', keywords: ['rapat pimpinan', 'rapat direksi', 'sekretaris direksi', 'sekdir'], eskalasiKe: null },
  { no: 1, label: 'Direktur', unitValue: 'Pimpinan - Direktur', kepalaNama: 'Ir. St. Nugroho Kristono, M.T.', jabatanKepala: 'Direktur', usernameAtasan: 'direktur', tagRole: 'Pimpinan', contohKegiatan: 'Kebijakan institusi & direksi', keywords: ['direktur'], eskalasiKe: null },
  { no: 2, label: 'Wakil Direktur I', unitValue: 'Pimpinan - Wakil Direktur I', kepalaNama: 'Ahmad Mahfud, S.T., M.T., I.P.M.', jabatanKepala: 'Wakil Direktur I', usernameAtasan: 'wadir1', tagRole: 'Pimpinan', contohKegiatan: 'Koordinasi bidang akademik', keywords: ['wakil direktur i', 'wadir 1', 'wadir1'], eskalasiKe: null },
  { no: 3, label: 'Wakil Direktur II', unitValue: 'Pimpinan - Wakil Direktur II', kepalaNama: 'Y.B. Rodjimin, S.E., M.M.', jabatanKepala: 'Wakil Direktur II', usernameAtasan: 'wadir2', tagRole: 'Pimpinan', contohKegiatan: 'Koordinasi keuangan, SDM & sarpras', keywords: ['wakil direktur ii', 'wadir 2', 'wadir2'], eskalasiKe: null },
  { no: 4, label: 'Wakil Direktur III', unitValue: 'Pimpinan - Wakil Direktur III', kepalaNama: 'Ir. Rufinusta Sinuraya, M.M.', jabatanKepala: 'Wakil Direktur III', usernameAtasan: 'wadir3', tagRole: 'Pimpinan', contohKegiatan: 'Koordinasi kemahasiswaan & alumni', keywords: ['wakil direktur iii', 'wadir 3', 'wadir3'], eskalasiKe: null },
  { no: 5, label: 'Wakil Direktur IV', unitValue: 'Pimpinan - Wakil Direktur IV', kepalaNama: 'Dr. Aang Kuvaini, S.Hut., M.Si.', jabatanKepala: 'Wakil Direktur IV', usernameAtasan: 'wadir4', tagRole: 'Pimpinan', contohKegiatan: 'Koordinasi kerja sama & pengembangan', keywords: ['wakil direktur iv', 'wadir 4', 'wadir4'], eskalasiKe: null }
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
const fasFromForm=()=>{const l=FAS.map(f=>({id:f.id,nama:f.nama,jumlah:+($('#f_'+f.id)?.value||0),kode_barang:getKodeBarangAset(f)})).filter(f=>f.jumlah>0);extras.forEach(x=>l.push({id:x.id,nama:x.nama,jumlah:x.jumlah,kode_barang:x.kode_barang||getKodeBarangAset(x)}));return l};
function getCurrentFormRouting(){const rObj=ROOMS_LIST.find(x=>+x.id===+($('#ruang')?.value||0))||null;
 return detectTargetAtasan({unitText:$('#unit')?.value||'',judulText:($('#judul')?.value||'').trim(),ruangObj:rObj,fasList:fasFromForm(),manual:$('#unit')?.dataset.manualPicked==='1'})}
function refreshAtasanTagPreview(){const sel=$('#unit');if(!sel)return;let box=$('#infoKepalaUnit');if(!box){box=document.createElement('div');box.id='infoKepalaUnit';box.style.cssText='margin-top:6px;font-size:12px;color:#334155';sel.insertAdjacentElement('afterend',box)}
 const c=getCurrentFormRouting();window.__ATASAN_TERPILIH_UNIT=c||null;
 box.innerHTML=c?`<span style="display:inline-block;padding:4px 10px;border-radius:999px;background:#eff6ff;color:#1d4ed8;font-weight:600">Persetujuan ${esc(c.tagRole||'Atasan')}: ${esc(c.kepalaNama)}</span> <span>→ lalu GA</span>`:'<span style="color:var(--bad)">Pilih Unit / Prodi / Bagian agar pengajuan bisa diteruskan.</span>'}
function setupUnit(){const sel=$('#unit');if(!sel)return;sel.innerHTML='<option value="">-- Pilih Unit / Prodi / Bagian --</option>'+DAFTAR_UNIT_KEPALA.map(d=>`<option value="${esc(d.unitValue)}">${esc(d.label)}</option>`).join('');
 sel.addEventListener('change',ev=>{if(ev.isTrusted)sel.dataset.manualPicked='1';refreshAtasanTagPreview();check()});
 $('#judul')?.addEventListener('input',()=>{const u=findUnitByKeyword($('#judul').value);if(u&&sel.dataset.manualPicked!=='1')sel.value=u.unitValue;refreshAtasanTagPreview()})}
function fill(){
  if($('#nama'))$('#nama').value=U.nama;
  if($('#nid'))$('#nid').value=U.nid||'';
  if($('#jab')&&!$('#jab').dataset.touched)$('#jab').value='';
  if($('#hp'))$('#hp').value=U.hp||'';
  if($('#email'))$('#email').value=U.email||'';
  const sel=$('#unit');if(!sel)return;delete sel.dataset.manualPicked;const m=exactUnit(U.unit)||findUnitByKeyword(U.unit);sel.value=m?m.unitValue:'';refreshAtasanTagPreview();
}
setupUnit();fill();
$('#jab')?.addEventListener('input',()=>{ $('#jab').dataset.touched='1'; });

/* ===== Sinkronisasi kategori & batas stok barang lainnya ===== */
function getStokTersediaBarang(itemId){
 if(!itemId)return 0;
 const e=ALL_ITEMS_LIST.find(x=>String(x.id)===String(itemId));
 const inv=INV_LIST.find(x=>String(x.id)===String(itemId));
 const total=e&&typeof e.total==='number'?e.total:(inv&&typeof inv.total==='number'?inv.total:(inv&&typeof inv.stok==='number'?inv.stok:Infinity));
 if(total===Infinity)return Infinity;
 const st=formState();
 const fw=fasWindowForm(st);
 const used=(fw.tanggalAwal&&fw.tanggalAkhir&&fw.mulai&&fw.selesai&&typeof equipUsedMax==='function')
  ?equipUsedMax(itemId,fw)
  :0;
 return Math.max(0,total-used);
}
const KATEGORI_PREFIX_LABEL = {
  AGK: 'Angkong',
  ALT: 'Alat Press',
  AMP: 'Amper Meter',
  APR: 'Apron',
  ART: 'Arit',
  ATC: 'Autoclave',
  BIK: 'Bike / Sepeda',
  BLC: 'Blencong',
  BLW: 'Blower',
  BOR: 'Bor',
  BOX: 'Box Kontainer',
  CBN: 'Cabinet',
  CGK: 'Cangkul',
  CHG: 'Charger',
  CTF: 'Centrifuge',
  CTR: 'Catrol',
  DDS: 'Dodos',
  DSC: 'Disc',
  DSR: 'Desirator',
  DVD: 'DVD',
  EGR: 'Egrek',
  EPD: 'EPD',
  GER: 'Gerinding',
  GLK: 'Golok',
  GNC: 'Gancu',
  GNS: 'Genset',
  GRD: 'Gerinda',
  HAN: 'Handphone',
  HDP: 'Headphone',
  HEA: 'Heating Mantle',
  HOT: 'Hot Plate',
  HYD: 'Hydro Tank',
  INK: 'Inkubator',
  JAR: 'Jartes',
  KAB: 'Kabinet',
  KAM: 'Kamera',
  KAP: 'Kapak',
  KAS: 'Kasebo',
  KCM: 'Kaca Mata',
  KEN: 'Kenapsack',
  KNC: 'Kunci Set',
  KNT: 'Kontener Box',
  KOR: 'Koret',
  KOT: 'Kotak Saran',
  KPS: 'Kipas',
  KRS: 'Kursi',
  LIF: 'Lift',
  LIN: 'Linen',
  LMN: 'Laminar',
  LMP: 'Lampu',
  LMR: 'Lemari',
  LOR: 'Lori',
  LPT: 'Laptop',
  LUK: 'Lukisan',
  LVS: 'Live Sound',
  LYR: 'Layar',
  MAK: 'Maket',
  MAN: 'Manekin',
  MAS: 'Master',
  MAT: 'Matras',
  MED: 'Media',
  MIC: 'Microphone',
  MIM: 'Mimbar',
  MJA: 'Meja',
  MOD: 'Modul',
  MSN: 'Mesin',
  MTR: 'Meteran',
  MXR: 'Mixer',
  OBG: 'Obeng',
  OKS: 'Oksigen',
  OVN: 'Oven',
  PAB: 'Papan Berita',
  PAR: 'Parang',
  PEN: 'Penjepit',
  PLU: 'Palu',
  PMB: 'Pembolong',
  PMP: 'Pompa',
  PMT: 'Pemotong',
  POW: 'Power',
  PPA: 'Pipa',
  PPN: 'Papan',
  PRJ: 'Proyektor',
  PRT: 'Printer',
  RAG: 'Ragum',
  RAK: 'Rak',
  ROT: 'Rotary',
  RUA: 'Ruangan',
  SAU: 'Saw / Gergaji',
  SCN: 'Scanner',
  SCR: 'Screen',
  SHO: 'Showcase',
  SKO: 'Skop',
  SLU: 'Selang',
  SND: 'Sound',
  SPE: 'Special Tool',
  SPK: 'Speaker',
  STD: 'Stand',
  STE: 'Steker',
  TAB: 'Tabung',
  TAN: 'Tang',
  TAS: 'Tas',
  TEN: 'Tenda',
  TER: 'Termometer',
  TMB: 'Timbangan',
  TOJ: 'Tojok',
  TRD: 'Treadmill',
  TRN: 'Trainer',
  TRO: 'Troli',
  TUL: 'Tulang / Alat',
  TUR: 'Turbin',
  ULT: 'Ultrasonic',
  VLT: 'Voltmeter',
  WAL: 'Wall Clock',
  WAT: 'Water Pump',
  WAY: 'Wayang / Dekorasi',
  WHI: 'White Board'
};

function getItemPrefix(it){
  if(it?.prefix)return String(it.prefix).trim().toUpperCase();
  const k=String(it?.kode||it?.kode_barang||'').trim().toUpperCase();
  return k.includes('-')?k.split('-')[0]:k;
}

function getItemJenisNama(it){
  return String(it?.name||it?.nama||'').trim();
}

function expandUnitCodesForItem(it){
  if(Array.isArray(it?.unit_codes) && it.unit_codes.length) return it.unit_codes.map(String);
  const rentang = String(it?.rentang_kode||'').trim();
  const kode = String(it?.kode||it?.kode_barang||'').trim();
  const m = rentang.match(/^([A-Z]+)-(\d+)\s+s\.d\.\s+([A-Z]+)-(\d+)$/i);
  if(m){
    const pref = m[1].toUpperCase();
    const start = parseInt(m[2],10), end = parseInt(m[4],10);
    const pad = Math.max(m[2].length, m[4].length, 4);
    const out = [];
    for(let i=start;i<=end;i++) out.push(`${pref}-${String(i).padStart(pad,'0')}`);
    if(out.length) return out;
  }
  return kode ? [kode] : [];
}

function populateFasLainnyaOptions(selectedPrefix='', selectedJenis='', preserveSelection=false){
  const sel=$('#fasLainnya');
  if(!sel||!INV_LIST.length)return;

  const prevVal=preserveSelection?sel.value:'';
  const sorted=[...INV_LIST].sort((a,b)=>String(a.name||'').localeCompare(String(b.name||''),'id',{numeric:true,sensitivity:'base'}));

  sel.innerHTML=
    '<option value="">-- Pilih barang lainnya --</option>'+
    sorted.map(x=>{
      const nama=String(x.name||x.nama||'').trim();
      const kj=String(x.kode_jenis||x.kode||'').trim();
      const lbl=kj?`${nama} - ${kj}`:nama;
      const tip=[x.gedung?`Lokasi: ${x.gedung}`:'',typeof x.total==='number'?`Stok total: ${x.total}`:''].filter(Boolean).join(' | ');
      return `<option value="${esc(x.id)}" data-kode="${esc(kj)}" title="${esc(tip)}">${esc(lbl)}</option>`;
    }).join('');

  sel.value=(prevVal && [...sel.options].some(o=>o.value===prevVal))?prevVal:'';
}

function syncFasLainnyaKategori(){
 const sel=$('#fasLainnya');
 const katEl=$('#fasLainnyaKat');
 const jenisEl=$('#fasLainnyaJenis');
 if(!sel||!katEl)return;
 const rawVal=String(sel.value||'');
 const baseId=rawVal.includes('::')?rawVal.split('::')[0]:rawVal;
 const it=INV_LIST.find(x=>String(x.id)===String(baseId));
 if(katEl.tagName==='SELECT' && it){
  const p=getItemPrefix(it);
  const j=getItemJenisNama(it);
  if(p && katEl.value!==p){
   katEl.value=p;
   populateFasLainnyaOptions(p,j,true);
  }else if(jenisEl && j && jenisEl.value!==j){
   jenisEl.value=j;
  }
 }else if(katEl.tagName!=='SELECT'){
  katEl.value=it&&it.kategori?it.kategori:'';
 }
}

function syncFasLainnyaStokMax() {
  const sel = $('#fasLainnya');
  const qtyEl = $('#fasLainnyaQty');
  const infoEl = $('#fasLainnyaStokInfo');
  if (!sel || !qtyEl) return;

  const rawVal = String(sel.value || '');
  const hasUnitCode = rawVal.includes('::');
  const id = hasUnitCode ? rawVal.split('::')[0] : rawVal;
  if (!id) {
    qtyEl.value = '0'; qtyEl.min = '0'; qtyEl.removeAttribute('max'); qtyEl.disabled = true;
    if (infoEl) infoEl.textContent = '';
    return;
  }

  if (hasUnitCode) {
    const opt = sel.selectedOptions?.[0];
    const kode = opt?.dataset?.kode || rawVal.split('::')[1] || '';
    const sudahDipakai = extras.some(x => String(x.kode_barang || '') === String(kode));
    if (sudahDipakai) {
      qtyEl.value = '0'; qtyEl.min = '0'; qtyEl.max = '0'; qtyEl.disabled = true;
      if (infoEl) infoEl.textContent = 'Unit ini sudah ditambahkan';
      return;
    }
    qtyEl.disabled = false; qtyEl.min = '1'; qtyEl.max = '1';
    qtyEl.value = '1';
    if (infoEl) infoEl.textContent = 'Tersedia 1 unit (' + kode + ')';
    return;
  }

  const sisa = getStokTersediaBarang(id);
  if (sisa === Infinity) {
    qtyEl.disabled = false; qtyEl.min = '1'; qtyEl.removeAttribute('max');
    if (+qtyEl.value < 1) qtyEl.value = '1';
    if (infoEl) infoEl.textContent = '';
    return;
  }

  const ex = extras.find(x => String(x.id) === String(id));
  const maxAdd = Math.max(0, sisa - (ex ? ex.jumlah : 0));

  if (maxAdd <= 0) {
    qtyEl.value = '0'; qtyEl.min = '0'; qtyEl.max = '0'; qtyEl.disabled = true;
    if (infoEl) infoEl.textContent = 'Stok habis / penuh pada jadwal ini';
    return;
  }

  qtyEl.disabled = false; qtyEl.min = '1'; qtyEl.max = String(maxAdd);
  if (+qtyEl.value < 1) qtyEl.value = '1';
  if (+qtyEl.value > maxAdd) qtyEl.value = String(maxAdd);
  if (infoEl) infoEl.textContent = 'Sisa stok: ' + maxAdd;
}

const JENIS=['Perkuliahan / KBM','Ujian (UTS/UAS/Sidang)','Rapat / Meeting Internal','Seminar / Workshop / Pelatihan','Kegiatan Kemahasiswaan / UKM','Tamu / Kunjungan Eksternal','Lainnya'];
if($('#jenisK'))$('#jenisK').innerHTML=JENIS.map(j=>`<label><input type="checkbox" value="${j}"> ${j}</label>`).join('');
const minDate=workdaysFromToday(2);
if($('#tanggalAwal'))$('#tanggalAwal').min=minDate;
if($('#tanggalAkhir'))$('#tanggalAkhir').min=minDate;
if($('#fas'))$('#fas').innerHTML=FAS.map(f=>`<div><label for="f_${f.id}">${esc(f.nama)}</label><input type="number" min="0" value="0" id="f_${f.id}" data-f="${f.id}"></div>`).join('');

function renderExtras(){
 if(!$('#listLain'))return;
 $('#listLain').innerHTML=extras.map((x,i)=>{
  const kj=String(x.kode_barang||'').trim();
  const lbl=kj?`${kj} · ${x.nama}`:x.nama;
  return `<span class="chip on" style="cursor:default">${esc(lbl)} ×${x.jumlah} <a href="#" data-rm="${i}" style="color:#fff;margin-left:6px" aria-label="Hapus ${esc(x.nama)}">✕</a></span>`;
 }).join(' ');
 $$('[data-rm]').forEach(a=>a.onclick=e=>{e.preventDefault();extras.splice(+a.dataset.rm,1);syncFasLainnyaStokMax();renderExtras();refreshAtasanTagPreview();check()});
}

$('#fasLainnyaKat')?.addEventListener('change',()=>{
 const p=$('#fasLainnyaKat').value||'';
 const jenisEl=$('#fasLainnyaJenis');
 const sel=$('#fasLainnya');
 if(jenisEl)jenisEl.value='';
 if(sel)sel.value='';
 populateFasLainnyaOptions(p,'',false);
 syncFasLainnyaStokMax();
});
$('#fasLainnyaJenis')?.addEventListener('change',()=>{
 const p=$('#fasLainnyaKat')?.value||'';
 const j=$('#fasLainnyaJenis').value||'';
 const sel=$('#fasLainnya');
 if(sel)sel.value='';
 populateFasLainnyaOptions(p,j,false);
 syncFasLainnyaStokMax();
});
$('#fasLainnya')?.addEventListener('change',()=>{syncFasLainnyaKategori();syncFasLainnyaStokMax();});

if($('#btnAddLain'))$('#btnAddLain').onclick=()=>{
 const id=$('#fasLainnya').value,it=INV_LIST.find(x=>String(x.id)===String(id)),n=it&&it.name;
 if(!n)return toast('Pilih barang terlebih dahulu.');
 const diminta=Math.max(0,+$('#fasLainnyaQty').value||0);
 if(diminta<1)return toast('Pilih jumlah minimal 1.');
 const sisa=getStokTersediaBarang(id),ex=extras.find(x=>String(x.id)===String(id)),sudahAda=ex?ex.jumlah:0;
 const maxTambahan=sisa===Infinity?diminta:Math.max(0,sisa-sudahAda);
 if(maxTambahan<=0)return toast(`Stok ${n} sudah habis / penuh pada jadwal ini (tersedia: ${sisa}).`);
 const jumlahFinal=Math.min(diminta,maxTambahan);
 if(jumlahFinal<diminta)toast(`Jumlah ${n} disesuaikan ke stok tersisa: ${jumlahFinal}.`);
 const kodeUtama=String(it.kode_jenis||it.kode||'').trim();
 if(ex){ex.jumlah+=jumlahFinal;ex.kode_barang=ex.kode_barang||kodeUtama;}else extras.push({id,nama:n,jumlah:jumlahFinal,kode_barang:kodeUtama});
 $('#fasLainnya').value='';$('#fasLainnyaQty').value=0;syncFasLainnyaStokMax();renderExtras();refreshAtasanTagPreview();check();
};

function ensureGedungTidakAdaOption(selectFirst = false){
 const gedEl=$('#gedung');if(!gedEl)return;
 let opt=[...gedEl.options].find(o=>o.value==='--Tidak ada--'||/--tidak ada--/i.test(o.textContent));
 if(!opt)opt=document.createElement('option');
 opt.value='--Tidak ada--';opt.textContent='--Tidak ada--';
 if(gedEl.options[0]!==opt)gedEl.insertBefore(opt,gedEl.firstChild);
 if(selectFirst)gedEl.value='--Tidak ada--';
}
ensureGedungTidakAdaOption(true);

function roomOpts(){
 ensureGedungTidakAdaOption(false);
 const g=$('#gedung')?.value,j=$('#jenisR')?.value;
 if(!$('#ruang'))return;
 if(g==='--Tidak ada--'){ $('#ruang').innerHTML='<option value="">Tidak ada ruangan (hanya barang/fasilitas)</option>'; check();refreshAtasanTagPreview();return; }
 $('#ruang').innerHTML=ROOMS_LIST.filter(r=>{if(g&&r.gedung!==g)return false;if(!j)return true;if(r.jenis)return String(r.jenis).toLowerCase()===String(j).toLowerCase();return j==='Lainnya'?!/kelas|rapat|lab|auditorium|lapangan|terbuka/i.test(r.name):new RegExp(j,'i').test(r.name)})
  .map(r=>`<option value="${r.id}">${esc(r.name)}${r.seats>0?` (${r.seats} kursi)`:''}</option>`).join('')||'<option value="">Tidak ada ruang</option>';check();refreshAtasanTagPreview()
}
function syncGedungDanJenis(fromGedung=false){
 ensureGedungTidakAdaOption(false);
 const g=$('#gedung')?.value,j=$('#jenisR');
 if(fromGedung&&j){ if(g==='Lapangan Sarana')j.value='Ruangan Terbuka'; else if(g==='--Tidak ada--'||g==='Tidak ada')j.value=''; else if(j.value==='Ruangan Terbuka')j.value=''; }
 roomOpts()
}

/* ===== Validasi ===== */
function formState(){const g=s=>($(s)?.value||'').trim(),t1=g('#tanggalAwal');return{gedung:g('#gedung'),id:+g('#ruang'),t1,t2:g('#tanggalAkhir')||t1,m:g('#mulai'),s:g('#selesai'),ft1:g('#fasTglAwal'),ft2:g('#fasTglAkhir'),fm:g('#fasMulai'),fs:g('#fasSelesai')}}
const fasWindowForm=st=>({tanggalAwal:st.ft1||st.t1,tanggalAkhir:st.ft2||st.ft1||st.t2,mulai:st.fm||st.m,selesai:st.fs||st.s});
function problems(){const st=formState(),P=[],W=[],noRoom=st.gedung==='--Tidak ada--'||st.gedung==='Tidak ada';
 if(!noRoom&&!st.id)P.push('Pilih ruang.');
 if(st.t1&&st.t1<minDate)P.push(`Tanggal awal minimal ${fmtShort(minDate)} (2 hari kerja dari hari ini).`);
 if(st.t1&&st.t2<st.t1)P.push('Tanggal akhir tidak boleh sebelum tanggal awal.');
 const okT=st.t1&&st.t2>=st.t1,okJ=st.m&&st.s&&st.s>st.m;
 if(st.m&&st.s&&st.s<=st.m)P.push('Jam selesai harus setelah jam mulai.');
 if(!noRoom&&st.id&&okT&&okJ){const c=roomConflicts(st.id,st.t1,st.t2,st.m,st.s);if(c.length)P.push(`Ruang bentrok dengan jadwal "${c[0].kegiatan.judul}" (${fmtRangeShort(c[0].ruang)}, ${c[0].ruang.mulai}–${c[0].ruang.selesai}).`)}
 const r=noRoom?null:ROOMS_LIST.find(x=>+x.id===st.id),pes=+($('#peserta')?.value||0);if(r&&r.seats>0&&pes>r.seats)W.push(`Jumlah peserta (${pes}) melebihi kapasitas ${r.seats} kursi.`);
 const fl=fasFromForm();
 if(noRoom&&!fl.length)P.push('Pilih minimal satu barang/fasilitas jika tidak memilih ruangan.');
 if(fl.length&&okT){const fw=fasWindowForm(st);
  if(fw.tanggalAkhir<fw.tanggalAwal)P.push('Tanggal akhir fasilitas tidak boleh sebelum tanggal awal fasilitas.');
  else if(fw.selesai<=fw.mulai)P.push('Jam selesai fasilitas harus setelah jam mulai fasilitas.');
  else fl.forEach(f=>{const e=ALL_ITEMS_LIST.find(x=>x.id===f.id);if(!e)return;const sisa=e.total-equipUsedMax(f.id,fw);if(f.jumlah>sisa)P.push(`Stok ${f.nama} tidak cukup pada rentang itu: diminta ${f.jumlah}, tersedia ${Math.max(0,sisa)}.`)})}
 return{st,P,W}}
function check(){const i=$('#info');if(!i)return;const{st,P,W}=problems(),noRoom=st.gedung==='--Tidak ada--'||st.gedung==='Tidak ada';if((!noRoom&&!st.id)||!st.t1||!st.m||!st.s){i.hidden=true;return}
 i.hidden=false;if(P.length){i.className='alert bad';i.innerHTML=P.map(esc).join('<br>')}else{i.className='alert ok';i.innerHTML=(noRoom?'Fasilitas tersedia pada rentang tanggal &amp; waktu ini.':'Ruang &amp; fasilitas tersedia pada rentang tanggal &amp; waktu ini.')+(W.length?'<br>⚠ '+W.map(esc).join('<br>⚠ '):'')}}
$('#tanggalAwal')?.addEventListener('change',()=>{const a=$('#tanggalAwal').value;if(a){$('#tanggalAkhir').min=a>minDate?a:minDate;if(!$('#tanggalAkhir').value||$('#tanggalAkhir').value<a)$('#tanggalAkhir').value=a}syncFasLainnyaStokMax();check()});
['ruang','tanggalAkhir','mulai','selesai','fasTglAwal','fasTglAkhir','fasMulai','fasSelesai','peserta'].forEach(id=>{const el=$('#'+id);if(el){el.onchange=()=>{syncFasLainnyaStokMax();check()};el.oninput=()=>{syncFasLainnyaStokMax();check()}}});
$$('#fas input').forEach(inp=>inp.addEventListener('input',()=>{refreshAtasanTagPreview();check()}));
if($('#gedung'))$('#gedung').onchange=()=>syncGedungDanJenis(true);
if($('#jenisR'))$('#jenisR').onchange=()=>syncGedungDanJenis(false);
ensureGedungTidakAdaOption(true);syncGedungDanJenis(true);
let sig=null;
if($('#sigClear'))$('#sigClear').onclick=()=>sig&&sig.clear();
function gate(){const on=isOnline();if($('#offline'))$('#offline').hidden=on;if($('#kirim'))$('#kirim').disabled=!on}
document.addEventListener('tick',gate);gate();

let lastSubmitted=null;
$('#form')?.addEventListener('submit',e=>{e.preventDefault();
 if(!isOnline())return toast('Pengajuan offline. Coba lagi pukul 08:00-17:00 WIB.');
 const{st,P}=problems(),fasList=fasFromForm(),noRoom=st.gedung==='--Tidak ada--'||st.gedung==='Tidak ada',rObj=noRoom?null:(ROOMS_LIST.find(x=>+x.id===st.id)||{}),chosen=getCurrentFormRouting();
 if(!chosen)P.push('Pilih Unit / Prodi / Bagian agar pengajuan dapat diteruskan ke atasan.');
 if(!sig||sig.isEmpty())P.push('Tanda tangan pemohon wajib diisi.');
 if(P.length){check();return toast(P[0])}
 const g=s=>($(s)?.value||'').trim(),win=fasWindowForm(st);
 const ruangPayload=noRoom?{roomId:'',nama:'Tidak ada',gedung:'Tidak ada',tanggal:st.t1,tanggalAwal:st.t1,tanggalAkhir:st.t2,mulai:st.m,selesai:st.s,sifat:g('#sifat'),jadwal:g('#jadwal')}:{roomId:rObj.id,nama:rObj.name,gedung:rObj.gedung,tanggal:st.t1,tanggalAwal:st.t1,tanggalAkhir:st.t2,mulai:st.m,selesai:st.s,sifat:g('#sifat'),jadwal:g('#jadwal')};
 const payload={status:'menunggu_pj',pemohon:{username:U.u,nama:g('#nama'),nid:g('#nid'),unit:g('#unit'),jab:g('#jab'),hp:g('#hp'),email:g('#email'),ttd:sig.data(),tanggal:nowWIB().date},kegiatan:{judul:g('#judul'),jenis:[...document.querySelectorAll('#jenisK input:checked')].map(x=>x.value),peserta:+g('#peserta'),pjk:g('#pjk')},ruang:ruangPayload,fasilitas:fasList,fasilitasJadwal:fasList.length?win:{tanggalAwal:'',tanggalAkhir:'',mulai:'',selesai:''},delegasiAtasan:{namaAtasan:chosen.kepalaNama,jabatanAtasan:chosen.jabatanKepala,usernameAtasan:chosen.usernameAtasan,tag:chosen.tagRole||'Atasan',eskalasiKe:chosen.eskalasiKe||null},pj:{username:chosen.usernameAtasan,nama:chosen.kepalaNama,jabatan:chosen.jabatanKepala}};
 const b=Store.add(payload);lastSubmitted=b.id;
 toast(`Pengajuan ${b.id} terkirim ke ${chosen.kepalaNama} (${chosen.jabatanKepala}). Setelah ACC diteruskan ke GA.`);
 e.target.reset();delete $('#jab').dataset.touched;extras=[];syncFasLainnyaKategori();syncFasLainnyaStokMax();renderExtras();sig.clear();delete $('#unit').dataset.manualPicked;fill();ensureGedungTidakAdaOption(true);syncGedungDanJenis(true);$('#info').hidden=true;show('riwayat')});

function prefill(b){const r=b.ruang,k=b.kegiatan;show('form');
 const isNoRoom=r.gedung==='Tidak ada'||!r.roomId;
 ensureGedungTidakAdaOption(false);
 $('#gedung').value=isNoRoom?'--Tidak ada--':r.gedung;syncGedungDanJenis(true);if(!isNoRoom)$('#ruang').value=r.roomId;
 ['tanggalAwal','tanggalAkhir','fasTglAwal','fasTglAkhir','fasMulai','fasSelesai'].forEach(i=>{if($('#'+i))$('#'+i).value=''});
 $('#mulai').value=r.mulai;$('#selesai').value=r.selesai;$('#sifat').value=r.sifat||'Sekali pakai';$('#jadwal').value=r.jadwal||'';
 $('#judul').value=k.judul;$('#peserta').value=k.peserta;$('#pjk').value=k.pjk;$$('#jenisK input').forEach(x=>x.checked=(k.jenis||[]).includes(x.value));
 FAS.forEach(f=>{if($('#f_'+f.id))$('#f_'+f.id).value=0});extras=[];(b.fasilitas||[]).forEach(f=>{if(String(f.id).startsWith('lain:')||INV_LIST.some(x=>String(x.id)===String(f.id)))extras.push({id:f.id,nama:f.nama,jumlah:f.jumlah,kode_barang:getKodeBarangAset(f)});else if($('#f_'+f.id))$('#f_'+f.id).value=f.jumlah});syncFasLainnyaKategori();syncFasLainnyaStokMax();renderExtras();
 const u=exactUnit(b.pemohon.unit);if(u){$('#unit').value=u.unitValue}refreshAtasanTagPreview();check();toast('Data pengajuan lama dimuat. Pilih tanggal baru, tanda tangan, lalu kirim.')}

/* ===== Riwayat & Kamera Langsung Pengembalian ===== */
let fStat='all';
const GRP={pending:['menunggu_pj','menunggu_ga'],ditolak:['ditolak_pj','ditolak_ga','dibatalkan'],disetujui:['disetujui']};
function cardActions(b){const t=nowWIB().date;let h='';
 if(['menunggu_pj','menunggu_ga'].includes(b.status)||(b.status==='disetujui'&&rStart(b.ruang)>t))h+=`<button type="button" class="btn ghost" data-cancel="${esc(b.id)}">Batalkan pengajuan</button>`;
 if(b.status==='disetujui'){
  const ret=typeof getReturnInfo==='function'?getReturnInfo(b):null;
  if(!ret||ret.status==='ditolak')h+=`<button type="button" class="btn ok" data-return="${esc(b.id)}">Kembalikan</button>`;
  else if(ret.status==='menunggu_verifikasi')h+=`<span class="badge b-wait">Menunggu Verifikasi GA</span>`;
  else if(ret.status==='selesai')h+=`<span class="badge b-ok">Sudah Dikembalikan (${esc(ret.kondisi||'Baik')})</span>`;
 }
 if(['ditolak_pj','ditolak_ga','dibatalkan'].includes(b.status))h+=`<button type="button" class="btn or" data-redo="${esc(b.id)}">Ajukan ulang</button>`;
 if(b.status==='dibatalkan'&&b.batal&&b.batal.setelahDisetujui)h+=`<a class="btn ghost" target="_blank" rel="noopener" href="${waUrl(CONFIG.SECURITY_WA,waTextBatal(b))}">Kabari Security via WhatsApp</a>`;
 return h?`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">${h}</div>`:''}

function riwayat(){const all=Store.all().filter(b=>b.pemohon.username===U.u),cnt=k=>k==='all'?all.length:all.filter(b=>GRP[k].includes(b.status)).length;
 const l=fStat==='all'?all:all.filter(b=>GRP[fStat].includes(b.status));
 const nav=`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px">${[['all','Semua'],['pending','Pending'],['ditolak','Ditolak / Batal'],['disetujui','Disetujui']].map(([k,n])=>`<button type="button" class="btn ${fStat===k?'or':'ghost'}" data-fs="${k}">${n} (${cnt(k)})</button>`).join('')}</div>`;
 let notice='';if(lastSubmitted){const b=all.find(x=>x.id===lastSubmitted);if(b){const a=AKUN().find(x=>x.username===(b.delegasiAtasan||{}).usernameAtasan);
  notice=`<div class="alert ok">Pengajuan <b>${esc(b.id)}</b> terkirim ke <b>${esc(b.delegasiAtasan.namaAtasan)}</b>. ${a&&a.email?`Agar cepat diproses, <a href="mailto:${esc(a.email)}?subject=${encodeURIComponent('Pengajuan peminjaman '+b.id)}&body=${encodeURIComponent(waTextAtasanEmail(b))}"><b>kabari atasan via email</b></a>. `:''}<a href="#" id="dismissNotice">Tutup</a></div>`}}
 if($('#riwayat'))$('#riwayat').innerHTML=nav+notice+(l.length?l.map(b=>reqCard(b,cardActions(b))).join(''):'<div class="card empty">Tidak ada pengajuan dengan status ini.</div>');
 $$('[data-fs]').forEach(x=>x.onclick=()=>{fStat=x.dataset.fs;riwayat()});if($('#dismissNotice'))$('#dismissNotice').onclick=e=>{e.preventDefault();lastSubmitted=null;riwayat()};
 $$('[data-redo]').forEach(x=>x.onclick=()=>{const b=Store.all().find(y=>y.id===x.dataset.redo);if(b&&b.pemohon.username===U.u)prefill(b)});
 $$('[data-return]').forEach(x=>x.onclick=()=>{const b=Store.all().find(y=>y.id===x.dataset.return);if(b&&b.pemohon.username===U.u)openReturnCameraModal(b)});
 $$('[data-cancel]').forEach(x=>x.onclick=async()=>{const id=x.dataset.cancel,b0=Store.all().find(y=>y.id===id);if(!b0||b0.pemohon.username!==U.u)return;
  const alasan=await askText('Batalkan pengajuan '+id,'Alasan pembatalan');if(alasan===null)return;
  const cur=Store.all().find(y=>y.id===id);if(!cur||!(['menunggu_pj','menunggu_ga'].includes(cur.status)||(cur.status==='disetujui'&&rStart(cur.ruang)>nowWIB().date)))return toast('Pengajuan ini tidak dapat dibatalkan lagi.');
  Store.update(id,b=>{b.batal={waktu:new Date().toISOString(),alasan,setelahDisetujui:b.status==='disetujui',oleh:U.nama};b.status='dibatalkan'},U.nama);
  toast('Pengajuan dibatalkan.'+(cur.status==='disetujui'?' Kabari Security lewat tombol WhatsApp di kartu.':''));riwayat()})}

function openReturnCameraModal(b){
  $('#retCamDlg')?.remove();
  const dlg = document.createElement('dialog');
  dlg.id = 'retCamDlg';
  dlg.style.cssText = [
  'position:fixed',
  'inset:0',
  'margin:auto',
  'border:0',
  'border-radius:18px',
  'width:min(540px,92vw)',
  'height:min(620px,84dvh)',
  'max-width:92vw',
  'max-height:84dvh',
  'padding:0',
  'background:#05070c',
  'color:#fff',
  'overflow:hidden',
  'box-shadow:0 24px 60px rgba(0,0,0,.55)'
].join(';');
  dlg.innerHTML = `
    <div style="position:relative;width:100%;height:100%;display:flex;flex-direction:column;background:#05070c">
      <video id="camVideo" autoplay playsinline muted style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#05070c"></video>
      <canvas id="camCanvas" hidden style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#05070c"></canvas>

      <div style="position:relative;z-index:3;display:flex;align-items:center;justify-content:space-between;padding:16px 18px;background:linear-gradient(to bottom,rgba(0,0,0,.62),transparent)">
        <button type="button" id="btnCloseCam" aria-label="Tutup kamera" style="width:42px;height:42px;border:0;border-radius:999px;background:rgba(0,0,0,.35);color:#fff;font-size:22px;cursor:pointer;backdrop-filter:blur(6px)">✕</button>
        <div style="text-align:center;line-height:1.25;text-shadow:0 1px 6px rgba(0,0,0,.7)">
          <div style="font-size:13px;font-weight:700;letter-spacing:.2px">${esc(b.id)}</div>
          <div id="camModeLabel" style="font-size:11px;opacity:.85">Kamera Belakang</div>
        </div>
        <div style="display:flex;align-items:center;gap:10px">
          <button type="button" id="btnStampInfo" title="Stempel waktu WIB aktif" style="width:38px;height:38px;border:0;border-radius:999px;background:rgba(0,0,0,.35);color:#fff;font-size:16px;cursor:pointer;backdrop-filter:blur(6px)">🕒</button>
          <button type="button" id="btnTorchCam" title="Flash / Torch" style="width:38px;height:38px;border:0;border-radius:999px;background:rgba(0,0,0,.35);color:#fff;font-size:17px;cursor:pointer;backdrop-filter:blur(6px)">⚡</button>
          <button type="button" id="btnSwitchCam" title="Ganti kamera depan / belakang" style="width:38px;height:38px;border:0;border-radius:999px;background:rgba(0,0,0,.35);color:#fff;font-size:17px;cursor:pointer;backdrop-filter:blur(6px)">🔄</button>
        </div>
      </div>

      <div id="camHintWrap" style="position:relative;z-index:2;margin:auto;pointer-events:none;text-align:center;padding:0 20px">
        <div id="camHintPill" style="display:inline-block;padding:10px 18px;border-radius:999px;background:rgba(30,35,45,.62);border:1px solid rgba(255,255,255,.22);backdrop-filter:blur(8px);font-size:13px;font-weight:500;color:#f8fafc">Arahkan kamera ke barang lalu tekan tombol foto</div>
        <div id="camStatus" style="margin-top:8px;font-size:12px;color:rgba(255,255,255,.82);text-shadow:0 1px 6px rgba(0,0,0,.8)">Menyiapkan kamera...</div>
      </div>

      <div id="shutterBar" style="position:relative;z-index:3;padding:18px 20px 28px;display:flex;flex-direction:column;align-items:center;gap:12px;background:linear-gradient(to top,rgba(0,0,0,.72),transparent)">
        <button type="button" id="btnSnapPhoto" aria-label="Ambil foto bukti pengembalian" style="width:76px;height:76px;border-radius:999px;border:4px solid #fff;background:transparent;padding:5px;cursor:pointer;box-shadow:0 6px 24px rgba(0,0,0,.45)">
          <span style="display:block;width:100%;height:100%;border-radius:999px;background:#fff"></span>
        </button>
        <div style="font-size:11.5px;color:rgba(255,255,255,.78)">Bukti wajib diambil langsung (upload file dinonaktifkan)</div>
      </div>

      <div id="reviewDrawer" hidden style="position:relative;z-index:4;margin-top:auto;padding:16px 18px 24px;background:rgba(15,23,42,.94);backdrop-filter:blur(12px);border-top:1px solid rgba(255,255,255,.14)">
        <div style="display:grid;grid-template-columns:1fr 1.4fr;gap:10px">
          <div>
            <label for="retKondisiAwal" style="color:#e2e8f0;font-size:12px;margin-bottom:4px">Kondisi Barang</label>
            <select id="retKondisiAwal" style="background:#1e293b;color:#fff;border-color:rgba(255,255,255,.2)">
              <option value="Baik">Baik</option>
              <option value="Rusak">Rusak</option>
              <option value="Hilang">Hilang</option>
            </select>
          </div>
          <div>
            <label for="retCatatanAwal" style="color:#e2e8f0;font-size:12px;margin-bottom:4px">Catatan (opsional)</label>
            <input id="retCatatanAwal" placeholder="mis. lengkap & berfungsi" style="background:#1e293b;color:#fff;border-color:rgba(255,255,255,.2)">
          </div>
        </div>
        <div style="display:flex;gap:10px;margin-top:14px">
          <button type="button" class="btn ghost" id="btnRetakePhoto" style="color:#fff;border-color:rgba(255,255,255,.28)">Ulangi</button>
          <button type="button" class="btn ok" id="btnSendReturn" style="flex:1">Kirim ke GA</button>
        </div>
      </div>
    </div>`;
  document.body.append(dlg);
  dlg.showModal();

  let stream = null;
  let facingMode = 'environment';
  let torchOn = false;
  let capturedDataUrl = '';

  const v = $('#camVideo', dlg);
  const c = $('#camCanvas', dlg);
  const stEl = $('#camStatus', dlg);
  const modeEl = $('#camModeLabel', dlg);
  const hintWrap = $('#camHintWrap', dlg);
  const shutterBar = $('#shutterBar', dlg);
  const reviewDrawer = $('#reviewDrawer', dlg);
  const btnSnap = $('#btnSnapPhoto', dlg);
  const btnRetake = $('#btnRetakePhoto', dlg);
  const btnSwitch = $('#btnSwitchCam', dlg);
  const btnTorch = $('#btnTorchCam', dlg);

  const stopCam = ()=>{
    if(stream){ stream.getTracks().forEach(t=>t.stop()); stream = null; }
    torchOn = false;
    btnTorch.style.background = 'rgba(0,0,0,.35)';
  };
  const closeDlg = ()=>{ stopCam(); dlg.close(); dlg.remove(); };

  const formatStamp = ()=>{
    const now = new Date();
    const tgl = now.toLocaleDateString('id-ID', { timeZone:'Asia/Jakarta', day:'2-digit', month:'2-digit', year:'numeric' });
    const jam = now.toLocaleTimeString('id-ID', { timeZone:'Asia/Jakarta', hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:false });
    return `${b.id} · ${U.nama} · ${tgl} ${jam} WIB`;
  };

  const startCamera = async (mode = facingMode)=>{
    facingMode = mode;
    capturedDataUrl = '';
    stopCam();
    c.hidden = true;
    v.hidden = false;
    reviewDrawer.hidden = true;
    shutterBar.hidden = false;
    hintWrap.hidden = false;

    const label = mode === 'user' ? 'Kamera Depan' : 'Kamera Belakang';
    modeEl.textContent = label;
    stEl.textContent = `Membuka ${label.toLowerCase()}...`;

    if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){
      stEl.textContent = 'Browser tidak mendukung akses kamera langsung.';
      return;
    }

    const attempts = [
      { video:{ facingMode:{ exact:mode } }, audio:false },
      { video:{ facingMode:{ ideal:mode } }, audio:false },
      { video:true, audio:false }
    ];

    for(const constraints of attempts){
      try{
        stream = await navigator.mediaDevices.getUserMedia(constraints);
        v.srcObject = stream;
        await v.play().catch(()=>{});
        const track = stream.getVideoTracks()[0];
        const trackName = (track?.label || label).toLowerCase();
        const isFront = mode === 'user' || /front|user|face|integrated|webcam/.test(trackName);
        v.style.transform = isFront ? 'scaleX(-1)' : 'none';
        modeEl.textContent = track?.label || label;
        stEl.textContent = 'Kamera aktif';
        return;
      }catch(_){}
    }

    stEl.textContent = 'Kamera gagal dibuka. Izinkan akses kamera di pengaturan browser lalu tutup/buka kembali.';
    toast('Kamera tidak dapat diakses.');
  };

  btnTorch.onclick = async ()=>{
    const track = stream?.getVideoTracks?.()[0];
    if(!track || !track.getCapabilities)return toast('Flash tidak didukung perangkat ini.');
    const caps = track.getCapabilities();
    if(!caps.torch)return toast('Flash tidak tersedia pada kamera ini.');
    try{
      torchOn = !torchOn;
      await track.applyConstraints({ advanced:[{ torch:torchOn }] });
      btnTorch.style.background = torchOn ? 'rgba(245,158,11,.85)' : 'rgba(0,0,0,.35)';
    }catch(_){ toast('Gagal mengubah status flash.'); }
  };

  $('#btnStampInfo', dlg).onclick = ()=> toast('Stempel waktu WIB otomatis tercetak pada hasil foto.');

  const capturePhoto = ()=>{
    if(!stream || !v.videoWidth)return toast('Kamera belum siap.');
    const w = v.videoWidth, h = v.videoHeight;
    c.width = w; c.height = h;
    const ctx = c.getContext('2d');
    if(v.style.transform.includes('scaleX(-1)')){ ctx.translate(w, 0); ctx.scale(-1, 1); }
    ctx.drawImage(v, 0, 0, w, h);
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    const stamp = formatStamp();
    const pad = Math.max(12, Math.round(w * 0.02));
    const fontSize = Math.max(14, Math.round(w * 0.022));
    ctx.font = `600 ${fontSize}px system-ui, sans-serif`;
    const textW = ctx.measureText(stamp).width;
    const boxH = fontSize + pad * 1.4;
    ctx.fillStyle = 'rgba(0,0,0,.62)';
    ctx.fillRect(pad, h - boxH - pad, Math.min(w - pad * 2, textW + pad * 1.6), boxH);
    ctx.fillStyle = '#fff';
    ctx.fillText(stamp, pad * 1.8, h - pad - fontSize * 0.35);

    capturedDataUrl = c.toDataURL('image/jpeg', 0.85);
    stopCam();
    v.hidden = true; c.hidden = false; shutterBar.hidden = true; hintWrap.hidden = true; reviewDrawer.hidden = false;
  };

  btnSnap.onclick = capturePhoto;
  btnRetake.onclick = ()=> startCamera(facingMode);
  btnSwitch.onclick = ()=> startCamera(facingMode === 'environment' ? 'user' : 'environment');
  $('#btnCloseCam', dlg).onclick = closeDlg;
  dlg.addEventListener('cancel', e=>{ e.preventDefault(); closeDlg(); });

  startCamera('environment');

  $('#btnSendReturn', dlg).onclick = ()=>{
    if(!capturedDataUrl)return toast('Ambil foto terlebih dahulu.');
    const kondisi = $('#retKondisiAwal', dlg).value;
    const catatan = ($('#retCatatanAwal', dlg).value||'').trim();
    const fInfo = typeof calcFine==='function' ? calcFine(b, kondisi) : { hariTelat:0, denda:0 };
    if(typeof setReturnInfo==='function'){
      setReturnInfo(b.id, {
        status: 'menunggu_verifikasi',
        foto: capturedDataUrl,
        sumberFoto: 'live_camera_only',
        kondisi,
        catatan,
        tanggalKembali: nowWIB().date,
        hariTelat: fInfo.hariTelat,
        denda: fInfo.denda,
        diajukanOleh: U.nama,
        diajukanPada: new Date().toISOString()
      });
    }
    toast(`Bukti pengembalian ${b.id} terkirim ke GA.`);
    closeDlg();
    riwayat();
  };
}

/* ===== Dashboard ===== */
function dash() {
  try {
    const m = Store.all().filter(b => b.pemohon.username === U.u);
    const t = nowWIB().date;
    const n = s => m.filter(b => s.includes(b.status)).length;
    const up = m.filter(b => b.status === 'disetujui' && rEnd(b.ruang) >= t)
      .sort((a, b) => rStart(a.ruang).localeCompare(rStart(b.ruang)));
    const seen = localStorage.getItem(seenKey(U)) || '';
    const logs = [];
    m.forEach(b => (b.log || []).slice(1).forEach(l => logs.push({ b, l })));
    logs.sort((a, b) => b.l.t.localeCompare(a.l.t));

    if($('#dash'))$('#dash').innerHTML =
      statCards([
        { n: m.length, l: 'Total pengajuan', c: 'hl' },
        { n: n(['menunggu_pj', 'menunggu_ga']), l: 'Sedang diproses' },
        { n: n(['disetujui']), l: 'Disetujui', c: 'hl' },
        { n: n(['ditolak_pj', 'ditolak_ga', 'dibatalkan']), l: 'Ditolak / dibatalkan' }
      ]) +
      `<div class="card" style="margin-bottom:16px"><h3>Pembaruan terbaru</h3>${
        logs.length
          ? `<ul style="margin:0;padding-left:18px">${
              logs.slice(0, 6).map(x =>
                `<li style="${x.l.t > seen ? 'font-weight:700' : ''}">${esc(x.b.id)} · ${esc(x.b.kegiatan.judul)} — ${esc((STATUS[x.l.status] || [x.l.status])[0])} <small style="color:var(--mute)">(${esc(fmtWaktu(x.l.t))})</small>${x.l.t > seen ? ' <span class="badge b-wait">baru</span>' : ''}</li>`
              ).join('')
            }</ul>`
          : '<div class="empty">Belum ada pembaruan.</div>'
      }</div>` +
      `<div class="dgrid"><div class="card"><h3>Peminjaman Anda yang akan datang</h3>${
        miniTable(up, [
          ['Kegiatan', b => esc(b.kegiatan.judul)],
          ['Ruang', b => esc(b.ruang.nama)],
          ['Waktu', b => esc(fmtRangeShort(b.ruang)) + '<br>' + esc(b.ruang.mulai) + '–' + esc(b.ruang.selesai)]
        ], 'Belum ada peminjaman yang disetujui. <a href="#" id="go2">Ajukan peminjaman pertama Anda</a>')
      }</div>
      <div class="card"><h3>Status pengajuan</h3>${
        barRows([
          { l: 'Menunggu Atasan', n: n(['menunggu_pj']), col: 'var(--gold)' },
          { l: 'Menunggu GA', n: n(['menunggu_ga']), col: 'var(--gold)' },
          { l: 'Disetujui', n: n(['disetujui']), col: 'var(--ok)' },
          { l: 'Ditolak', n: n(['ditolak_pj', 'ditolak_ga']), col: 'var(--bad)' },
          { l: 'Dibatalkan', n: n(['dibatalkan']), col: 'var(--mute)' }
        ])
      }
      <p style="color:var(--mute);font-size:13px">Pengajuan dibuka 08:00–17:00 WIB.</p><button class="btn or" id="go">Buat pengajuan baru</button></div></div>`;

    const _borrowedNow = typeof borrowedItemEntries === 'function' ? borrowedItemEntries(nowWIB().date) : [];
    const _borrowedHtml =
      `<div class="card" style="margin-top:16px"><h3>Barang sedang dipinjam (otomatis terhubung ke kode barang)</h3>` +
      (_borrowedNow.length
        ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Kode Barang</th><th>Nama Barang</th><th>Jumlah</th><th>Peminjam / Unit</th><th>Jadwal</th><th>Status</th></tr></thead><tbody>` +
          _borrowedNow.map(it =>
            `<tr><td><code>${esc(it.kode_barang)}</code></td><td>${esc(it.nama)}</td><td>${it.jumlah}</td><td>${esc(it.peminjam)} <small>(${esc(it.unit)})</small></td><td>${esc(it.tanggalAwal)}${it.mulai ? ' · ' + esc(it.mulai) + '–' + esc(it.selesai) : ''}</td><td>${esc((STATUS[it.status] || [it.status])[0])}</td></tr>`
          ).join('') +
          `</tbody></table></div>`
        : `<div class="empty">Belum ada barang yang sedang dipinjam pada tanggal ini.</div>`) +
      `</div>`;

    if($('#dash'))$('#dash').insertAdjacentHTML('beforeend', _borrowedHtml);
    if($('#go'))$('#go').onclick = () => show('form');
    if($('#go2'))$('#go2').onclick = e => { e.preventDefault(); show('form'); };
    if (logs.some(x => x.l.t > seen)) {
      localStorage.setItem(seenKey(U), new Date().toISOString());
      header();
    }
  } catch (err) {
    console.error('DASH_ERROR:', err);
    const el = $('#dash');
    if (el) el.innerHTML = `<div class="alert bad">Error Dashboard: ${esc(err.message || String(err))}</div>`;
  }
}

function show(t) {
  $$('.tabs button').forEach(x => x.classList.toggle('on', x.dataset.t === t));
  if($('#dash'))$('#dash').hidden = t !== 'dash';
  if($('#form'))$('#form').hidden = t !== 'form';
  if($('#riwayat'))$('#riwayat').hidden = t !== 'riwayat';
  if (t === 'form' && !sig && $('#sig')) sig = sigPad($('#sig'));
  if (t === 'riwayat') riwayat();
  if (t === 'dash') dash();
}

try {
  tabs(show);
  show('dash');
} catch (err) {
  console.error('INIT_ERROR:', err);
  dash();
}

if ($('#fasLainnya') && INV_LIST.length) {
  populateFasLainnyaOptions($('#fasLainnyaKat')?.value || '', $('#fasLainnyaJenis')?.value || '', true);
  syncFasLainnyaKategori();
  syncFasLainnyaStokMax();
}