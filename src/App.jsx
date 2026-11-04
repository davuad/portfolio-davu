import React, { useState, useEffect } from "react";
import {
  Sun,
  Moon,
  Menu,
  X,
  Mail,
  ExternalLink,
  Code,
  Server,
  Wrench,
  Briefcase,
  GraduationCap,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  Award,
  Layers,
  Terminal,
  School,
  Download,
} from "lucide-react";

import { SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";

import SiPenjadwalan from "./assets/SiPenjadwalann.png";
import SiBencana from "./assets/SIBencana.jpeg";
import tokoapi from "./assets/tokoapi.jpeg";
import evacumap from "./assets/evacumap.jpeg";
import DashboardOmron from "./assets/DashboardOmron.png";
import CbtPreview from "./assets/cbt.png";
import logonamabg from "./assets/logonamabg.png";
import fotoku from "./assets/fotoku.png";

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSkillTab, setActiveSkillTab] = useState("all");
  const [activeProjectTab, setActiveProjectTab] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeTimeline, setActiveTimeline] = useState("experience");

  // Contact Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState({
    submitting: false,
    success: false,
    error: "",
  });

  // Toggle Dark Mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Skills Data
  const skills = [
    {
      name: "HTML5 & CSS3",
      category: "frontend",
      level: "Menengah",
      icon: "🌐",
      percent: 85,
    },
    {
      name: "JavaScript",
      category: "frontend",
      level: "Menengah",
      icon: "🟨",
      percent: 75,
    },
    {
      name: "React.js",
      category: "frontend",
      level: "Menengah",
      icon: "⚛️",
      percent: 75,
    },
    {
      name: "Tailwind CSS",
      category: "frontend",
      level: "Menengah",
      icon: "🎨",
      percent: 80,
    },
    {
      name: "Vite",
      category: "frontend",
      level: "Menengah",
      icon: "⚡",
      percent: 75,
    },
    {
      name: "PHP",
      category: "backend",
      level: "Menengah",
      icon: "🐘",
      percent: 75,
    },
    {
      name: "Laravel",
      category: "backend",
      level: "Menengah",
      icon: "🔴",
      percent: 85,
    },
    {
      name: "CI",
      category: "backend",
      level: "Menengah",
      icon: "🔴",
      percent: 75,
    },
    {
      name: "MySQL",
      category: "backend",
      level: "Menengah",
      icon: "🗄️",
      percent: 75,
    },
    {
      name: "Flutter",
      category: "frontend",
      level: "Dasar",
      icon: "🔄",
      percent: 60,
    },
    {
      name: "Python",
      category: "backend",
      level: "Dasar",
      icon: "🐍",
      percent: 60,
    },
    {
      name: "FastAPI",
      category: "backend",
      level: "Dasar",
      icon: "🚀",
      percent: 55,
    },
    {
      name: "Git & GitHub",
      category: "tools",
      level: "Menengah",
      icon: "🐙",
      percent: 75,
    },
    {
      name: "Figma",
      category: "tools",
      level: "Dasar",
      icon: "📐",
      percent: 60,
    },
    {
      name: "Postman",
      category: "tools",
      level: "Dasar",
      icon: "📮",
      percent: 60,
    },
    {
      name: "MQTT",
      category: "tools",
      level: "Dasar",
      icon: "📡",
      percent: 60,
    },
  ];

  const filteredSkills =
    activeSkillTab === "all"
      ? skills
      : skills.filter((skill) => skill.category === activeSkillTab);

  // Projects Data
  const projects = [
    {
      id: 1,
      title: "Sistem Penjadwalan Perkuliahan",
      category: "web",
      image: SiPenjadwalan,
      description:
        "Sebuah platform manajemen dan pencarian jadwal perkuliahan otomatis yang dikembangkan untuk Jurusan Komputer dan Bisnis. Mengintegrasikan algoritma Constraint Programming untuk menghasilkan jadwal perkuliahan yang optimal tanpa bentrok, serta dilengkapi landing page publik interaktif dengan fitur filter dinamis dan ekspor dokumen (Excel & PDF).",
      tags: ["Laravel", "Tailwind CSS", "Python", "Google OR-Tools", "MySQL"],
      demoUrl: "#",
      githubUrl: "#",
      featured: true,
      highlights: [
        "Algoritma Constraint Programming (Google OR-Tools) untuk otomatisasi jadwal tanpa bentrok",
        "Public Landing Page tanpa login khusus dosen & mahasiswa dengan filter dinamis per Prodi, Dosen, Kelas & Ruangan",
        "Fitur ekspor dokumen instan ke format Excel & PDF sesuai filter yang dipilih",
        "Arsitektur sistem yang saling terintegrasi antara Laravel, FastAPI, Python dan MySQL",
      ],
    },
    {
      id: 2,
      title: "Sistem Informasi Manajemen Bencana",
      category: "web",
      image: SiBencana,
      description:
        "Platform terintegrasi untuk Dinas Sosial Kabupaten Cilacap guna mengkoordinasikan penanganan bencana secara real-time. Mencakup manajemen posko pengungsian, penyaluran dan stok logistik gudang, pendataan warga terdampak, serta sistem pelaporan dan pengaduan bencana berbasis wilayah.",
      tags: ["Laravel", "Tailwind CSS", "MySQL", "Leaflet / Maps API"],
      demoUrl: "#",
      githubUrl: "#",
      featured: true,
      highlights: [
        "Manajemen stok gudang logistik & pencatatan distribusi barang ke setiap posko bencana secara real-time",
        "Fitur pendataan terstruktur untuk pengaduan bencana, data posko aktif, dan verifikasi warga terdampak",
        "Pengaturan hak akses bertingkat (Admin Dinsos, Petugas Lapangan/Posko, & Pelapor Publik)",
        "Antarmuka dasbor responsif untuk kemudahan pemantauan status penanganan kebencanaan",
      ],
    },
    {
      id: 3,
      title: "Industrial Sensor Monitoring Dashboard",
      category: "web",
      image: DashboardOmron,
      description:
        "Dashboard pemantauan telemetri industri secara real-time yang dirancang untuk memantau performa mesin dan sensor fabrikasi (Regulator, Pressure DIF, Stepper Power, & Stroke Length). Dilengkapi visualisasi grafik tren data otomatis, indikator status daya mesin, serta umpan kamera pengawas inspeksi fisik.",
      tags: [
        "React",
        "Tailwind CSS",
        "Chart.js / Recharts",
        "Node.js",
        "WebSocket / MQTT",
        "IoT Integration",
      ],
      demoUrl: "#",
      githubUrl: "#",
      featured: true,
      highlights: [
        "Visualisasi data telemetri real-time untuk variabel industri (Pressure DIF, Regulator, & Stroke Length)",
        "Indikator status real-time untuk kondisi Stepper Power (ON/OFF) & posisi Stepper Position",
        "Integrasi kamera pengawas inspeksi fisik mesin secara live pada panel ID Link Master",
        "Desain antarmuka Dark Mode berbasis high-contrast untuk kenyamanan pemantauan operasional 24/7",
      ],
    },
    {
      id: 4,
      title: "Computer Based Test (CBT) Platform",
      category: "web",
      image: CbtPreview,
      description:
        "Aplikasi Computer Based Test (CBT) dan platform ujian/pembelajaran berbasis Laravel 11 yang dikembangkan melalui Project-Based Learning Build With Angga. Memungkinkan pengolahan mata ujian (courses), manajemen siswa, tipe modul evaluasi (Onboarding & CBT Module), serta analitik hasil ujian.",
      tags: ["Laravel 11", "Tailwind CSS", "MySQL", "Blade"],
      demoUrl: "#",
      githubUrl: "https://github.com/davuad/cbt_laravel11",
      featured: true,
      highlights: [
        "Arsitektur modern memanfaatkan fitur terbaru Laravel 11 untuk manajemen course & modul CBT",
        "Dasbor manajemen interaktif untuk pengolahan data peserta didik (Students), kategori ujian, dan modul CBT",
        "Sistem kategorisasi materi ujian dinamis (Digital Marketing, Design, Programming, dll.)",
        "Antarmuka pengguna (UI) intuitif dengan sidebar navigasi terstruktur & modul evaluasi siap pakai",
      ],
    },
    {
      id: 5,
      title: "Toko API Product Management Client",
      category: "app", // Atau "web" sesuaikan dengan tab kategori portofoliomu
      image: tokoapi, // Variabel impor gambar mockup di atas
      description:
        "Aplikasi manajemen katalog produk berbasis Flutter yang terintegrasi dengan RESTful API berarsitektur CodeIgniter (CI). Memungkinkan pengelolaan data produk secara real-time seperti penambahan produk baru, pembacaan daftar barang, hingga manipulasi data harga.",
      tags: ["Flutter", "Dart", "CodeIgniter", "RESTful API", "PHP", "MySQL"],
      demoUrl: "#",
      githubUrl: "https://github.com/davuad/PPM_FE_TokoApi",
      featured: true,
      highlights: [
        "Pengembangan aplikasi antarmuka menggunakan Flutter dengan arsitektur bersih",
        "Integrasi penuh ke RESTful API berbasis backend CodeIgniter (CI) untuk operasi CRUD produk",
        "Konsumsi data JSON secara efisien untuk menampilkan daftar barang dan rincian harga",
        "Antarmuka pengguna yang terstruktur untuk kemudahan navigasi dan pengelolaan katalog toko",
      ],
    },
    {
      id: 6,
      title: "EvacuMap - UI/UX Design System & Dashboard",
      category: "design", // Kategori khusus untuk project UI/UX Design
      image: evacumap, // Variabel impor gambar mockup Laptop & Mobile di atas
      description:
        "Perancangan antarmuka pengguna (UI/UX Design) untuk platform manajemen tanggap darurat bencana EvacuMap. Terdiri dari Executive Dashboard untuk jajaran pimpinan/pemerintah (memantau zona bahaya, rasio evakuasi, dan status warga) serta Mobile Portal Siaga untuk relawan lapangan.",
      tags: [
        "Figma",
        "UI/UX Design",
        "Design System",
        "Wireframing",
        "Prototyping",
        "User Research",
      ],
      demoUrl:
        "https://www.figma.com/design/xiH8FwDrFYwqpmOoaLHCA6/EvacuMap-UI?node-id=3312-765", 
      githubUrl: "#", 
      featured: true,
      highlights: [
        "Perancangan Executive Dashboard interaktif dengan visualisasi peta zona bahaya (Affected Zone Radius) & statistik evakuasi",
        "Desain portal Mobile Siaga berbasis autentikasi NIK terenkripsi untuk kecepatan pendataan relawan di lapangan",
        "Penerapan Design System terstruktur dengan konsistensi elemen visual, tipografi, dan indikator status darurat",
        "Pendekatan User-Centered Design yang dioptimalkan untuk kemudahan navigasi saat situasi krisis bencana",
      ],
    },
  ];

  const filteredProjects =
    activeProjectTab === "all"
      ? projects
      : projects.filter((project) => project.category === activeProjectTab);

  // Timeline Data
  const timelineData = {
    experience: [
      {
        period: "Agustus 2025 - Desember 2025",
        role: "Full-Stack / Frontend Developer Intern",
        company: "PT Digital Optima Integra (DOIT)",
        description:
          "Mengembangkan antarmuka sistem monitoring telemetri sensor industri berbasis React dan Tailwind CSS, serta mengintegrasikan visualisasi data grafik real-time untuk pemantauan operasional mesin.",
        achievements: [
          "Pengembangan Dashboard Real-Time Monitoring Sensor & Alat Industri",
          "Penerapan Komponen UI Modern berbasis Dark Mode & High Contrast",
          "Integrasi Umpan Live Camera dan Visualisasi Grafik Telemetri",
        ],
      },
      {
        period: "Mei 2026 - Oktober 2026",
        role: "Full-Stack Web Engineer (Tugas Akhir)",
        company: "Jurusan Komputer dan Bisnis - PNC",
        description:
          "Merancang dan membagun 'sijadwal_v2', sistem penjadwalan perkuliahan otomatis berbasis web menggunakan kombinasi Laravel, Python FastAPI, dan Google OR-Tools (Constraint Programming).",
        achievements: [
          "Implementasi Algoritma Constraint Programming untuk Bebas Bentrok Ruang & Dosen",
          "Perancangan Public Landing Page Tanpa Login untuk Akses Cepat Dosen & Mahasiswa",
          "Fitur Ekspor Jadwal Dinamis ke Format Excel dan PDF",
        ],
      },
      {
        period: "Mei 2026 - Juni 2026",
        role: "Full-Stack Web Developer",
        company: "Dinas Sosial Kabupaten Cilacap (Project EvacuMap)",
        description:
          "Mengembangkan Sistem Informasi Manajemen Bencana (SIMBA/EvacuMap) untuk pengolahan data kebencanaan, pemantauan stok logistik gudang, pendataan posko, serta registrasi warga terdampak.",
        achievements: [
          "Manajemen Stok Gudang Logistik & Penyaluran Bantuan Real-Time",
          "Arsitektur Hak Akses Bertingkat (Admin Dinsos, Petugas Posko, & Pelapor Publik)",
          "Peta Lokasi & Manajemen Alur Penanganan Kebencanaan Berbasis Wilayah",
        ],
      },
    ],
    education: [
      {
        period: "2023 - 2026",
        role: "Diploma 3 (D3) Teknik Informatika",
        company: "Politeknik Negeri Cilacap (PNC)",
        description:
          "Fokus pada Rekayasa Perangkat Lunak, Pemrograman Web Full-Stack, Pemodelan Basis Data, dan Algoritma Optimasi Penjadwalan.",
        achievements: [
          "Penyelesaian & Defence Tugas Akhir Sistem Penjadwalan Perkuliahan Otomatis (SiPenjadwalan)",
          "Pengajuan Pendaftaran Hak Cipta (HAKI) Software Penjadwalan Kampus & Sistem Manajemen Bencana",
          "Persiapan Kemampuan Bahasa Inggris Intensif (TOEFL Prep)",
        ],
      },
      {
        period: "2020 - 2023",
        role: "Sekolah Menengah Atas - MIPA",
        company: "SMAN 1 Cikarang Barat",
        description:
          "Berfokus pada pemahaman sains dan matematika dasar yang menjadi fondasi dalam berpikir logis dan pemecahan masalah di bidang teknologi informasi.",
        achievements: [
          "Peringkat 45 Siswa Eligible jurusan MIPA dari 180 siswa",
        ],
      },
    ],

    pelatihan: [
      {
        period: "Agu 2024 - Agu 2027",
        role: "Sertifikasi Pengembang Web Pratama",
        company: "LSP Informatika (BNSP)",
        description:
          "Sertifikasi kompetensi berbasis standar SKKNI untuk pengujian standar kualitas pengembangan perangkat lunak web pratama.",
        achievements: [
          "Mengimplementasikan User Interface & Pemrograman Terstruktur",
          "Menulis kode program sesuai prinsip Clean Code, Guidelines, & Best Practices",
          "Mengatur struktur fungsi/sumber daya pemrograman secara rapi serta memanfaatkan Library/Komponen Pre-existing",
        ],
      },
      {
        period: "22 - 26 Juli 2024",
        role: "Pelatihan Junior Web Developer (VSGA)",
        company: "Digital Talent Scholarship - BPSDM Komdigi Yogyakarta",
        description:
          "Pelatihan berbasis kompetensi intensif 24 Jam Pelatihan (JP) yang diselenggarakan oleh Kementerian Komdigi untuk penguasaan standar pengembangan web modern.",
        achievements: [
          "Penyelesaian 24 JP materi pemrograman web terstruktur & implementasi UI",
          "Penerapan pengkodean berbasis Clean Code, Guidelines, & Best Practices",
          "Pengorganisasian struktur berkas program rapi & pemanfaatan Pre-Existing Libraries",
        ],
      },
      {
        period: "Feb 2025 - Feb 2028",
        role: "Pelatihan Belajar Dasar Pemrograman Web",
        company: "Dicoding Indonesia",
        description:
          "Kelulusan pelatihan kompetensi 41 Jam Pelatihan (JP) yang diverifikasi oleh Dicoding (Google Developers Authorized Training Partner) mengenai fondasi HTML5, CSS3, dan Responsive Web Design.",
        achievements: [
          "Penyelesaian 41 JP materi HTML Semantik, Pendalaman CSS3, dan Responsive Layouting dengan Flexbox & Media Query",
          "Penyelesaian Submission Proyek Akhir pembuatan halaman web interaktif dan terstruktur",
          "No. Sertifikat: 4EXGV9MM1XRL (Verifikasi: dicoding.com/certificates/4EXGV9MM1XRL)",
        ],
      },
      {
        period: "01 Feb 2024",
        role: "Pelatihan Fundamental SQL Using SELECT Statement",
        company: "DQLab (XERATIC & Universitas Multimedia Nusantara)",
        description:
          "Pelatihan penyelesaian modul data science & basis data yang berfokus pada penguasaan kueri SQL dasar menggunakan instruksi SELECT.",
        achievements: [
          "Memahami konsep pemrosesan dan ekstraksi data dari relational database (RDBMS)",
          "Penerapan sintaks SELECT, penyaringan data (WHERE), manipulasi kolom, dan pengurutan data",
          "Kode Sertifikat: #DQLABSQLT1GTCIKU",
        ],
      },
    ],
  };

  // Form Submission Handler
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus({
        submitting: false,
        success: false,
        error: "Harap isi semua kolom wajib!",
      });
      return;
    }

    setFormStatus({ submitting: true, success: false, error: "" });

    // Simulate API call
    setTimeout(() => {
      setFormStatus({ submitting: false, success: true, error: "" });
      setFormData({ name: "", email: "", subject: "", message: "" });

      setTimeout(() => {
        setFormStatus((prev) => ({ ...prev, success: false }));
      }, 5000);
    }, 1200);
  };

  return (
    <div
      className={`min-h-screen font-sans transition-colors duration-300 ${darkMode ? "bg-slate-950 text-slate-100" : "bg-sky-50/60 text-slate-800"}`}
    >
      {/* BACKGROUND DECORATION */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className={`absolute -top-40 -right-40 w-96 h-96 rounded-full blur-3xl opacity-25 ${darkMode ? "bg-blue-600" : "bg-sky-300"}`}
        ></div>
        <div
          className={`absolute top-1/2 -left-40 w-96 h-96 rounded-full blur-3xl opacity-25 ${darkMode ? "bg-cyan-600" : "bg-indigo-300"}`}
        ></div>
        <div
          className={`absolute -bottom-40 right-1/3 w-96 h-96 rounded-full blur-3xl opacity-25 ${darkMode ? "bg-indigo-700" : "bg-blue-200"}`}
        ></div>
      </div>

      {/* NAVBAR */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b transition-colors duration-300 ${darkMode ? "bg-slate-950/80 border-slate-800/80" : "bg-white/80 border-sky-100"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* LOGO */}
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-cyan-500 to-sky-400 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/25 group-hover:scale-105 transition-transform duration-300 overflow-hidden">
                <img
                  src={logonamabg}
                  alt="Logo"
                  className="w-full h-full object-cover scale-130"
                />
              </div>
              <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-blue-500 via-cyan-500 to-sky-400 bg-clip-text text-transparent">
                Portfolio Davu Andrias Dzakwan
              </span>
            </a>

            {/* DESKTOP MENU */}
            <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
              <a
                href="#tentang"
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${darkMode ? "text-slate-300 hover:text-white hover:bg-slate-800/60" : "text-slate-600 hover:text-slate-900 hover:bg-sky-100/60"}`}
              >
                Tentang Saya
              </a>
              <a
                href="#keahlian"
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${darkMode ? "text-slate-300 hover:text-white hover:bg-slate-800/60" : "text-slate-600 hover:text-slate-900 hover:bg-sky-100/60"}`}
              >
                Keahlian
              </a>
              <a
                href="#proyek"
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${darkMode ? "text-slate-300 hover:text-white hover:bg-slate-800/60" : "text-slate-600 hover:text-slate-900 hover:bg-sky-100/60"}`}
              >
                Proyek
              </a>
              <a
                href="#pengalaman"
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${darkMode ? "text-slate-300 hover:text-white hover:bg-slate-800/60" : "text-slate-600 hover:text-slate-900 hover:bg-sky-100/60"}`}
              >
                Pengalaman
              </a>
              <a
                href="#kontak"
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${darkMode ? "text-slate-300 hover:text-white hover:bg-slate-800/60" : "text-slate-600 hover:text-slate-900 hover:bg-sky-100/60"}`}
              >
                Kontak
              </a>

              {/* BUTTON DOWNLOAD CV (DESKTOP) - STYLING SAMA SEPERTI MENU LAIN */}
              <a
                href="/CV_Davu_Andrias_Dzakwan.pdf"
                download="CV_Davu_Andrias_Dzakwan.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${darkMode ? "text-slate-300 hover:text-white hover:bg-slate-800/60" : "text-slate-600 hover:text-slate-900 hover:bg-sky-100/60"}`}
              >
                <Download size={16} />
                <span>CV</span>
              </a>

              {/* DARK MODE TOGGLE */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                aria-label="Toggle Dark Mode"
                className={`ml-1 p-2 rounded-xl border transition-all duration-300 ${darkMode ? "bg-slate-900 border-slate-800 text-amber-400 hover:bg-slate-800" : "bg-sky-100/70 border-sky-200 text-slate-700 hover:bg-sky-200/70"}`}
              >
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>

            {/* MOBILE MENU BUTTON */}
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={() => setDarkMode(!darkMode)}
                aria-label="Toggle Dark Mode Mobile"
                className={`p-2 rounded-xl border ${darkMode ? "bg-slate-900 border-slate-800 text-amber-400" : "bg-sky-100 border-sky-200 text-slate-700"}`}
              >
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Open Mobile Menu"
                className={`p-2 rounded-xl border ${darkMode ? "bg-slate-900 border-slate-800 text-slate-200" : "bg-sky-100 border-sky-200 text-slate-700"}`}
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE DRAWER */}
        {mobileMenuOpen && (
          <div
            className={`md:hidden border-b px-4 pt-2 pb-6 space-y-2 animate-fadeIn ${darkMode ? "bg-slate-950 border-slate-800" : "bg-white border-sky-100"}`}
          >
            <a
              href="#tentang"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-4 py-2.5 rounded-lg text-base font-medium ${darkMode ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-sky-50"}`}
            >
              Tentang Saya
            </a>
            <a
              href="#keahlian"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-4 py-2.5 rounded-lg text-base font-medium ${darkMode ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-sky-50"}`}
            >
              Keahlian
            </a>
            <a
              href="#proyek"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-4 py-2.5 rounded-lg text-base font-medium ${darkMode ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-sky-50"}`}
            >
              Proyek
            </a>
            <a
              href="#pengalaman"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-4 py-2.5 rounded-lg text-base font-medium ${darkMode ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-sky-50"}`}
            >
              Pengalaman
            </a>
            <a
              href="#kontak"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-4 py-2.5 rounded-lg text-base font-medium ${darkMode ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-sky-50"}`}
            >
              Kontak
            </a>

            {/* BUTTON DOWNLOAD CV (MOBILE) - STYLING SAMA SEPERTI ITEM MOBILE LAIN */}
            <a
              href="/CV_Davu_Andrias_Dzakwan.pdf"
              download="CV_Davu_Andrias_Dzakwan.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-base font-medium ${darkMode ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-sky-50"}`}
            >
              <Download size={18} />
              <span>Download CV</span>
            </a>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* HERO TEXT */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold tracking-wide uppercase transition-all duration-300 bg-blue-500/10 border-blue-500/30 text-blue-400">
                <Sparkles size={14} className="animate-spin-slow" />
                Software Engineer - Frontend Developer
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                Halo, Saya{" "}
                <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-sky-300 bg-clip-text text-transparent">
                  Davu Andrias Dzakwan
                </span>{" "}
                👋
              </h1>

              <p
                className={`text-lg sm:text-xl max-w-2xl leading-relaxed ${darkMode ? "text-slate-300" : "text-slate-600"}`}
              >
                Saya seorang Web Developer yang berfokus pada pengembangan
                antarmuka web modern, responsif, dan interaktif. Memiliki
                pengalaman menggunakan React.js dan Tailwind CSS untuk
                pengembangan frontend, serta Laravel, PHP, dan MySQL dalam
                membangun aplikasi web yang fungsional dan mudah digunakan.
              </p>

              {/* ACTION BUTTONS */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
                <a
                  href="#proyek"
                  className="px-7 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 shadow-lg shadow-blue-500/25 transition-all duration-300 hover:scale-105 flex items-center gap-2"
                >
                  Lihat Proyek <ChevronRight size={18} />
                </a>
                <a
                  href="#kontak"
                  className={`px-7 py-3.5 rounded-xl font-semibold border transition-all duration-300 hover:scale-105 flex items-center gap-2 ${
                    darkMode
                      ? "bg-slate-900 border-slate-700 hover:bg-slate-800 text-slate-200"
                      : "bg-white border-sky-200 hover:bg-sky-50 text-slate-800 shadow-sm"
                  }`}
                >
                  Hubungi Saya <Mail size={18} />
                </a>
              </div>

              {/* SOCIAL LINKS */}
              <div className="flex items-center justify-center lg:justify-start gap-4 pt-6">
                <span
                  className={`text-xs font-semibold uppercase tracking-wider ${darkMode ? "text-slate-400" : "text-slate-500"}`}
                >
                  Ikuti Saya:
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href="https://github.com/davuad"
                    className={`p-2.5 rounded-xl border transition-all duration-300 hover:scale-110 ${darkMode ? "bg-slate-900/80 border-slate-800 text-slate-300 hover:text-white hover:border-blue-500" : "bg-white border-sky-200 text-slate-600 hover:text-slate-900 hover:border-blue-500 shadow-sm"}`}
                  >
                    <SiGithub size={18} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/davu-andrias-dzakwan/"
                    className={`p-2.5 rounded-xl border transition-all duration-300 hover:scale-110 ${darkMode ? "bg-slate-900/80 border-slate-800 text-slate-300 hover:text-white hover:border-blue-500" : "bg-white border-sky-200 text-slate-600 hover:text-slate-900 hover:border-blue-500 shadow-sm"}`}
                  >
                    <FaLinkedinIn size={18} />
                  </a>
                </div>
              </div>
            </div>

            {/* AVATAR & BADGES */}
            <div className="lg:col-span-5 flex justify-center relative">
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96">
                {/* GLOW EFFECT */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-600 via-cyan-500 to-sky-300 blur-2xl opacity-35 animate-pulse"></div>

                {/* AVATAR HOLDER */}
                <div
                  className={`relative w-full h-full rounded-3xl p-3 border shadow-2xl backdrop-blur-xl flex flex-col items-center justify-center overflow-hidden transition-all ${darkMode ? "bg-slate-900/80 border-slate-800" : "bg-white/80 border-sky-200"}`}
                >
                  <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full flex items-center justify-center">
                    <img
                      src={fotoku}
                      alt="fotoku"
                      className="w-full h-full object-cover scale-130"
                    />
                  </div>
                  <div className="text-center mt-6">
                    <h3 className="font-bold text-xl">Davu Andrias Dzakwan</h3>
                    <p
                      className={`text-sm mt-1 ${darkMode ? "text-slate-400" : "text-slate-500"}`}
                    >
                      Berdomisili di Kab. Bekasi, Jawa Barat
                    </p>
                  </div>

                  {/* FLOATING BADGE 1 */}
                  <div
                    className={`absolute top-6 -left-2 px-3.5 py-2 rounded-xl border shadow-lg backdrop-blur-md flex items-center gap-2 text-xs font-semibold animate-bounce-slow ${darkMode ? "bg-slate-900/90 border-slate-800 text-cyan-400" : "bg-white/90 border-sky-200 text-cyan-600"}`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping"></span>
                    Fresh Graduate
                  </div>

                  {/* FLOATING BADGE 2 */}
                  <div
                    className={`absolute bottom-8 -right-2 px-3.5 py-2 rounded-xl border shadow-lg backdrop-blur-md flex items-center gap-2 text-xs font-semibold ${darkMode ? "bg-slate-900/90 border-slate-800 text-blue-400" : "bg-white/90 border-sky-200 text-blue-600"}`}
                  >
                    <Code size={16} /> Web Developer
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT ME SECTION */}
      <section
        id="tentang"
        className={`py-20 relative z-10 border-t ${darkMode ? "border-slate-900 bg-slate-950/60" : "border-sky-100 bg-sky-100/40"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Tentang{" "}
              <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                Saya
              </span>
            </h2>
            <p
              className={`mt-4 text-base sm:text-lg ${darkMode ? "text-slate-400" : "text-slate-600"}`}
            >
              Mengenal lebih jauh latar belakang, pengalaman, dan perjalanan
              saya dalam dunia pengembangan web.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* BIO TEXT */}
            <div className="lg:col-span-7 space-y-6">
              <h3 className="text-2xl font-bold">
                Saya adalah lulusan Teknik Informatika yang memiliki
                ketertarikan dalam membangun aplikasi web yang modern,
                responsif, dan fungsional.
              </h3>
              <p
                className={`leading-relaxed ${darkMode ? "text-slate-300" : "text-slate-600"}`}
              >
                Saya merupakan lulusan D3 Teknik Informatika dari Politeknik
                Negeri Cilacap yang memiliki minat pada bidang Web Development,
                khususnya Frontend Development. Saya memiliki pengalaman magang
                selama lima bulan sebagai Frontend Web Developer di PT Digital
                Optima Integra (DOIT), dengan keterlibatan dalam pengembangan
                dashboard monitoring industri dan aplikasi berbasis web. <br />{" "}
                Saya terbiasa menggunakan React.js dan Tailwind CSS untuk
                membangun antarmuka pengguna, serta Laravel, PHP, dan MySQL
                dalam pengembangan aplikasi web. Saya juga senang mempelajari
                teknologi baru dan mengembangkan solusi digital yang responsif,
                fungsional, serta sesuai kebutuhan pengguna.
              </p>
              <p
                className={`leading-relaxed ${darkMode ? "text-slate-300" : "text-slate-600"}`}
              >
                Fokus utama saya adalah ekosistem JavaScript modern, terutama
                React.js dan Tailwind CSS. Saya percaya bahwa penulisan kode
                yang bersih (clean code) dan arsitektur yang terstruktur adalah
                kunci utama kesuksesan produk jangka panjang.
              </p>

              <div className="pt-2 grid grid-cols-2 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-cyan-500 shrink-0" size={20} />
                  <span className="text-sm font-medium">
                    Pengembangan Antarmuka Web
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-cyan-500 shrink-0" size={20} />
                  <span className="text-sm font-medium">
                    Desain UI Responsif
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-cyan-500 shrink-0" size={20} />
                  <span className="text-sm font-medium">
                    Pengembangan Aplikasi Berbasis Web
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-cyan-500 shrink-0" size={20} />
                  <span className="text-sm font-medium">
                    Problem Solving & Kolaborasi Tim
                  </span>
                </div>
              </div>
            </div>

            {/* HIGHLIGHT METRIC CARDS */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div
                className={`p-6 rounded-2xl border transition-all duration-300 hover:scale-105 ${darkMode ? "bg-slate-900/80 border-slate-800" : "bg-white border-sky-100 shadow-sm"}`}
              >
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center mb-4">
                  <School size={24} />
                </div>
                <h4 className="text-3xl font-extrabold text-blue-500">D3</h4>
                <p
                  className={`text-sm mt-1 font-medium ${darkMode ? "text-slate-400" : "text-slate-600"}`}
                >
                  Teknik Informatika
                </p>
              </div>

              <div
                className={`p-6 rounded-2xl border transition-all duration-300 hover:scale-105 ${darkMode ? "bg-slate-900/80 border-slate-800" : "bg-white border-sky-100 shadow-sm"}`}
              >
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-500 flex items-center justify-center mb-4">
                  <Layers size={24} />
                </div>
                <h4 className="text-3xl font-extrabold text-cyan-500">5+</h4>
                <p
                  className={`text-sm mt-1 font-medium ${darkMode ? "text-slate-400" : "text-slate-600"}`}
                >
                  Proyek Tugas Kuliah berbasis Project Base Learning (PBL)
                </p>
              </div>

              <div
                className={`p-6 rounded-2xl border transition-all duration-300 hover:scale-105 ${darkMode ? "bg-slate-900/80 border-slate-800" : "bg-white border-sky-100 shadow-sm"}`}
              >
                <div className="w-12 h-12 rounded-xl bg-sky-500/10 text-sky-500 flex items-center justify-center mb-4">
                  <Briefcase size={24} />
                </div>
                <h4 className="text-3xl font-extrabold text-sky-500">
                  5 Bulan
                </h4>
                <p
                  className={`text-sm mt-1 font-medium ${darkMode ? "text-slate-400" : "text-slate-600"}`}
                >
                  Pengalaman Magang
                </p>
              </div>

              <div
                className={`p-6 rounded-2xl border transition-all duration-300 hover:scale-105 ${darkMode ? "bg-slate-900/80 border-slate-800" : "bg-white border-sky-100 shadow-sm"}`}
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center mb-4">
                  <Award size={24} />
                </div>
                <h4 className="text-3xl font-extrabold text-indigo-500">5+</h4>
                <p
                  className={`text-sm mt-1 font-medium ${darkMode ? "text-slate-400" : "text-slate-600"}`}
                >
                  Penghargaan/Sertifikat
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="keahlian" className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Keahlian &{" "}
              <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                Tech Stack
              </span>
            </h2>
            <p
              className={`mt-4 text-base sm:text-lg ${darkMode ? "text-slate-400" : "text-slate-600"}`}
            >
              Teknologi dan tools yang saya gunakan untuk mengembangkan
              antarmuka, membangun aplikasi web, dan mengintegrasikan data.
            </p>
          </div>

          {/* FILTER TABS */}
          <div className="flex justify-center gap-2 mb-12 overflow-x-auto pb-2">
            {[
              { id: "all", label: "Semua", icon: Layers },
              { id: "frontend", label: "Frontend", icon: Code },
              { id: "backend", label: "Backend", icon: Server },
              { id: "tools", label: "Tools", icon: Wrench },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeSkillTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveSkillTab(tab.id)}
                  className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 flex items-center gap-2 whitespace-nowrap ${
                    isActive
                      ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md shadow-blue-500/20"
                      : darkMode
                        ? "bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200"
                        : "bg-white border border-sky-100 text-slate-600 hover:text-slate-900 shadow-sm"
                  }`}
                >
                  <Icon size={16} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* SKILLS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSkills.map((skill, index) => (
              <div
                key={index}
                className={`p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                  darkMode
                    ? "bg-slate-900/60 border-slate-800/80 hover:border-slate-700"
                    : "bg-white border-sky-100 shadow-sm hover:shadow-md"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{skill.icon}</span>
                    <div>
                      <h4 className="font-bold text-base">{skill.name}</h4>
                      <span
                        className={`text-xs ${darkMode ? "text-slate-400" : "text-slate-500"}`}
                      >
                        {skill.level}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-blue-500">
                    {skill.percent}%
                  </span>
                </div>

                {/* PROGRESS BAR */}
                <div
                  className={`w-full h-2 rounded-full overflow-hidden ${darkMode ? "bg-slate-800" : "bg-sky-100"}`}
                >
                  <div
                    className="h-full bg-gradient-to-r from-blue-600 via-cyan-500 to-sky-400 rounded-full transition-all duration-1000"
                    style={{ width: `${skill.percent}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section
        id="proyek"
        className={`py-20 relative z-10 border-t ${darkMode ? "border-slate-900 bg-slate-950/60" : "border-sky-100 bg-sky-100/40"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Galeri{" "}
              <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                Proyek
              </span>
            </h2>
            <p
              className={`mt-4 text-base sm:text-lg ${darkMode ? "text-slate-400" : "text-slate-600"}`}
            >
              Beberapa hasil karya pilihan yang pernah saya bangun secara
              personal maupun profesional.
            </p>
          </div>

          {/* PROJECT CATEGORY TABS */}
          <div className="flex justify-center gap-2 mb-12 overflow-x-auto pb-2">
            {[
              { id: "all", label: "Semua Proyek" },
              { id: "web", label: "Aplikasi Web" },
              { id: "app", label: "Aplikasi Mobile" },
              { id: "design", label: "UI/UX Design" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveProjectTab(tab.id)}
                className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 whitespace-nowrap ${
                  activeProjectTab === tab.id
                    ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md shadow-blue-500/20"
                    : darkMode
                      ? "bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200"
                      : "bg-white border border-sky-100 text-slate-600 hover:text-slate-900 shadow-sm"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* PROJECTS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className={`group rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-2 flex flex-col ${
                  darkMode
                    ? "bg-slate-900/80 border-slate-800 hover:border-slate-700 hover:shadow-2xl hover:shadow-blue-500/10"
                    : "bg-white border-sky-100 shadow-sm hover:shadow-xl"
                }`}
              >
                {/* PROJECT IMAGE */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="p-3 rounded-full bg-white text-slate-900 hover:bg-blue-600 hover:text-white transition-colors duration-300 shadow-lg"
                      title="Lihat Detail"
                    >
                      <ExternalLink size={18} />
                    </button>
                  </div>
                  {project.featured && (
                    <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold bg-blue-600 text-white shadow-md">
                      Unggulan
                    </span>
                  )}
                </div>

                {/* PROJECT CONTENT */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-blue-500 transition-colors">
                      {project.title}
                    </h3>
                    <p
                      className={`text-sm mb-4 line-clamp-2 ${darkMode ? "text-slate-400" : "text-slate-600"}`}
                    >
                      {project.description}
                    </p>
                  </div>

                  <div>
                    {/* TAGS */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag, i) => (
                        <span
                          key={i}
                          className={`px-2.5 py-1 rounded-md text-xs font-medium ${
                            darkMode
                              ? "bg-slate-800 text-blue-300"
                              : "bg-sky-100 text-blue-700"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* LINKS */}
                    <div className="flex items-center justify-between pt-4 border-t border-slate-800/40">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="text-xs font-bold text-blue-500 hover:underline flex items-center gap-1"
                      >
                        Detail Lengkap <ChevronRight size={14} />
                      </button>

                      <div className="flex gap-3">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className={`hover:text-blue-500 transition-colors ${darkMode ? "text-slate-400" : "text-slate-600"}`}
                        >
                          <SiGithub size={18} />
                        </a>
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className={`hover:text-blue-500 transition-colors ${darkMode ? "text-slate-400" : "text-slate-600"}`}
                        >
                          <ExternalLink size={18} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div
            className={`relative w-full max-w-2xl rounded-3xl overflow-hidden border shadow-2xl max-h-[90vh] overflow-y-auto ${darkMode ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-white border-sky-100 text-slate-800"}`}
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-950/60 text-white hover:bg-slate-800 transition-colors"
            >
              <X size={20} />
            </button>

            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              className="w-full h-64 object-cover"
            />

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-2">
                  {selectedProject.title}
                </h3>
                <p
                  className={`text-base ${darkMode ? "text-slate-300" : "text-slate-600"}`}
                >
                  {selectedProject.description}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider mb-3 text-blue-500">
                  Sorotan Utama
                </h4>
                <ul className="space-y-2">
                  {selectedProject.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <CheckCircle2
                        size={16}
                        className="text-cyan-500 shrink-0 mt-0.5"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider mb-3 text-blue-500">
                  Teknologi Digunakan
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag, i) => (
                    <span
                      key={i}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold ${darkMode ? "bg-slate-800 text-blue-300" : "bg-sky-100 text-blue-700"}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-800">
                <a
                  href={selectedProject.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm flex items-center gap-2 shadow-lg shadow-blue-600/20"
                >
                  <ExternalLink size={16} /> Live Demo
                </a>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`px-6 py-2.5 rounded-xl border font-semibold text-sm flex items-center gap-2 ${darkMode ? "bg-slate-800 border-slate-700 hover:bg-slate-700" : "bg-sky-100 border-sky-200 hover:bg-sky-200/60"}`}
                >
                  <SiGithub size={16} /> Source Code
                </a>
              </div> */}
            </div>
          </div>
        </div>
      )}

      {/* TIMELINE SECTION */}
      <section id="pengalaman" className="py-20 relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Rekam{" "}
              <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                Jejak
              </span>
            </h2>
            <p
              className={`mt-4 text-base sm:text-lg ${darkMode ? "text-slate-400" : "text-slate-600"}`}
            >
              Pengalaman kerja profesional dan latar belakang pendidikan formal.
            </p>
          </div>

          {/* TIMELINE SWITCHER */}
          <div className="flex justify-center gap-4 mb-16">
            <button
              onClick={() => setActiveTimeline("experience")}
              className={`px-6 py-3 rounded-2xl font-bold text-sm transition-all duration-300 flex items-center gap-2 ${
                activeTimeline === "experience"
                  ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/20"
                  : darkMode
                    ? "bg-slate-900 text-slate-400"
                    : "bg-white text-slate-600 border border-sky-100 shadow-sm"
              }`}
            >
              <Briefcase size={18} /> Pengalaman Kerja
            </button>
            <button
              onClick={() => setActiveTimeline("education")}
              className={`px-6 py-3 rounded-2xl font-bold text-sm transition-all duration-300 flex items-center gap-2 ${
                activeTimeline === "education"
                  ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/20"
                  : darkMode
                    ? "bg-slate-900 text-slate-400"
                    : "bg-white text-slate-600 border border-sky-100 shadow-sm"
              }`}
            >
              <GraduationCap size={18} /> Pendidikan
            </button>
            <button
              onClick={() => setActiveTimeline("pelatihan")}
              className={`px-6 py-3 rounded-2xl font-bold text-sm transition-all duration-300 flex items-center gap-2 ${
                activeTimeline === "pelatihan"
                  ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/20"
                  : darkMode
                    ? "bg-slate-900 text-slate-400"
                    : "bg-white text-slate-600 border border-sky-100 shadow-sm"
              }`}
            >
              <GraduationCap size={18} /> Pelatihan & Sertifikasi
            </button>
          </div>

          {/* TIMELINE LIST */}
          <div className="relative border-l-2 border-blue-500/30 ml-4 sm:ml-32 space-y-12">
            {timelineData[activeTimeline].map((item, idx) => (
              <div key={idx} className="relative pl-8 group">
                {/* NODE DOT */}
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-blue-500 ring-4 ring-slate-950 group-hover:scale-125 transition-transform duration-300"></div>

                {/* PERIOD LABEL FOR DESKTOP */}
                <div className="sm:absolute sm:-left-36 sm:top-1 sm:text-right text-xs font-extrabold uppercase tracking-wider text-blue-500 mb-2 sm:mb-0 sm:w-28">
                  {item.period}
                </div>

                {/* CONTENT CARD */}
                <div
                  className={`p-6 rounded-2xl border transition-all duration-300 ${
                    darkMode
                      ? "bg-slate-900/80 border-slate-800 group-hover:border-slate-700"
                      : "bg-white border-sky-100 shadow-sm group-hover:shadow-md"
                  }`}
                >
                  <h3 className="text-xl font-bold">{item.role}</h3>
                  <p className="text-sm font-semibold text-blue-500 mb-3">
                    {item.company}
                  </p>
                  <p
                    className={`text-sm mb-4 leading-relaxed ${darkMode ? "text-slate-300" : "text-slate-600"}`}
                  >
                    {item.description}
                  </p>

                  <div className="space-y-1.5">
                    {item.achievements.map((ach, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-xs font-medium"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                        <span
                          className={
                            darkMode ? "text-slate-400" : "text-slate-600"
                          }
                        >
                          {ach}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="kontak"
        className={`py-20 relative z-10 border-t ${darkMode ? "border-slate-900 bg-slate-950/60" : "border-sky-100 bg-sky-100/40"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Informasi{" "}
              <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                Kontak
              </span>
            </h2>
            <p
              className={`mt-4 text-base sm:text-lg ${darkMode ? "text-slate-400" : "text-slate-600"}`}
            >
              Saya selalu terbuka untuk diskusi mengenai pengembangan proyek web
              baru, kesempatan karir, atau diskusi seputar teknologi frontend.
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* CARD EMAIL */}
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=davuandrias01@gmail.com"
              className={`p-6 rounded-3xl border flex items-center gap-5 transition-all duration-300 hover:-translate-y-1 ${
                darkMode
                  ? "bg-slate-900/80 border-slate-800 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10"
                  : "bg-white border-sky-100 shadow-sm hover:border-blue-500 hover:shadow-md"
              }`}
            >
              <div className="p-4 rounded-2xl bg-blue-500/10 text-blue-500 shrink-0">
                <Mail size={24} />
              </div>
              <div className="overflow-hidden">
                <p
                  className={`text-xs font-bold uppercase tracking-wider mb-1 ${darkMode ? "text-slate-400" : "text-slate-500"}`}
                >
                  Email Pribadi
                </p>
                <p className="font-semibold text-base sm:text-lg truncate hover:text-blue-500 transition-colors">
                  davuandrias01@gmail.com
                </p>
              </div>
            </a>

            {/* CARD LOKASI */}
            <div
              className={`p-6 rounded-3xl border flex items-center gap-5 ${
                darkMode
                  ? "bg-slate-900/80 border-slate-800"
                  : "bg-white border-sky-100 shadow-sm"
              }`}
            >
              <div className="p-4 rounded-2xl bg-cyan-500/10 text-cyan-500 shrink-0">
                <Terminal size={24} />
              </div>
              <div>
                <p
                  className={`text-xs font-bold uppercase tracking-wider mb-1 ${darkMode ? "text-slate-400" : "text-slate-500"}`}
                >
                  Domisili & Area Kerja
                </p>
                <p className="font-semibold text-base sm:text-lg">
                  Kab. Bekasi, Jawa Barat
                </p>
              </div>
            </div>
          </div>

          {/* SOCIAL MEDIA & ACTION BUTTONS */}
          <div className="mt-12 text-center">
            <h4 className="text-xs font-bold uppercase tracking-wider mb-6 text-blue-500">
              Temukan & Terhubung Dengan Saya
            </h4>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://github.com/davuad"
                target="_blank"
                rel="noreferrer"
                className={`px-6 py-3.5 rounded-2xl border flex items-center gap-3 text-sm font-semibold transition-all duration-300 hover:scale-105 ${
                  darkMode
                    ? "bg-slate-900 border-slate-800 hover:border-blue-500 hover:text-blue-400"
                    : "bg-white border-sky-100 hover:border-blue-500 hover:text-blue-600 shadow-sm"
                }`}
              >
                <SiGithub size={20} /> GitHub Profile
              </a>

              <a
                href="https://www.linkedin.com/in/davu-andrias-dzakwan/"
                target="_blank"
                rel="noreferrer"
                className={`px-6 py-3.5 rounded-2xl border flex items-center gap-3 text-sm font-semibold transition-all duration-300 hover:scale-105 ${
                  darkMode
                    ? "bg-slate-900 border-slate-800 hover:border-blue-500 hover:text-blue-400"
                    : "bg-white border-sky-100 hover:border-blue-500 hover:text-blue-600 shadow-sm"
                }`}
              >
                <FaLinkedinIn size={20} /> LinkedIn Profile
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className={`py-8 border-t text-center text-xs transition-colors duration-300 ${darkMode ? "border-slate-900 text-slate-500" : "border-sky-200 text-slate-600"}`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <p>© {new Date().getFullYear()} Davu Andrias Dzakwan</p>
        </div>
      </footer>
    </div>
  );
}
