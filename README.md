# Portofolio

- `index.html`: halaman utama
- `css/style.css`: semua gaya dan warna (lihat `:root` di baris atas)
- `js/data.js`: semua teks, proyek, keahlian, kontak (file yang paling sering diedit)
- `js/app.js`: kode yang menampilkan data (jarang perlu diubah)
- `img/`: foto dan screenshot (kecilkan dulu, maks. ~1600 px dan ~300 KB, format WebP/JPG)
- `proyek/`: satu halaman studi kasus per proyek

## Menambah proyek baru
1. Salin `proyek/forecast-bahan-baku.html`, ganti nama file dan isinya.
2. Di `js/data.js`, salin satu blok proyek dan isi `slug` dengan nama file tadi (tanpa `.html`).

## Publikasi
GitHub Pages: Settings > Pages > branch `main`. Atau hubungkan repository ke Netlify.

## Foto
- Foto profil: `img/foto.jpg`
- Foto proyek: folder `img/proyek/<slug>/`. Sampul kartu: isi `img: "sampul.webp"`; galeri: tambah `["01-nama.webp","keterangan"]` di `gallery` pada `js/data.js`.
- Proyek baru: salin `proyek/template-proyek.html` (ganti `data-slug` dan nama file), lalu tambahkan blok proyek di `js/data.js` dengan `slug` yang sama.
