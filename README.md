# Peminjaman Ruang & Barang — Politeknik CWE

Web statis (HTML/CSS/JS, tanpa build). Buka `index.html` lewat server statis (mis. `python3 -m http.server`).

## Peran & alur
Pemohon → **Atasan** (dipilih otomatis per unit/judul/ruang) → **GA** → **Security/OB**.

| Peran | Halaman | Fungsi |
|---|---|---|
| Pemohon | `pages/pemohon.html` | Ajukan (rentang tanggal, fasilitas + jadwal, tanda tangan), batalkan, ajukan ulang, unduh bukti, lihat pembaruan |
| Atasan | `pages/Atasan.html` | Setujui/tolak pengajuan unitnya saja (cocok per username) |
| GA | `pages/ga.html` | ACC akhir (cek bentrok & stok per rentang tanggal), WA ke Security/pemohon, arsip PDF/Excel, cadangan data |
| Security/OB | `pages/Security.html` | Daftar hari ini, catat kunci/barang diambil & dikembalikan, verifikasi bukti |
| Publik | `index.html`, `verifikasi.html` | Ketersediaan ruang/barang, cek keaslian bukti (No. Pengajuan + kode) |

## Aturan penting
- Pengajuan dibuka 08:00–17:00 WIB; tanggal awal minimal 2 hari kerja dari hari ini (dihitung di zona WIB).
- Tanggal penggunaan berupa rentang (`tanggalAwal`–`tanggalAkhir`); jam berlaku setiap hari. Bentrok & stok dicek di seluruh rentang.
- Pembatalan: pengajuan yang masih diproses kapan saja; yang sudah disetujui minimal H-1.
- Keyword routing dicocokkan per **kata utuh**; unit yang dipilih manual oleh pemohon mengalahkan deteksi otomatis.
- Bukti PDF (cetak → *Simpan sebagai PDF*) memuat tanda tangan pemohon, ACC elektronik atasan/GA, dan kode verifikasi.

## Konfigurasi
- `assets/js/app.js` → `CONFIG.SECURITY_WA` (format `62812…`, tanpa `+`/`0`), jam operasional.
- `assets/js/akun_atasan.js` → akun internal (hanya hash SHA-256). Pengguna mengganti sandi lewat menu **Ganti sandi**; akun yang masih memakai sandi awal melihat peringatan merah.
- Excel (.xlsx) memakai SheetJS dari cdnjs; jika offline, otomatis jatuh ke CSV.

## Keterbatasan (perlu backend untuk produksi)
Data masih di `localStorage` per-browser dan pemeriksaan peran hanya di sisi klien. Artinya pengajuan di satu komputer tidak terlihat di komputer lain, dan siapa pun yang membuka DevTools dapat mengubah data/peran. Selama belum ada backend, gunakan **GA → Download → Cadangkan/Pulihkan data (JSON)** untuk memindahkan data secara manual. Ganti `Store` dan `Auth` di `app.js` dengan pemanggilan API (autentikasi, validasi bentrok/stok, dan jam operasional di server) saat backend siap.

## Struktur
`index.html`, `login.html`, `register.html`, `verifikasi.html`, `pages/*.html`, `assets/js/{app,common-ui,data,akun_atasan,pemohon,pj,ga,security}.js`, `assets/css/style.css`.
