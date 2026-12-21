/* ============ EDIT DATA DI SINI ============
   Teks dalam [kurung siku] adalah placeholder. Ganti dengan data asli. */
const D = {
  name: "Aulia Faza Darmawan",
  initials: "AFD",
  photo: "img/foto.jpg", /* unggah foto ke folder img dengan nama ini; bila belum ada, inisial yang tampil */
  lenses: {
    da: { role: "Data Analyst",
          sum: "Analis data dengan latar belakang Fisika dan pengalaman di analisis data operasional, laboratorium pengujian logam mulia dan batu permata, serta perencanaan produksi. Saya terbiasa membangun dashboard interaktif untuk mendukung keputusan berbasis data dan meningkatkan efisiensi operasional." }
  },
  exp: [
    { role: "Data Analyst", org: "PT Pegadaian Galeri24, Divisi Pabrikasi dan Refinery", per: "Apr 2026 – sekarang",
      pts: ["Mengolah, membersihkan, dan mengintegrasikan data operasional pabrik menjadi sumber data terpusat.",
            "Membangun dashboard interaktif dengan Google Data Studio (Looker Studio) dan Microsoft Power BI.",
            "Menganalisis operasional dan memprediksi stok produk: evaluasi kapasitas produksi, analisis alur produksi, dan efisiensi bahan baku.",
            "Hasil analisis dipakai untuk mendukung keputusan manajemen dan mengidentifikasi hambatan operasional."] },
    { role: "Administration Staff Intern", org: "PT Pegadaian (Persero), Program Magang Administrasi Kantor Pusat Batch 1 Tahun 2025", per: "Apr 2025 – Mar 2026",
      pts: ["Mendukung operasional administrasi: koordinasi dokumen, pencatatan data, dan penyelarasan alur kerja lintas unit.",
            "Membantu identifikasi dan pengujian kemurnian batu permata dan logam mulia dengan X-Ray Fluorescence (XRF), alat uji berat jenis, dan alat uji lainnya.",
            "Menyusun laporan hasil pengujian secara teliti dan akurat, mengelola administrasi laboratorium, dan melayani nasabah.",
            "Mewakili Pegadaian G-Lab dalam seminar, pameran, dan acara publik."] },
    { role: "Asisten Laboratorium Optoelektronika dan Elektromagnetika Terapan (paruh waktu)", org: "Institut Teknologi Sepuluh Nopember", per: "Feb – Jun 2024",
      pts: ["Mengawasi eksperimen sensor serat optik dan membimbing mahasiswa memahami prinsip, pengaturan, dan aplikasi alat.",
            "Menjaga akurasi prosedural serta kalibrasi dan perawatan peralatan.",
            "Berkolaborasi dengan dosen untuk menyempurnakan modul praktikum."] }
  ],
  /* Muncul di bagian "Pengalaman lain" yang bisa dibuka */
  other: [
    { role: "Mentor Agama Islam (paruh waktu)", org: "Institut Teknologi Sepuluh Nopember", per: "Feb – Mar 2024",
      pts: ["Memimpin sesi mentoring kelompok mahasiswa baru pada mata kuliah Studi Islam dan menyusun diskusi reflektif tentang integritas, etika, dan nilai moral."] },
    { role: "Divisi Akademik (penuh waktu)", org: "Muhammadiyah Boarding School KI Bagus Hadikusumo", per: "Jan 2020 – Jan 2021",
      pts: ["Mengelola operasi akademik harian: penyusunan jadwal, koordinasi pengajar, dan penerapan kurikulum.",
            "Memfasilitasi komunikasi antarbagian dan menyelesaikan kendala operasional pembelajaran."] }
  ],
  edu: [
    { t: "Sarjana Fisika", s: "Institut Teknologi Sepuluh Nopember", p: "Sep 2020 – Apr 2025",
      n: "IPK 3,17. Spesialisasi optoelektronika; penelitian sensor serat optik untuk mengukur kadar gula dalam larutan dengan Optical Spectrum Analyzer (OSA) dan Optical Power Meter (OPM)." }
  ],
  /* u = tautan kredensial (kosongkan bila belum ada) */
  cert: [
    { t: "Mini Course: Data Analytics", s: "RevoU", p: "20 Nov 2026", u: "",
      n: "Dasar analitik data: perbedaan Data Analytics, Data Science, dan Business Intelligence, alur kerja analitik, serta studi kasus." },
    { t: "Coding Camp: Software Engineering", s: "RevoU", p: "20 Nov 2026", u: "",
      n: "Dasar web engineering (HTML, CSS, Tailwind CSS, JavaScript, version control, deployment) dan proyek web mini dengan AI-assisted development." },
    { t: "Data Engineer with Database SQL Approach", s: "PT Sinergi Transformasi Digital (Metrodata Academy)", p: "Program Feb – Jul 2024; sertifikat Agu 2024", u: "",
      n: "Proyek tim tiga orang: Employee Management System Database." },
    { t: "Introduction to Diamonds", s: "Swiss Gemmological Institute (SSEF)", p: "Sep 2025", u: "",
      n: "Pembentukan berlian, klasifikasi tipe, standar 4C, serta pembedaan batu alam, sintetis, dan berperlakuan." }
  ],
  /* Level: 3 = Menengah, 4 = Mahir. Kosongkan angka bila tidak ingin level tampil */
  skills: {
    "Visualisasi": [["Data visualization","Merancang dashboard dan grafik untuk keputusan manajemen",4],["Power BI","Dashboard interaktif",4],["Google Data Studio (Looker Studio)","Dashboard dan pelaporan",4],["Tableau","Visualisasi data",3]],
    "Analisis data": [["Excel","Pemodelan, forecasting, dan pengolahan data",4],["SQL","SQL Server Management Studio dan Oracle; perancangan dan optimasi database",3],["Analisis operasional dan forecasting","Stok produk, kapasitas produksi, efisiensi bahan baku",3],["Pembersihan dan integrasi data","Menyatukan data operasional menjadi satu sumber",3]],
    "Teknis dan pendukung": [["MATLAB","",3],["Deep Learning","",3],["HTML, CSS, JavaScript","Web statis dan dashboard sederhana",3],["Microsoft Office dan MS Project","",3],["Teknik laboratorium","XRF, uji berat jenis, kalibrasi alat",3]],
    "Soft skills dan bahasa": [["Soft skills","Adaptif, pengambilan keputusan, mendengarkan aktif, empati, kesabaran, komunikasi"],["Bahasa","Indonesia, Inggris, Arab"]]
  },
  /* slug = nama file di folder proyek/ (tanpa .html), kosongkan bila tidak punya halaman sendiri
     img = nama file sampul di img/proyek/<slug>/ (mis. "sampul.webp")
     gallery = foto di halaman studi kasus: ["nama-file.webp","keterangan"] di img/proyek/<slug>/
     masked = true menampilkan catatan "data disamarkan" */
  projects: [
    { t: "Dashboard dan forecast operasional pabrik", slug: "dashboard-forecast-pabrik", img: "", c: "Dashboard", lens: ["da"], masked: true, gallery: [],
      tags: ["Power BI","Google Data Studio","Forecasting","Data cleaning"],
      d: "Dashboard interaktif dan prediksi stok produk yang memusatkan data operasional pabrik untuk mendukung keputusan manajemen.",
      masalah: "[Jelaskan masalah, mis. data pabrik tersebar dan sulit dipantau.]", peran: "[Peran Anda.]",
      pendekatan: "[Sumber data, pembersihan, metrik utama, metode forecasting.]", hasil: "[Dampak terukur, data boleh disamarkan.]" },
    { t: "Model Coverage Days Stock (CDS)", slug: "coverage-days-stock", img: "", c: "Operasional", lens: ["da"], masked: true, gallery: [],
      tags: ["Excel","Inventory","SLA produksi"],
      d: "Model stok siap kirim yang menghubungkan rata-rata PO per hari dengan target SLA produksi.",
      masalah: "[Jelaskan masalah SLA produksi yang terlalu panjang.]", peran: "[Peran Anda.]",
      pendekatan: "[Logika APOD, buffer stok, dan skenario.]", hasil: "[Dampak terhadap SLA atau layanan pelanggan.]" },
    { t: "Employee Management System Database", slug: "employee-management-system-db", img: "", c: "Database", lens: ["da"], masked: false, gallery: [],
      tags: ["SQL","Database","Proyek tim"],
      d: "Pengembangan fitur tambahan pada database sistem manajemen karyawan oleh tim tiga orang di program Metrodata Academy.",
      masalah: "[Kebutuhan fitur tambahan pada database yang diberikan.]", peran: "[Bagian yang Anda kerjakan.]",
      pendekatan: "[Rancangan skema, query, dan optimasi.]", hasil: "[Fitur yang berhasil dibangun.]" },
    { t: "Sensor serat optik untuk kadar gula", slug: "sensor-serat-optik-gula", img: "", c: "Penelitian", lens: ["da"], masked: false, gallery: [],
      tags: ["Analisis data","OSA","OPM","Optoelektronika"],
      d: "Penelitian sensor serat optik untuk mengukur kadar gula dalam larutan memakai Optical Spectrum Analyzer dan Optical Power Meter.",
      masalah: "[Latar belakang penelitian.]", peran: "[Peran Anda.]",
      pendekatan: "[Rancangan eksperimen dan analisis data.]", hasil: "[Temuan utama.]" },
    { t: "To-Do List Life Dashboard", slug: "", img: "", c: "Web", lens: ["da"], masked: false, gallery: [],
      tags: ["HTML","CSS","JavaScript","GitHub Pages"],
      d: "Dashboard produktivitas berbasis web dengan mode terang/gelap dan sapaan personal.",
      masalah: "[Tujuan proyek.]", peran: "[Peran Anda.]",
      pendekatan: "HTML, CSS, dan JavaScript murni; mode terang/gelap, nama kustom, dan pencegahan tugas ganda; dipublikasikan lewat GitHub Pages.", hasil: "[Tautan demo atau repositori.]" }
  ],
  contact: [["Email","darmawan.auliafaza@gmail.com","mailto:darmawan.auliafaza@gmail.com"],["LinkedIn","linkedin.com/in/aulia-faza-darmawan","https://www.linkedin.com/in/aulia-faza-darmawan/"],["GitHub","github.com/darmawanfaza","https://github.com/darmawanfaza"]]
};
/* ============ AKHIR DATA ============ */
