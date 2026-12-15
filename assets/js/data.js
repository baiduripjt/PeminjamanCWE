// Data diambil dari Aset_Gedung_1 & Aset_Gedung_2 (2027)
const ROOMS = [
  // --- GEDUNG 1 ---
  { id: 1, name: 'Ruang Kelas 3.2 Gd 1', gedung: 'Gedung 1', jenis: 'Kelas', seats: 36 },
  { id: 2, name: 'Ruang Kelas 3.5 Gd 1', gedung: 'Gedung 1', jenis: 'Kelas', seats: 36 },
  { id: 3, name: 'Ruangan rapat Gedung 1 lantai 2', gedung: 'Gedung 1', jenis: 'Rapat', seats: 35 },
  { id: 4, name: 'Ruangan Rapat lantai 1', gedung: 'Gedung 1', jenis: 'Rapat', seats: 8 },
  { id: 5, name: 'Lab Pergudangan 3.1', gedung: 'Gedung 1', jenis: 'Lab', seats: 1 },
  { id: 6, name: 'Ruangan Lab Biologi 3.7', gedung: 'Gedung 1', jenis: 'Lab', seats: 20 },
  { id: 7, name: 'Ruangan Bem 4.1', gedung: 'Gedung 1', jenis: 'Lainnya', seats: 54 },
  { id: 8, name: 'Ruangan HIMATPHP 4.3', gedung: 'Gedung 1', jenis: 'Lainnya', seats: 6 },
  { id: 9, name: 'Ruangan HIMATRPL 4.4', gedung: 'Gedung 1', jenis: 'Lainnya', seats: 4 },
  { id: 10, name: 'Ruangan UKMPSHT .4.5', gedung: 'Gedung 1', jenis: 'Lainnya', seats: 2 },
  { id: 11, name: 'Ruangan UKMBENGKEL SENI 4.6', gedung: 'Gedung 1', jenis: 'Lainnya', seats: 10 },
  { id: 12, name: 'Ruangan Fitnes 4.7', gedung: 'Gedung 1', jenis: 'Lainnya', seats: 20 },
  { id: 13, name: 'Ruangan PMPK 3.3 dan 3.4', gedung: 'Gedung 1', jenis: 'Lainnya', seats: 78 },
  { id: 14, name: 'Ruangan Mapala 3.6', gedung: 'Gedung 1', jenis: 'Lainnya', seats: 20 },
  { id: 15, name: 'Ruangan HIMATPTP 3.8', gedung: 'Gedung 1', jenis: 'Lainnya', seats: 27 },
  { id: 16, name: 'Kantin lt.1', gedung: 'Gedung 1', jenis: 'Lainnya', seats: 25 },
  { id: 17, name: 'Ruangan serbaguna', gedung: 'Gedung 1', jenis: 'Lainnya', seats: 20 },
  { id: 18, name: 'Workshop', gedung: 'Gedung 1', jenis: 'Lainnya', seats: 4 },
  { id: 19, name: 'Workshop lt. 2', gedung: 'Gedung 1', jenis: 'Lainnya', seats: 20 },

<<<<<<< HEAD
  // --- LAPANGAN SARANA ---
  // --- PRASARANA ---
 // --- PRASARANA ---
  { id: 20, name: 'Lapangan Sarana', gedung: 'Lapangan Sarana', jenis: 'Ruangan Terbuka', seats: 0 },
=======
  // --- LAPANGAN SARANA / PRASARANA ---
  { id: 20, name: 'Ruangan Terbuka-Lapangan', gedung: 'Prasarana', jenis: 'Ruangan Terbuka', seats: 5 },

>>>>>>> 0b8c15b75263d3bf8ceb4064e1d313358c8fcab5
  // --- GEDUNG 2 ---
  { id: 21, name: 'Ruangan Kelas 8.1', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 22, name: 'Ruangan Kelas 8.2', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 23, name: 'Ruangan Kelas 8.4', gedung: 'Gedung 2', jenis: 'Kelas', seats: 39 },
  { id: 24, name: 'Ruangan Kelas 8.5', gedung: 'Gedung 2', jenis: 'Kelas', seats: 39 },
  { id: 25, name: 'Ruangan Kelas 8.6', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 26, name: 'Ruangan Kelas 8.7', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 27, name: 'Ruangan Kelas 7.2', gedung: 'Gedung 2', jenis: 'Kelas', seats: 35 },
  { id: 28, name: 'Ruangan Kelas 7.4', gedung: 'Gedung 2', jenis: 'Kelas', seats: 41 },
  { id: 29, name: 'Ruangan Kelas 7.5', gedung: 'Gedung 2', jenis: 'Kelas', seats: 37 },
  { id: 30, name: 'Ruangan Kelas 6.1', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 31, name: 'Ruangan Kelas 6.2', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 32, name: 'Ruangan Kelas 6.4', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 33, name: 'Ruangan Kelas 6.5', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 34, name: 'Ruangan Kelas 6.7', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 35, name: 'Ruangan kelas 5.1', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 36, name: 'Ruangan kelas 5.2', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 37, name: 'Ruangan Kelas 5.3', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 38, name: 'Ruangan Kelas 5.4', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 39, name: 'Ruangan Kelas 5.5', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 40, name: 'Ruangan Kelas 5.6', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 41, name: 'Ruangan Kelas 4.1', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 42, name: 'Ruangan Kelas 4.2', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 43, name: 'Ruangan kelas 4.3', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 44, name: 'Ruangan Kelas 4.4', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 45, name: 'Ruangan kelas 4.5', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 46, name: 'Ruangan Kelas 4.6', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 47, name: 'Ruangan Kelas 4.7', gedung: 'Gedung 2', jenis: 'Kelas', seats: 34 },
  { id: 48, name: 'Ruangan Kelas 3.1', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 49, name: 'Ruangan Kelas 3.2', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 50, name: 'Ruangan kelas 3.3', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 51, name: 'Ruangan Kelas 3.4', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 52, name: 'Ruangan kelas 3.5', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 53, name: 'Ruangan Kelas 3.6', gedung: 'Gedung 2', jenis: 'Kelas', seats: 36 },
  { id: 54, name: 'Ruangan Rapat 7.3', gedung: 'Gedung 2', jenis: 'Rapat', seats: 21 },
  { id: 55, name: 'Ruangan Rapat lt.7', gedung: 'Gedung 2', jenis: 'Rapat', seats: 20 },
  { id: 56, name: 'Ruangan Rapat lt.3', gedung: 'Gedung 2', jenis: 'Rapat', seats: 5 },
  { id: 57, name: 'Ruangan rapat lt.6', gedung: 'Gedung 2', jenis: 'Rapat', seats: 20 },
  { id: 58, name: 'Ruangan Rapat lt.5', gedung: 'Gedung 2', jenis: 'Rapat', seats: 6 },
  { id: 59, name: 'Ruangan Rapat rektorat lt.2', gedung: 'Gedung 2', jenis: 'Rapat', seats: 8 },
  { id: 60, name: 'Ruangan lab Komputer 8', gedung: 'Gedung 2', jenis: 'Lab', seats: 40 },
  { id: 61, name: 'Ruangan Lab Jarkom', gedung: 'Gedung 2', jenis: 'Lab', seats: 13 },
  { id: 62, name: 'Ruangan Kultur Jaringan 2.2', gedung: 'Gedung 2', jenis: 'Lab', seats: 40 },
  { id: 63, name: 'Ruangan Lab Kimia 2.4', gedung: 'Gedung 2', jenis: 'Lab', seats: 36 },
  { id: 64, name: 'Ruangan Lab Fisika 2.5', gedung: 'Gedung 2', jenis: 'Lab', seats: 39 },
  { id: 65, name: 'Ruangan Lab Biologi 2.6', gedung: 'Gedung 2', jenis: 'Lab', seats: 34 },
  { id: 66, name: 'Ruangan Metrologi 2.7', gedung: 'Gedung 2', jenis: 'Lab', seats: 6 },
  { id: 67, name: 'Ruangan Baktery 2.7', gedung: 'Gedung 2', jenis: 'Lab', seats: 20 },
  { id: 68, name: 'Ruangan Biorektor 2.7', gedung: 'Gedung 2', jenis: 'Lab', seats: 20 },
  { id: 69, name: 'Ruangan Mikrologi 2.8', gedung: 'Gedung 2', jenis: 'Lab', seats: 3 },
  { id: 70, name: 'Ruangan Lab Komputer lt.1', gedung: 'Gedung 2', jenis: 'Lab', seats: 41 },
  { id: 71, name: 'Ruangan Transfer lt.6', gedung: 'Gedung 2', jenis: 'Lab', seats: 1 },
  { id: 72, name: 'Ruangan Kultur Jaringan lt.6', gedung: 'Gedung 2', jenis: 'Lab', seats: 20 },
  { id: 73, name: 'Auditorium', gedung: 'Gedung 2', jenis: 'Auditorium', seats: 264 },
  { id: 74, name: 'Perpustakaan lt 1', gedung: 'Gedung 2', jenis: 'Lainnya', seats: 73 },
  { id: 75, name: 'Ruangan BAAK', gedung: 'Gedung 2', jenis: 'Lainnya', seats: 4 },
  { id: 76, name: 'Ruangan Podcast', gedung: 'Gedung 2', jenis: 'Lainnya', seats: 5 }
<<<<<<< HEAD
]

=======
];

// Fasilitas utama yang tampil sebagai kartu di index.html
>>>>>>> 0b8c15b75263d3bf8ceb4064e1d313358c8fcab5
const EQUIPMENT = [
  { id: 'proyektor', name: 'LCD Projector / TV', total: 45 },
  { id: 'laptop', name: 'Laptop', total: 20 },
  { id: 'mic', name: 'Microphone / Sound System', total: 30 },
  { id: 'papan_tulis', name: 'Papan Tulis / Spidol', total: 50 },
  { id: 'kabel_roll', name: 'Kabel Roll / Terminal Listrik', total: 35 }
];

// Data dari Dataset Inventaris CWE.xlsx (tidak ditampilkan sebagai kartu berlebih di index.html)
const INVENTARIS_CWE = [
  { id: 'bor_duduk', name: 'Bor Duduk', kategori: 'Alat Bengkel', total: 1 },
  { id: 'bor_tangan', name: 'Bor Tangan', kategori: 'Alat Bengkel', total: 1 },
  { id: 'gerinda', name: 'Gerinda', kategori: 'Alat Bengkel', total: 1 },
  { id: 'gerinda_tangan', name: 'Gerinda Tangan', kategori: 'Alat Bengkel', total: 1 },
  { id: 'kaca_mata_las', name: 'Kaca mata las', kategori: 'Alat Bengkel', total: 17 },
  { id: 'kunci_set_pasring', name: 'Kunci Set Pasring', kategori: 'Alat Bengkel', total: 2 },
  { id: 'mph_4331_matsumoto_bor_tanah', name: 'MPH 4331 Matsumoto Bor Tanah', kategori: 'Alat Bengkel', total: 1 },
  { id: 'mesin_inpek_rens', name: 'Mesin Inpek Rens', kategori: 'Alat Bengkel', total: 1 },
  { id: 'mesin_las', name: 'Mesin Las', kategori: 'Alat Bengkel', total: 4 },
  { id: 'mesin_power_drill_fp0525p', name: 'Mesin Power Drill FP0525P', kategori: 'Alat Bengkel', total: 1 },
  { id: 'obeng_set', name: 'Obeng Set', kategori: 'Alat Bengkel', total: 2 },
  { id: 'palu', name: 'Palu', kategori: 'Alat Bengkel', total: 4 },
  { id: 'palu_godam', name: 'Palu Godam', kategori: 'Alat Bengkel', total: 3 },
  { id: 'tanika_drilling_machine', name: 'Tanika Drilling Machine', kategori: 'Alat Bengkel', total: 1 },
  { id: 'tasco_gergaji_mesin_powerdex', name: 'Tasco Gergaji Mesin Powerdex', kategori: 'Alat Bengkel', total: 1 },
  { id: 'tasco_mist_blower_md_160', name: 'Tasco Mist Blower MD 160', kategori: 'Alat Bengkel', total: 1 },
  { id: 'tasco_mist_blower_mtf_700', name: 'Tasco Mist Blower MTF 700', kategori: 'Alat Bengkel', total: 1 },
  { id: 'trafo_las', name: 'Trafo Las', kategori: 'Alat Bengkel', total: 3 },

  { id: 'angkong', name: 'Angkong', kategori: 'Alat Praktikum Kebun', total: 9 },
  { id: 'apron', name: 'Apron', kategori: 'Alat Praktikum Kebun', total: 10 },
  { id: 'arit', name: 'Arit', kategori: 'Alat Praktikum Kebun', total: 13 },
  { id: 'batu_asa', name: 'Batu Asa', kategori: 'Alat Praktikum Kebun', total: 10 },
  { id: 'blencong', name: 'Blencong', kategori: 'Alat Praktikum Kebun', total: 9 },
  { id: 'cangkul', name: 'Cangkul', kategori: 'Alat Praktikum Kebun', total: 40 },
  { id: 'cangkul_dodos', name: 'Cangkul Dodos', kategori: 'Alat Praktikum Kebun', total: 12 },
  { id: 'dodos', name: 'Dodos', kategori: 'Alat Praktikum Kebun', total: 21 },
  { id: 'egrek', name: 'Egrek', kategori: 'Alat Praktikum Kebun', total: 15 },
  { id: 'gancu', name: 'Gancu', kategori: 'Alat Praktikum Kebun', total: 32 },
  { id: 'garpu_tanah', name: 'Garpu Tanah', kategori: 'Alat Praktikum Kebun', total: 10 },
  { id: 'golok', name: 'Golok', kategori: 'Alat Praktikum Kebun', total: 5 },
  { id: 'kaca_mata_panen', name: 'Kaca Mata Panen', kategori: 'Alat Praktikum Kebun', total: 38 },
  { id: 'kapak', name: 'Kapak', kategori: 'Alat Praktikum Kebun', total: 16 },
  { id: 'kenapsack', name: 'Kenapsack', kategori: 'Alat Praktikum Kebun', total: 24 },
  { id: 'koret', name: 'Koret', kategori: 'Alat Praktikum Kebun', total: 13 },
  { id: 'linggis', name: 'Linggis', kategori: 'Alat Praktikum Kebun', total: 8 },
  { id: 'masker_semprot', name: 'Masker Semprot', kategori: 'Alat Praktikum Kebun', total: 6 },
  { id: 'mata_pisau_egrek', name: 'Mata Pisau Egrek', kategori: 'Alat Praktikum Kebun', total: 20 },
  { id: 'meteran', name: 'Meteran', kategori: 'Alat Praktikum Kebun', total: 2 },
  { id: 'parang_pendek', name: 'Parang Pendek', kategori: 'Alat Praktikum Kebun', total: 9 },
  { id: 'parang_panjang', name: 'Parang panjang', kategori: 'Alat Praktikum Kebun', total: 13 },
  { id: 'pipa_egrek_panjang', name: 'Pipa Egrek Panjang', kategori: 'Alat Praktikum Kebun', total: 10 },
  { id: 'pipa_egrek_pendek', name: 'Pipa Egrek Pendek', kategori: 'Alat Praktikum Kebun', total: 34 },
  { id: 'skop', name: 'Skop', kategori: 'Alat Praktikum Kebun', total: 7 },
  { id: 'skop_mini', name: 'Skop Mini', kategori: 'Alat Praktikum Kebun', total: 13 },
  { id: 'timbangan', name: 'Timbangan', kategori: 'Alat Praktikum Kebun', total: 5 },
  { id: 'tojok', name: 'Tojok', kategori: 'Alat Praktikum Kebun', total: 20 },

  { id: 'live_sound', name: 'Live Sound', kategori: 'Audio', total: 1 },
  { id: 'mic_unit', name: 'Mic', kategori: 'Audio', total: 12 },
  { id: 'microphone_wireless', name: 'Microphone Wireless', kategori: 'Audio', total: 2 },
  { id: 'mixer', name: 'Mixer', kategori: 'Audio', total: 2 },
  { id: 'power', name: 'Power', kategori: 'Audio', total: 3 },
  { id: 'sound_system', name: 'Sound System', kategori: 'Audio', total: 7 },
  { id: 'speaker', name: 'Speaker', kategori: 'Audio', total: 7 },
  { id: 'stand_mic', name: 'Stand Mic', kategori: 'Audio', total: 7 },

  { id: 'headphone', name: 'Headphone', kategori: 'Multimedia', total: 4 },
  { id: 'kamera', name: 'Kamera', kategori: 'Multimedia', total: 2 },
  { id: 'lampu_studio', name: 'Lampu Studio', kategori: 'Multimedia', total: 2 },

  { id: 'karpet_merah', name: 'Karpet Merah', kategori: 'Perlengkapan Acara', total: 1 },
  { id: 'kursi_acara', name: 'Kursi Acara', kategori: 'Perlengkapan Acara', total: 264 },
  { id: 'meja_pingpong', name: 'Meja Pingpong', kategori: 'Perlengkapan Acara', total: 1 },
  { id: 'mimbar', name: 'Mimbar', kategori: 'Perlengkapan Acara', total: 2 },
  { id: 'panggung', name: 'Panggung', kategori: 'Perlengkapan Acara', total: 1 },
  { id: 'troli', name: 'Troli', kategori: 'Perlengkapan Acara', total: 3 },

  { id: 'layar_proyektor', name: 'Layar Proyektor', kategori: 'Presentasi', total: 7 },
  { id: 'proyektor_barang', name: 'Proyektor', kategori: 'Presentasi', total: 11 }
];

<<<<<<< HEAD
const ALL_ITEMS=[...EQUIPMENT,...INVENTARIS_CWE];
=======
function getAllEquipmentPool() {
  const extra = typeof INVENTARIS_CWE !== 'undefined' && Array.isArray(INVENTARIS_CWE) ? INVENTARIS_CWE : [];
  return [...EQUIPMENT, ...extra];
}

function getEquipmentWithStock(items = EQUIPMENT) {
  const list = typeof Store !== 'undefined' && typeof Store.all === 'function' ? Store.all() : [];
  const statusAktif = ['menunggu_pj', 'menunggu_ga', 'disetujui', 'disetujui_ga', 'acc_ga'];
  const terpakaiById = {};
  const terpakaiByName = {};

  list.forEach((req) => {
    const st = String(req?.status || '').toLowerCase();
    if (!statusAktif.includes(st)) return;
    const fas = Array.isArray(req?.fasilitas) ? req.fasilitas : [];
    fas.forEach((f) => {
      const qty = Math.max(0, Number(f?.jumlah || 0));
      if (!qty) return;
      if (f?.id) terpakaiById[f.id] = (terpakaiById[f.id] || 0) + qty;
      if (f?.nama) {
        const k = String(f.nama).trim().toLowerCase();
        terpakaiByName[k] = (terpakaiByName[k] || 0) + qty;
      }
    });
  });

  return items.map((eq) => {
    const byId = terpakaiById[eq.id] || 0;
    const byName = terpakaiByName[String(eq.name || '').trim().toLowerCase()] || 0;
    const dipinjam = Math.min(Number(eq.total || 0), Math.max(byId, byName));
    const tersedia = Math.max(0, Number(eq.total || 0) - dipinjam);
    return { ...eq, dipinjam, tersedia };
  });
}

function getDashboardBarangSummary() {
  const allStock = getEquipmentWithStock(getAllEquipmentPool());
  const totalBarang = allStock.reduce((acc, x) => acc + Number(x.total || 0), 0);
  const barangDipinjam = allStock.reduce((acc, x) => acc + Number(x.dipinjam || 0), 0);
  const barangTersedia = Math.max(0, totalBarang - barangDipinjam);
  return { totalBarang, barangTersedia, barangDipinjam, items: allStock };
}
>>>>>>> 0b8c15b75263d3bf8ceb4064e1d313358c8fcab5
