(function () {
  // 28 Pimpinan Unit/Prodi + 1 Akun Umum/GA = 29 akun terintegrasi (diselaraskan dengan Daftar_Nama_dan_Jabatan_Pimpinan_Unit_MPOMB.xlsx)
  const AKUN_LOKAL_CWE = [
    {
      no: 1,
      username: 'direktur',
      password: 'Cwe@2026',
      nama: 'Ir. St. Nugroho Kristono, M.T.',
      role: 'atasan',
      unit: 'Pimpinan',
      jabatan: 'Direktur',
      email: 'direktur@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      no: 2,
      username: 'wadir1',
      password: 'Cwe@2026',
      nama: 'Ahmad Mahfud, S.T., M.T., I.P.M.',
      role: 'atasan',
      unit: 'Pimpinan',
      jabatan: 'Wakil Direktur I',
      email: 'wadir1@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      no: 3,
      username: 'wadir2',
      password: 'Cwe@2026',
      nama: 'Y.B. Rodjimin, S.E., M.M.',
      role: 'atasan',
      unit: 'Pimpinan',
      jabatan: 'Wakil Direktur II',
      email: 'wadir2@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      no: 4,
      username: 'wadir3',
      password: 'Cwe@2026',
      nama: 'Ir. Rufinusta Sinuraya, M.M.',
      role: 'atasan',
      unit: 'Pimpinan',
      jabatan: 'Wakil Direktur III',
      email: 'wadir3@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      no: 5,
      username: 'wadir4',
      password: 'Cwe@2026',
      nama: 'Dr. Aang Kuvaini, S.Hut., M.Si.',
      role: 'atasan',
      unit: 'Pimpinan',
      jabatan: 'Wakil Direktur IV',
      email: 'wadir4@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      no: 6,
      username: 'ppm',
      password: 'Cwe@2026',
      nama: 'Iin Nuraeni, S.A.B.',
      role: 'atasan',
      unit: 'Unit Pendukung Tri Dharma',
      jabatan: 'Kepala Pusat Penjaminan Mutu (PPM)',
      email: 'ppm@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      no: 7,
      username: 'pppm',
      password: 'Cwe@2026',
      nama: 'Sylvia Madusari, S.P., M.Si., Ph.D.',
      role: 'atasan',
      unit: 'Unit Pendukung Tri Dharma',
      jabatan: 'Kepala Pusat Penelitian dan Pengabdian Kepada Masyarakat (PPPM)',
      email: 'pppm@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      no: 8,
      username: 'labdasar',
      password: 'Cwe@2026',
      nama: 'Asyhar Sururi Juniarwan, S.T., M.Eng.',
      role: 'atasan',
      unit: 'Unit Pendukung Tri Dharma',
      jabatan: 'Kepala Laboratorium Dasar',
      email: 'labdasar@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      no: 9,
      username: 'labterapan',
      password: 'Cwe@2026',
      nama: 'Fransiska Natalia Purba, S.P., M.Si.',
      role: 'atasan',
      unit: 'Unit Pendukung Tri Dharma',
      jabatan: 'Kepala Laboratorium Terapan',
      email: 'labterapan@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      no: 10,
      username: 'kebunpercobaan',
      password: 'Cwe@2026',
      nama: 'Ebenezer Muaratama Sibarani, S.P., M.Si.',
      role: 'atasan',
      unit: 'Unit Pendukung Tri Dharma',
      jabatan: 'Kepala Kebun Percobaan',
      email: 'kebunpercobaan@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      no: 11,
      username: 'workshop',
      password: 'Cwe@2026',
      nama: 'Yudi Dermawan, S.T., M.M.',
      role: 'atasan',
      unit: 'Unit Pendukung Tri Dharma',
      jabatan: 'Kepala Workshop',
      email: 'workshop@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      no: 12,
      username: 'baa',
      password: 'Cwe@2026',
      nama: 'Sufiyanti, S.E., M.M.',
      role: 'atasan',
      unit: 'Unit Pendukung Tri Dharma',
      jabatan: 'Kepala Bagian Administrasi Akademik (BAA)',
      email: 'baa@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      no: 13,
      username: 'keuangan',
      password: 'Cwe@2026',
      nama: 'Muqtasidah, S.E., M.Ak.',
      role: 'atasan',
      unit: 'Unit Pendukung Tri Dharma',
      jabatan: 'Kepala Bagian Akuntansi dan Keuangan',
      email: 'keuangan@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      no: 14,
      username: 'sdm',
      password: 'Cwe@2026',
      nama: 'Isnainny, S.A.B., M.A.B.',
      role: 'atasan',
      unit: 'Unit Pendukung Tri Dharma',
      jabatan: 'Kepala Bagian Sumber Daya Manusia (SDM)',
      email: 'sdm@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      no: 15,
      username: 'kemahasiswaan',
      password: 'Cwe@2026',
      nama: 'Febrianto Edwin Kusuma, S.Psi.',
      role: 'atasan',
      unit: 'Unit Pendukung Tri Dharma',
      jabatan: 'Kepala Bagian Kemahasiswaan & Alumni',
      email: 'kemahasiswaan@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      no: 16,
      username: 'uptkomputer',
      password: 'Cwe@2026',
      nama: 'Mutiah Khairani, S.Kom.',
      role: 'atasan',
      unit: 'Unit Pendukung Tri Dharma',
      jabatan: 'Kepala UPT Komputer',
      email: 'uptkomputer@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      no: 17,
      username: 'perpustakaan',
      password: 'Cwe@2026',
      nama: 'Istiqomah, S.IP.',
      role: 'atasan',
      unit: 'Unit Pendukung Tri Dharma',
      jabatan: 'Kepala UPT Perpustakaan',
      email: 'perpustakaan@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      no: 18,
      username: 'marketingadmisi',
      password: 'Cwe@2026',
      nama: 'Alisa Haningdya Putri, A.Md.',
      role: 'atasan',
      unit: 'Unit Pendukung Tri Dharma',
      jabatan: 'Kepala Bagian Marketing dan Admisi',
      email: 'marketingadmisi@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      
  no: 19,
  username: 'ga',
  password: 'Cwe@2026',
  nama: 'Dedy Suryanto, A.Md.',
  role: 'ga',
  unit: 'Unit Pendukung Tri Dharma',
  jabatan: 'Kepala Bagian Umum',
  email: 'umum@poltekcwe.ac.id',
  eskalasiKe: null

    },
    {
      no: 20,
      username: 'logistik',
      password: 'Cwe@2026',
      nama: 'Mercy Nurhayati, A.Md.',
      role: 'atasan',
      unit: 'Unit Pendukung Tri Dharma',
      jabatan: 'Kepala Bagian Pembelian & Logistik',
      email: 'logistik@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      no: 21,
      username: 'kerjasama',
      password: 'Cwe@2026',
      nama: 'Elisabet Susilowati Handayani, S.E.',
      role: 'atasan',
      unit: 'Unit Pendukung Tri Dharma',
      jabatan: 'Kepala Bagian Kerja Sama',
      email: 'kerjasama@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      no: 22,
      username: 'sekdir',
      password: 'Cwe@2026',
      nama: 'Wardah Agus Setiyani, A.Md.',
      role: 'atasan',
      unit: 'Unit Pendukung Tri Dharma',
      jabatan: 'Sekretaris Direksi',
      email: 'sekdir@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      no: 23,
      username: 'kajur',
      password: 'Cwe@2026',
      nama: 'Yuliyanto, S.Si., M.Si.',
      role: 'atasan',
      unit: 'Jurusan dan Program Studi',
      jabatan: 'Ketua Jurusan',
      email: 'kajur@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      no: 24,
      username: 'kaprodi_bpks',
      password: 'Cwe@2026',
      nama: 'Sylvia Madusari, S.Si., M.Si., Ph.D.',
      role: 'atasan',
      unit: 'Jurusan dan Program Studi',
      jabatan: 'Kepala Program Studi D3 - Budidaya Perkebunan Kelapa Sawit',
      email: 'kaprodi.bpks@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      no: 25,
      username: 'kaprodi_ml',
      password: 'Cwe@2026',
      nama: 'Ir. M. Hudori, S.T., M.T., I.P.M.',
      role: 'atasan',
      unit: 'Jurusan dan Program Studi',
      jabatan: 'Kepala Program Studi D3 - Manajemen Logistik',
      email: 'kaprodi.ml@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      no: 26,
      username: 'kaprodi_phpks',
      password: 'Cwe@2026',
      nama: 'Yudi Dermawan, S.T., M.M.',
      role: 'atasan',
      unit: 'Jurusan dan Program Studi',
      jabatan: 'Kepala Program Studi D3 - Pengolahan Hasil Perkebunan Kelapa Sawit',
      email: 'kaprodi.phpks@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      no: 27,
      username: 'kaprodi_tptp',
      password: 'Cwe@2026',
      nama: 'Halida Adistya Putri, S.P., M.Si.',
      role: 'atasan',
      unit: 'Jurusan dan Program Studi',
      jabatan: 'Kepala Program Studi D4 - Teknologi Produksi Tanaman Perkebunan',
      email: 'kaprodi.tptp@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      no: 28,
      username: 'kaprodi_trpl',
      password: 'Cwe@2026',
      nama: 'Azhar Basyir Rantawi, S.T.P., M.Eng.',
      role: 'atasan',
      unit: 'Jurusan dan Program Studi',
      jabatan: 'Kepala Program Studi D4 - Teknologi Rekayasa Perangkat Lunak',
      email: 'kaprodi.trpl@poltekcwe.ac.id',
      eskalasiKe: null
    },
    {
      no: 29,
      username: 'ga',
      password: 'Cwe@2026',
      nama: 'Dedi Suryanto, A.Md.',
      role: 'ga',
      unit: 'Unit Pendukung Tri Dharma',
      jabatan: 'General Affair / Kepala Bagian Umum',
      email: 'ga@poltekcwe.ac.id',
      eskalasiKe: null
    }
  ];

  function seedAkunLokal() {
    window.AKUN_LOKAL_CWE = AKUN_LOKAL_CWE;

    try {
      const storageKey = 'cwe_akun_lokal_users';
      const map = new Map();
      AKUN_LOKAL_CWE.forEach((acc) => {
        map.set(String(acc.username).toLowerCase(), acc);
      });
      localStorage.setItem(storageKey, JSON.stringify(Array.from(map.values())));
    } catch (_) {}
  }

  seedAkunLokal();
})();
