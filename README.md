# FindCafe

Landing page FindCafe untuk mengenalkan cara mencari kafe tempat belajar atau kerja di sekitar UI, Depok. Demo menampilkan Beranda, Filter, dan Situasi Café dari prototipe mahasiswa Iterasi 2. Tombol **Try FindCafe** membuka layar pilihan peran di Figma.

## Buka di browser

Buka `index.html` langsung dari folder proyek. Foto, font, dan demo tersedia dari berkas lokal.

## Pengembangan lokal

```sh
npm ci
npm run dev
```

Jalankan `npm run build` untuk membuat berkas produksi di `dist`. Gunakan `npm run preview` untuk membukanya secara lokal.

## GitHub Pages

Situs dipublikasikan melalui GitHub Actions setiap kali cabang `main` menerima commit. Workflow menjalankan `npm ci`, membangun situs, lalu mengunggah folder `dist` ke GitHub Pages.

[Buka landing page FindCafe](https://haekalhdn.github.io/findcafe-landing/)
