# Frontend Peminjaman Ruang & Barang — Politeknik CWE
Jalankan: buka folder di VS Code → install ekstensi **Live Server** → klik kanan `index.html` → *Open with Live Server*.
(Atau: `npx serve .` / `python -m http.server`.)

## Struktur
- `index.html` – beranda publik (ketersediaan ruang & barang, status Online/Offline)
- `login.html` – satu form masuk (peran dikenali otomatis); `register.html` – daftar khusus pemohon
- `pages/` – `pemohon`, `kaprodi`, `ga`
- `assets/js/data.js` – 55 ruangan & stok barang dari file Excel aset
- `assets/js/app.js` – jam operasional (CONFIG.OPEN/CLOSE), sesi, `Store` (sementara localStorage)

## Akun demo
Pemohon: daftar dulu di `register.html`. Tanpa daftar: atasan/atasan123 (kaprodi), ga/ga123
## Catatan
- Data tersimpan di localStorage browser (demo). Ganti objek `Store` & `Auth` di `app.js` dengan API backend.
- Ubah nomor WA security di `CONFIG.SECURITY_WA`. Pengiriman WA saat ini via tautan wa.me (otomatis penuh perlu WhatsApp API di backend).
