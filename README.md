# FindCafe

Landing page FindCafe untuk mengenalkan cara mencari kafe tempat belajar atau kerja di sekitar UI, Depok. Landing page menampilkan Beranda, Filter, dan Keramaian dari Proto Mahasiswa B08. Tombol **Buka prototipe** membuka versi Figma yang sama.

## Buka di browser

Buka `index.html` langsung dari folder proyek. Foto, font, dan demo tersedia dari berkas lokal.

## Pengembangan lokal

```sh
npm ci
npm run dev
```

Jalankan `npm run build` untuk membuat berkas produksi di `dist`. Gunakan `npm run preview` untuk membukanya secara lokal.

## Deploy ke Vercel

Impor repositori privat dari GitHub ke Vercel. Konfigurasi Vite, perintah build, dan folder keluaran sudah tersedia di `vercel.json`. Halaman ini berjalan tanpa environment variable atau basis data.

Setelah deploy produksi, buka URL publik di jendela tanpa login dan simpan URL yang berhasil diakses ke `link-landing-page.txt` untuk pengumpulan.
