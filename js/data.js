/* ============ EDIT DATA DI SINI ============
   Semua teks dalam [kurung siku] adalah placeholder. Ganti dengan data asli. */
const D = {
  name: "Nama Lengkap",
  initials: "NL",
  photo: "", /* mis. "img/foto.jpg" */
  lenses: {
    da:  { label: "Data Analyst", role: "Data Analyst",
           sum: "Saya mengubah data operasional menjadi keputusan yang bisa dipertanggungjawabkan: dari pembersihan data, analisis, sampai dashboard yang dipakai tim. [Tambahkan 1 kalimat tentang spesialisasi atau industri.]" },
    ops: { label: "Operasional & Produksi", role: "Operasional dan Produksi",
           sum: "Saya menggabungkan pengalaman mengelola pabrik dengan pendekatan berbasis data untuk menekan susut, menjaga stok, dan mempercepat produksi. [Sesuaikan dengan posisi yang dilamar.]" },
    gen: { label: "Umum", role: "Profesional Bisnis dan Analitik",
           sum: "Profesional dengan latar belakang usaha manufaktur, organisasi, dan analisis data. [Tulis ringkasan 2 kalimat tentang nilai utama Anda.]" }
  },
  exp: [
    { role: "Pemilik dan Pengelola Usaha Manufaktur", org: "[Nama usaha], Indonesia", per: "[Tahun mulai] – sekarang",
      pts: ["[Tulis tanggung jawab utama, mis. mengelola produksi dan stok untuk 8 varian produk.]",
            "[Tulis pencapaian terukur, mis. menurunkan susut produksi sebesar X%.]",
            "[Tulis pemakaian data atau alat analisis dalam pengambilan keputusan.]"] },
    { role: "Anggota Divisi Media dan Komunikasi", org: "IKAMUBA (Ikatan Alumni Muhammadiyah Boarding School Ki Bagus Hadikusumo)", per: "[Periode]",
      pts: ["[Tulis program yang dijalankan, mis. branding kepengurusan, kartu alumni, desain hari besar.]",
            "[Tulis hasil atau dampak program.]"] }
  ],
  edu: [
    { t: "S1 [Program Studi]", s: "[Nama Universitas]", p: "[Tahun] – [Tahun]", n: "IPK [0,00] / 4,00" },
    { t: "[SMA/SMK/Pesantren]", s: "[Nama Sekolah]", p: "[Tahun] – [Tahun]", n: "" }
  ],
  cert: [
    { t: "[Nama Sertifikasi 1]", s: "[Penerbit]", p: "[Tahun]", u: "#" },
    { t: "[Nama Sertifikasi 2]", s: "[Penerbit]", p: "[Tahun]", u: "#" },
    { t: "[Nama Sertifikasi 3]", s: "[Penerbit]", p: "[Tahun]", u: "#" }
  ],
  /* level: 1 sampai 5 */
  skills: {
    "Analisis data": [["SQL","Query, join, agregasi",3],["Excel lanjutan","Pivot, formula, model forecast",5],["Python (pandas)","Pembersihan dan eksplorasi data",3],["Statistik dasar","Deskriptif, tren, forecasting",4]],
    "Visualisasi": [["Dashboard Excel","Ringkasan KPI operasional",4],["Power BI / Looker Studio","[Isi level sesuai kemampuan]",3],["Penyajian data","Slide dan laporan untuk manajemen",4]],
    "Pendukung": [["Manajemen operasional","Produksi, stok, SLA",5],["Komunikasi dan presentasi","Menyusun narasi dari data",4],["HTML, CSS, JavaScript","Web statis dan dashboard sederhana",3]]
  },
  /* slug = nama file di folder proyek/ (tanpa .html); img = gambar sampul kartu, mis. "img/dashboard.webp" */
  /* lens: fokus portofolio tempat proyek ini paling relevan */
  projects: [
    { t: "Model forecast bahan baku pabrik", slug: "forecast-bahan-baku", img: "", c: "Forecasting", lens: ["da","ops"], tags: ["Excel","Forecasting","Inventory"],
      d: "Model Excel untuk memprediksi kebutuhan bahan baku produksi permen.",
      masalah: "[Jelaskan masalah, mis. pembelian bahan baku sering tidak sesuai kebutuhan.]", peran: "[Peran Anda, mis. perancang model dan pengguna utama.]",
      pendekatan: "[Data yang dipakai, metode perhitungan, asumsi.]", hasil: "[Hasil terukur, mis. kekurangan stok turun X%.]" },
    { t: "Model Coverage Days Stock (CDS)", slug: "coverage-days-stock", img: "", c: "Operasional", lens: ["ops","da"], tags: ["Excel","Stok","SLA produksi"],
      d: "Model stok siap kirim yang menghubungkan rata-rata PO per hari dengan target SLA produksi.",
      masalah: "[Jelaskan masalah SLA produksi yang terlalu panjang.]", peran: "[Peran Anda.]",
      pendekatan: "[Logika APOD, buffer stok, dan skenario.]", hasil: "[Dampak terhadap SLA atau layanan pelanggan.]" },
    { t: "Analisis susut produksi", slug: "analisis-susut-produksi", img: "", c: "Analisis", lens: ["da","ops"], tags: ["Analisis","Studi pustaka","Pemurnian emas"],
      d: "Kajian penyebab dan pemulihan susut pada produksi perhiasan emas.",
      masalah: "[Jelaskan sumber susut yang dianalisis.]", peran: "[Peran Anda.]",
      pendekatan: "[Metode kajian dan sumber data.]", hasil: "[Temuan utama dan rekomendasi.]" },
    { t: "To-Do List Life Dashboard", slug: "life-dashboard", img: "", c: "Web", lens: ["gen","da"], tags: ["HTML","CSS","JavaScript","GitHub Pages"],
      d: "Dashboard produktivitas berbasis web dengan mode terang/gelap dan sapaan personal.",
      masalah: "[Tujuan proyek.]", peran: "[Peran Anda.]",
      pendekatan: "HTML, CSS, dan JavaScript murni; fitur mode terang/gelap, nama kustom, dan pencegahan tugas ganda; dipublikasikan lewat GitHub Pages.", hasil: "[Tautan demo atau repositori.]" }
  ],
  contact: [["Email","nama@email.com","mailto:nama@email.com"],["LinkedIn","linkedin.com/in/[username]","https://linkedin.com/in/"],["WhatsApp","+62 8xx-xxxx-xxxx","https://wa.me/628xxxxxxxxxx"],["GitHub","github.com/[username]","https://github.com/"]]
};
/* ============ AKHIR DATA ============ */
