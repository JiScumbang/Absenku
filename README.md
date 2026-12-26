# Hadir — Absensi

Aplikasi absensi web sederhana (satu halaman) dengan foto terstempel waktu dan lokasi GPS. Data disimpan di perangkat masing-masing lewat localStorage.

## Struktur file

- `index.html` — seluruh aplikasi (tampilan, gaya, dan logika)
- `manifest.json` — pengaturan pasang ke layar utama
- `icon.svg` — ikon aplikasi
- `README.md` — catatan ini

## Cara deploy ke Cloudflare Pages

1. Upload semua file di atas ke repository GitHub (root repo, bukan dalam folder).
2. Di Cloudflare: Workers & Pages > Create > Pages > Connect to Git, pilih repo ini.
3. Build command dikosongkan, output directory diisi `/` atau dibiarkan kosong.
4. Website aktif di `nama-proyek.pages.dev`.

Kamera dan GPS hanya berjalan di HTTPS. Alamat `pages.dev` sudah HTTPS, jadi tidak perlu pengaturan tambahan.

## Catatan

- Riwayat absensi tersimpan di browser perangkat. Kalau browser dibersihkan, data ikut hilang. Gunakan fitur CSV secara berkala.
- Nama default ada di `DEFAULT_STATE` di dalam `index.html`. Ubah sesuai kebutuhan.
