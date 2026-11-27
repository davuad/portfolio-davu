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
  Database,
  Wrench,
  Smartphone,
  Briefcase,
  GraduationCap,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  Award,
  Layers,
  MapPin,
  School,
  Download,
  Users,
  FileText,
  ZoomIn,
  ChevronLeft,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedinIn, FaWhatsapp } from "react-icons/fa";

import SiPenjadwalan from "./assets/SiPenjadwalann.png";
import SiBencana from "./assets/SIBencana.jpeg";
import tokoapi from "./assets/tokoapi.jpeg";
import evacumap from "./assets/evacumap.jpeg";
import DashboardOmron from "./assets/DashboardOmron.png";
import CbtPreview from "./assets/cbt.png";
import logonamabg from "./assets/logonamabg.png";
import fotoku from "./assets/fotoku.png";

const CV_URL = "/CV_Davu_Andrias_Dzakwan.pdf"; 
const GITHUB = "https://github.com/davuad";
const LINKEDIN = "https://www.linkedin.com/in/davu-andrias-dzakwan/";
const EMAIL = "davuandrias01@gmail.com";
const WHATSAPP = "https://wa.me/6289506058027";
const WORK_NOTE = "Terbuka untuk penempatan Jabodetabek dan remote"; 

const NAV = [
  ["tentang", "Tentang Saya"],
  ["proyek", "Proyek"],
  ["keahlian", "Keahlian"],
  ["pengalaman", "Pengalaman"],
  ["sertifikasi", "Sertifikasi"],
  ["kontak", "Kontak"],
];

const SKILL_GROUPS = [
  {
    title: "Frontend",
    icon: Code,
    items: [
      "React.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Vite",
      "Chart.js",
      "Recharts",
    ],
    usedIn: "Dashboard Sensor, SiBencana, SiJadwal",
  },
  {
    title: "Backend & API",
    icon: Server,
    items: [
      "Laravel",
      "PHP",
      "CodeIgniter",
      "Node.js",
      "Python",
      "FastAPI",
      "REST API",
      "WebSocket / MQTT",
    ],
    usedIn: "SiJadwal, SiBencana, Toko API",
  },
  {
    title: "Database",
    icon: Database,
    items: ["MySQL"],
    usedIn: "SiJadwal, SiBencana, CBT Platform",
  },
  {
    title: "Tools",
    icon: Wrench,
    items: ["Git & GitHub", "Figma", "Postman"],
    usedIn: "Seluruh proyek, EvacuMap (Figma)",
  },
  {
    title: "Mobile (dasar)",
    icon: Smartphone,
    items: ["Flutter", "Dart"],
    usedIn: "Toko API Client",
  },
];

const PROJECTS = [
  {
    id: 1,
    title: "SiJadwal: Sistem Penjadwalan Perkuliahan",
    category: "web",
    image: SiPenjadwalan,
    featured: true,
    description:
      "Platform pencarian dan penyusunan jadwal perkuliahan otomatis untuk Jurusan Komputer dan Bisnis, dengan algoritma Constraint Programming, landing page publik, dan ekspor Excel/PDF.",
    problem:
      "Penyusunan jadwal kuliah secara manual rawan bentrok ruang dan dosen serta memakan waktu.",
    role: "Tugas Akhir. Membangun backend Laravel, layanan penjadwalan FastAPI dengan Google OR-Tools, dan antarmuka web.",
    highlights: [
      "Constraint Programming (Google OR-Tools) menghasilkan jadwal tanpa bentrok ruang dan dosen",
      "Landing page publik tanpa login dengan filter Prodi, Dosen, Kelas, dan Ruangan",
      "Ekspor jadwal ke Excel dan PDF sesuai filter yang dipilih",
    ],
    result:
      "Jadwal bebas bentrok dihasilkan otomatis, dan dosen serta mahasiswa dapat melihat dan mengunduhnya tanpa login. HAKI telah diajukan.",
    metrics: [], 
    tags: [
      "Laravel",
      "Python",
      "FastAPI",
      "Google OR-Tools",
      "MySQL",
      "Tailwind CSS",
    ],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 2,
    title: "SiBencana: Sistem Informasi Manajemen Bencana",
    category: "web",
    image: SiBencana,
    featured: true,
    description:
      "Sistem terintegrasi untuk Dinas Sosial Kabupaten Cilacap: posko pengungsian, stok dan penyaluran logistik, pendataan warga terdampak, serta pelaporan bencana berbasis wilayah.",
    problem:
      "Koordinasi stok logistik, posko, dan laporan bencana membutuhkan sistem yang terpusat.",
    role: "Full-stack: modul logistik, hak akses bertingkat, dan peta wilayah dengan Laravel dan Leaflet.",
    highlights: [
      "Manajemen stok gudang dan pencatatan distribusi bantuan ke setiap posko",
      "Hak akses bertingkat: Admin Dinsos, Petugas Posko, dan Pelapor Publik",
      "Pemetaan lokasi bencana dan alur penanganan berbasis wilayah",
    ],
    result:
      "Admin, petugas posko, dan pelapor publik bekerja dalam satu sistem dengan hak akses terpisah. HAKI telah diajukan.",
    metrics: [], 
    tags: ["Laravel", "Tailwind CSS", "MySQL", "Leaflet"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 3,
    title: "Industrial Sensor Monitoring Dashboard",
    category: "web",
    image: DashboardOmron,
    featured: true,
    description:
      "Dashboard telemetri industri real-time untuk memantau Regulator, Pressure DIF, Stepper Power, dan Stroke Length, lengkap dengan grafik tren, indikator status, dan kamera pengawas.",
    problem:
      "Operator perlu memantau parameter mesin secara langsung tanpa membaca data mentah.",
    role: "Frontend Developer Intern di PT Digital Optima Integra: antarmuka dashboard, visualisasi, dan integrasi data real-time.",
    highlights: [
      "Grafik tren real-time (Chart.js/Recharts) lewat WebSocket/MQTT",
      "Indikator status Stepper Power (ON/OFF) dan posisi Stepper",
      "Live camera feed dan tema Dark Mode high-contrast untuk pemantauan 24/7",
    ],
    result:
      "Operator memantau tren sensor, status daya, dan kamera mesin dalam satu layar.",
    metrics: [],
    tags: [
      "React",
      "Tailwind CSS",
      "Chart.js / Recharts",
      "Node.js",
      "WebSocket / MQTT",
    ],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 4,
    title: "EvacuMap: UI/UX Design System & Dashboard",
    category: "design",
    image: evacumap,
    description:
      "Desain Executive Dashboard untuk pimpinan dan Mobile Portal Siaga untuk relawan lapangan pada platform tanggap darurat bencana.",
    highlights: [
      "Dashboard dengan peta zona bahaya (Affected Zone Radius) dan statistik evakuasi",
      "Portal mobile berbasis autentikasi NIK untuk pendataan relawan",
      "Design System dengan elemen visual, tipografi, dan indikator status yang konsisten",
    ],
    note: "Seluruh angka pada desain adalah data simulasi.",
    tags: [
      "Figma",
      "UI/UX Design",
      "Design System",
      "Wireframing",
      "Prototyping",
    ],
    demoUrl:
      "https://www.figma.com/design/xiH8FwDrFYwqpmOoaLHCA6/EvacuMap-UI?node-id=3312-765",
    githubUrl: "#",
  },
  {
    id: 5,
    title: "Toko API Product Management Client",
    category: "app",
    image: tokoapi,
    description:
      "Aplikasi Flutter untuk mengelola katalog produk lewat RESTful API CodeIgniter: tambah produk, daftar barang, dan ubah harga.",
    highlights: [
      "Operasi CRUD produk terhubung ke RESTful API CodeIgniter",
      "Konsumsi data JSON untuk daftar barang dan rincian harga",
    ],
    tags: ["Flutter", "Dart", "CodeIgniter", "RESTful API", "MySQL"],
    demoUrl: "#",
    githubUrl: "https://github.com/davuad/PPM_FE_TokoApi",
  },
  {
    id: 6,
    title: "Computer Based Test (CBT) Platform",
    category: "web",
    image: CbtPreview,
    description:
      "Aplikasi ujian berbasis Laravel 11 dari program Project-Based Learning Build With Angga: manajemen course, siswa, dan modul CBT.",
    highlights: [
      "Manajemen course, peserta didik, dan kategori ujian",
      "Modul evaluasi Onboarding dan CBT",
    ],
    note: "Proyek latihan dari kelas Build With Angga.",
    tags: ["Laravel 11", "Tailwind CSS", "MySQL", "Blade"],
    demoUrl: "#",
    githubUrl: "https://github.com/davuad/cbt_laravel11",
  },
];

const CERTS = [
  {
    id: "bnsp",
    title: "Junior Web Developer",
    issuer: "LSP Informatika (BNSP)",
    date: "Agustus 2024",
    validity: "Berlaku s.d. Agustus 2027",
    credential: "620192513400301592024",
    file: "/sertifikat/bnspJWD.jpeg",
    skills: ["Clean Code", "Pemrograman terstruktur", "UI"],
  },
  {
    id: "vsga",
    title: "Junior Web Developer (VSGA)",
    issuer: "Digital Talent Scholarship, Komdigi",
    date: "22 - 26 Juli 2024",
    credential: "19389681110-7",
    file: "/sertifikat/jwd.png",
    skills: ["24 JP", "Web terstruktur", "Best Practices"],
  },
  {
    id: "dicoding",
    title: "Belajar Dasar Pemrograman Web",
    issuer: "Dicoding Indonesia",
    date: "Februari 2025",
    validity: "Berlaku s.d. Februari 2028",
    credential: "4EXGV9MM1XRL",
    file: "/sertifikat/dicoding-dasar-pemograman-web.png",
    verifyUrl: "https://www.dicoding.com/certificates/4EXGV9MM1XRL",
    skills: ["HTML5", "CSS3", "Responsive Design"],
  },
  {
    id: "dicoding-ai",
    title: "Belajar Dasar AI",
    issuer: "Dicoding Indonesia",
    date: "Oktober 2025",
    credential: "QLZ9698OMZ5D",
    file: "/sertifikat/dicoding-belajar dasar-ai.png",
    verifyUrl: "https://www.dicoding.com/certificates/QLZ9698OMZ5D",
    skills: ["Dasar AI", "Fundamental"],
  },
  {
    id: "dqlab-python",
    title: "Python Fundamental for Data Science",
    issuer: "DQLab",
    date: "Februari 2024",
    credential: "DQLABINTP1AEJTWI",
    file: "/sertifikat/dqlab-python.jpg",
    verifyUrl:
      "https://academy.dqlab.id/Certificate_check/result/DQLABINTP1AEJTWI",
    skills: ["Python", "Data Science"],
  },
  {
    id: "ccna",
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    date: "Juli 2024",
    file: "/sertifikat/cisco-ccna.png",
    verifyUrl:
      "https://www.credly.com/badges/9529101c-56c1-4710-b187-98a743fb7697",
    skills: ["Networking", "Cisco"],
  },
  {
    id: "mtcna",
    title: "MTCNA (MikroTik Certified Network Associate)",
    issuer: "MikroTik",
    date: "Juli 2025",
    credential: "2507NA0982",
    file: "/sertifikat/mikrotik-mtcna.png",
    skills: ["Networking", "MikroTik", "RouterOS"],
  },
];

const TIMELINE = {
  experience: [
    {
      period: "Agustus 2025 - Desember 2025",
      role: "Frontend Developer Intern",
      company: "PT Digital Optima Integra (DOIT)",
      description:
        "Membangun antarmuka sistem monitoring telemetri sensor industri dengan React, Tailwind CSS, dan Node.js, termasuk visualisasi data real-time lewat WebSocket/MQTT.",
      achievements: [
        "Dashboard real-time untuk sensor dan alat berat",
        "Komponen UI Dark Mode dan High Contrast untuk operator lapangan",
        "Integrasi live camera feed dan grafik telemetri",
      ],
    },
  ],
  projects: [
    {
      period: "Mei 2026 - Oktober 2026",
      role: "Tugas Akhir: SiJadwal",
      company: "Jurusan Komputer dan Bisnis, Politeknik Negeri Cilacap",
      description:
        "Merancang dan membangun sistem penjadwalan perkuliahan otomatis dengan Laravel, Python FastAPI, dan Google OR-Tools.",
      achievements: [
        "Algoritma Constraint Programming untuk jadwal bebas bentrok ruang dan dosen",
        "Landing page publik tanpa login untuk dosen dan mahasiswa",
        "Ekspor jadwal dinamis ke Excel dan PDF",
      ],
    },
    {
      period: "Mei 2026 - Juni 2026",
      role: "Full-Stack Web Developer: SiBencana",
      company: "Proyek Kerja Sama PNC untuk Dinas Sosial Kabupaten Cilacap", // TODO: sesuaikan status kerja sama
      description:
        "Mengembangkan sistem informasi manajemen bencana dengan Laravel dan Tailwind CSS untuk pengolahan data kebencanaan dan koordinasi logistik.",
      achievements: [
        "Manajemen stok gudang dan penyaluran bantuan",
        "Hak akses bertingkat: Admin Dinsos, Petugas Posko, Pelapor Publik",
        "Peta lokasi dan alur penanganan berbasis wilayah",
      ],
    },
  ],
  education: [
    {
      period: "2023 - 2026",
      role: "Diploma 3 Teknik Informatika",
      company: "Politeknik Negeri Cilacap (PNC)",
      description:
        "IPK 3.68/4.00. Fokus pada pemrograman web full-stack, basis data, struktur data, dan algoritma optimasi penjadwalan.",
      achievements: ["Tugas Akhir SiJadwal telah dipertahankan (defence)"],
    },
    {
      period: "2020 - 2023",
      role: "Sekolah Menengah Atas, MIPA",
      company: "SMAN 1 Cikarang Barat",
      description: "Jurusan MIPA.",
      achievements: [],
    },
  ],
  organisasi: [
    {
      period: "Agu 2024 - Sekarang",
      role: "Divisi Web",
      company: "Pemrograman Club, Politeknik Negeri Cilacap",
      description:
        "Memimpin dan membimbing 50+ peserta program StudyJam Web Basics.",
      achievements: [
        "Menyusun dan membimbing praktik dasar HTML, CSS, dan JavaScript",
      ],
    },
    {
      period: "Diajukan",
      role: "Pengajuan HAKI Perangkat Lunak",
      company: "Politeknik Negeri Cilacap",
      description:
        "Pendaftaran hak cipta untuk dua perangkat lunak karya sendiri.",
      achievements: [
        "SiJadwal: Sistem Penjadwalan Perkuliahan",
        "SiBencana: Sistem Informasi Manajemen Bencana",
      ],
    },
  ],
};

const TIMELINE_TABS = [
  ["experience", "Pengalaman Kerja", Briefcase],
  ["projects", "Proyek", Layers],
  ["education", "Pendidikan", GraduationCap],
  ["organisasi", "Organisasi & HAKI", Users],
];

const ok = (u) => u && u !== "#";
const TONE = {
  blue: { box: "bg-blue-500/10 text-blue-500", text: "text-blue-500" },
  sky: { box: "bg-sky-500/10 text-sky-500", text: "text-sky-500" },
  cyan: { box: "bg-cyan-500/10 text-cyan-500", text: "text-cyan-500" },
  indigo: { box: "bg-indigo-500/10 text-indigo-500", text: "text-indigo-500" },
};
const GRADIENT =
  "bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent";
const ACTIVE =
  "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md shadow-blue-500/20";

function Heading({ a, b, sub, t }) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-12">
      <h2 className="text-2xl min-[400px]:text-3xl sm:text-4xl font-extrabold tracking-tight">
        {a} <span className={GRADIENT}>{b}</span>
      </h2>
      <p className={`mt-4 text-base sm:text-lg ${t.faint}`}>{sub}</p>
    </div>
  );
}

function ProjectCard({ p, t, onOpen }) {
  return (
    <article
      className={`group rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-2 flex flex-col ${t.card} ${t.hover}`}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={p.image}
          alt={`Tampilan ${p.title}`}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {p.featured && (
          <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold bg-blue-600 text-white shadow-md">
            Unggulan
          </span>
        )}
      </div>
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold mb-2 group-hover:text-blue-500 transition-colors">
            {p.title}
          </h3>
          <p className={`text-sm mb-4 line-clamp-3 ${t.muted}`}>
            {p.description}
          </p>
        </div>
        <div>
          <div className="flex flex-wrap gap-2 mb-6">
            {p.tags.map((tag) => (
              <span
                key={tag}
                className={`px-2.5 py-1 rounded-md text-xs font-medium ${t.chip}`}
              >
                {tag}
              </span>
            ))}
          </div>
          <div
            className={`flex items-center justify-between pt-4 border-t ${t.line}`}
          >
            <button
              onClick={() => onOpen(p)}
              className="text-sm font-bold text-blue-500 hover:underline flex items-center gap-1"
            >
              Detail Lengkap <ChevronRight size={14} />
            </button>
            <div className="flex gap-3">
              {ok(p.githubUrl) && (
                <a
                  href={p.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Source code ${p.title}`}
                  className={`hover:text-blue-500 ${t.faint}`}
                >
                  <SiGithub size={18} />
                </a>
              )}
              {ok(p.demoUrl) && (
                <a
                  href={p.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Demo ${p.title}`}
                  className={`hover:text-blue-500 ${t.faint}`}
                >
                  <ExternalLink size={18} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function CertThumb({ src, alt }) {
  const [failed, setFailed] = useState(false);
  const pdf = /\.pdf$/i.test(src);
  if (pdf || failed)
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-blue-500">
        {pdf ? <FileText size={36} /> : <Award size={36} />}
        <span className="text-xs font-medium opacity-80">
          {pdf ? "Sertifikat (PDF)" : "Pratinjau segera tersedia"}
        </span>
      </div>
    );
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
    />
  );
}

function CertLightbox({ c, index, total, onClose, onPrev, onNext, t, dark }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [c.id]);
  const pdf = /\.pdf$/i.test(c.file);
  const nav =
    "absolute top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-slate-950/70 text-white hover:bg-blue-600 transition-colors";
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Sertifikat ${c.title}`}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl border shadow-2xl ${dark ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-white border-sky-100 text-slate-800"}`}
      >
        <button
          onClick={onClose}
          aria-label="Tutup"
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-950/70 text-white hover:bg-slate-800"
        >
          <X size={20} />
        </button>
        <div
          className={`relative flex items-center justify-center min-h-[30vh] sm:min-h-[40vh] px-12 sm:px-16 ${dark ? "bg-slate-950" : "bg-sky-50"}`}
        >
          {total > 1 && (
            <>
              <button
                onClick={onPrev}
                aria-label="Sertifikat sebelumnya"
                className={`${nav} left-2 sm:left-3`}
              >
                <ChevronLeft size={22} />
              </button>
              <button
                onClick={onNext}
                aria-label="Sertifikat berikutnya"
                className={`${nav} right-2 sm:right-3`}
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}
          {pdf ? (
            <iframe
              src={c.file}
              title={c.title}
              className="w-full h-[55vh] sm:h-[70vh]"
            />
          ) : failed ? (
            <div className={`p-10 text-center ${t.faint}`}>
              <Award size={40} className="mx-auto mb-3 text-blue-500" />
              <p className="text-sm">File sertifikat belum ditambahkan.</p>
            </div>
          ) : (
            <img
              src={c.file}
              alt={`Sertifikat ${c.title}`}
              onError={() => setFailed(true)}
              className="max-h-[50vh] sm:max-h-[65vh] w-auto max-w-full object-contain"
            />
          )}
        </div>
        <div className="p-5 sm:p-8 space-y-3">
          <p className={`text-xs ${t.faint}`}>
            {index + 1} dari {total}
          </p>
          <h3 className="text-xl sm:text-2xl font-bold">{c.title}</h3>
          <p className="text-sm font-semibold text-blue-500">{c.issuer}</p>
          <p className={`text-sm ${t.muted}`}>
            {c.date}
            {c.validity ? ` · ${c.validity}` : ""}
          </p>
          <p className={`text-sm ${t.faint}`}>ID kredensial: {c.credential}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            {c.verifyUrl && (
              <a
                href={c.verifyUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm flex items-center gap-2"
              >
                <ExternalLink size={16} /> Verifikasi Online
              </a>
            )}
            {!failed && (
              <a
                href={c.file}
                target="_blank"
                rel="noreferrer"
                className={`px-5 py-2.5 rounded-xl border font-semibold text-sm flex items-center gap-2 ${t.ghost}`}
              >
                <Download size={16} /> Buka File Asli
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectTab, setProjectTab] = useState("all");
  const [selected, setSelected] = useState(null);
  const [timelineTab, setTimelineTab] = useState("experience");
  const [certIdx, setCertIdx] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  // Judul & deskripsi (untuk SEO penuh, taruh juga di index.html)
  useEffect(() => {
    document.title = "Davu Andrias Dzakwan | Frontend Developer";
    let m = document.querySelector('meta[name="description"]');
    if (!m) {
      m = document.createElement("meta");
      m.name = "description";
      document.head.appendChild(m);
    }
    m.content =
      "Portfolio Davu Andrias Dzakwan, Frontend Developer (React.js, Tailwind CSS) lulusan D3 Teknik Informatika PNC. Proyek: dashboard IoT real-time, SiJadwal, SiBencana.";
  }, []);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  useEffect(() => {
    if (certIdx === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setCertIdx(null);
      if (e.key === "ArrowLeft")
        setCertIdx((i) => (i + CERTS.length - 1) % CERTS.length);
      if (e.key === "ArrowRight") setCertIdx((i) => (i + 1) % CERTS.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [certIdx !== null]);

  const t = darkMode
    ? {
        page: "bg-slate-950 text-slate-100",
        band: "border-slate-900 bg-slate-950/60",
        card: "bg-slate-900/80 border-slate-800",
        hover:
          "hover:border-slate-700 hover:shadow-2xl hover:shadow-blue-500/10",
        muted: "text-slate-300",
        faint: "text-slate-400",
        chip: "bg-slate-800 text-blue-300",
        ghost:
          "bg-slate-900 border-slate-700 hover:bg-slate-800 text-slate-200",
        tab: "bg-slate-900 border border-slate-800 text-slate-300 hover:text-white",
        nav: "bg-slate-950/80 border-slate-800/80",
        link: "text-slate-300 hover:text-white hover:bg-slate-800/60",
        line: "border-slate-800/60",
        ring: "ring-slate-950",
      }
    : {
        page: "bg-sky-50/60 text-slate-800",
        band: "border-sky-100 bg-sky-100/40",
        card: "bg-white border-sky-100 shadow-sm",
        hover: "hover:shadow-xl",
        muted: "text-slate-600",
        faint: "text-slate-600",
        chip: "bg-sky-100 text-blue-700",
        ghost:
          "bg-white border-sky-200 hover:bg-sky-50 text-slate-800 shadow-sm",
        tab: "bg-white border border-sky-100 text-slate-600 hover:text-slate-900 shadow-sm",
        nav: "bg-white/80 border-sky-100",
        link: "text-slate-600 hover:text-slate-900 hover:bg-sky-100/60",
        line: "border-sky-100",
        ring: "ring-sky-50",
      };

  const tabCls = (active) =>
    `px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 flex items-center gap-2 whitespace-nowrap ${active ? ACTIVE : t.tab}`;
  const featured = PROJECTS.filter((p) => p.featured);
  const others = PROJECTS.filter((p) => !p.featured);
  const filtered = PROJECTS.filter((p) => p.category === projectTab);

  const stats = [
    {
      icon: School,
      color: "blue",
      value: "3.68",
      label: "IPK D3 Teknik Informatika",
    },
    {
      icon: Briefcase,
      color: "sky",
      value: "5 Bulan",
      label: "Magang Frontend Developer",
    },
    {
      icon: Layers,
      color: "cyan",
      value: "5+",
      label: "Proyek berbasis Project Based Learning (PBL)",
    },
    {
      icon: Award,
      color: "indigo",
      value: `${CERTS.length}`,
      label: "Sertifikasi & Pelatihan",
    },
  ];

  return (
    <div
      className={`min-h-screen overflow-x-hidden font-sans transition-colors duration-300 ${t.page}`}
    >
      {/* BACKGROUND DECORATION */}
      <div
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className={`absolute -top-40 -right-40 w-96 h-96 rounded-full blur-3xl opacity-25 ${darkMode ? "bg-blue-600" : "bg-sky-300"}`}
        />
        <div
          className={`absolute top-1/2 -left-40 w-96 h-96 rounded-full blur-3xl opacity-25 ${darkMode ? "bg-cyan-600" : "bg-indigo-300"}`}
        />
        <div
          className={`absolute -bottom-40 right-1/3 w-96 h-96 rounded-full blur-3xl opacity-25 ${darkMode ? "bg-indigo-700" : "bg-blue-200"}`}
        />
      </div>

      {/* NAVBAR */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b transition-colors duration-300 ${t.nav}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-cyan-500 to-sky-400 flex items-center justify-center shadow-lg shadow-blue-500/25 group-hover:scale-105 transition-transform duration-300 overflow-hidden">
                <img
                  src={logonamabg}
                  alt="Logo DA"
                  className="w-full h-full object-cover scale-130"
                />
              </div>
              <span className="font-bold text-base sm:text-lg tracking-tight truncate max-w-[9.5rem] min-[400px]:max-w-none bg-gradient-to-r from-blue-500 via-cyan-500 to-sky-400 bg-clip-text text-transparent">
                Davu Andrias Dzakwan
              </span>
            </a>

            <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              {NAV.map(([id, label]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${t.link}`}
                >
                  {label}
                </a>
              ))}
              <a
                href={CV_URL}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 shadow-md shadow-blue-500/20"
              >
                <Download size={16} /> Download CV
              </a>
              <button
                onClick={() => setDarkMode(!darkMode)}
                aria-label="Ganti mode terang/gelap"
                className={`ml-1 p-2 rounded-xl border transition-all ${darkMode ? "bg-slate-900 border-slate-800 text-amber-400 hover:bg-slate-800" : "bg-sky-100/70 border-sky-200 text-slate-700 hover:bg-sky-200/70"}`}
              >
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>

            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={() => setDarkMode(!darkMode)}
                aria-label="Ganti mode terang/gelap"
                className={`p-2 rounded-xl border ${darkMode ? "bg-slate-900 border-slate-800 text-amber-400" : "bg-sky-100 border-sky-200 text-slate-700"}`}
              >
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Buka menu"
                aria-expanded={menuOpen}
                className={`p-2 rounded-xl border ${darkMode ? "bg-slate-900 border-slate-800 text-slate-200" : "bg-sky-100 border-sky-200 text-slate-700"}`}
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {menuOpen && (
          <div
            className={`lg:hidden border-b px-4 pt-2 pb-6 space-y-2 max-h-[calc(100vh-4rem)] overflow-y-auto animate-fadeIn ${darkMode ? "bg-slate-950 border-slate-800" : "bg-white border-sky-100"}`}
          >
            {NAV.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-lg text-base font-medium ${t.link}`}
              >
                {label}
              </a>
            ))}
            <a
              href={CV_URL}
              download
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-600"
            >
              <Download size={18} /> Download CV
            </a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold tracking-wide transition-all bg-blue-500/10 border-blue-500/30 text-blue-500">
                <Sparkles size={14} /> Open to Work: Frontend Developer
              </div>
              <h1 className="text-3xl min-[400px]:text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                Halo, saya{" "}
                <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-sky-300 bg-clip-text text-transparent">
                  Davu Andrias Dzakwan
                </span>
              </h1>
              <p
                className={`text-base sm:text-xl max-w-2xl mx-auto lg:mx-0 leading-relaxed ${t.muted}`}
              >
                Frontend Developer lulusan D3 Teknik Informatika PNC (IPK 3.68).
                Membangun dashboard IoT real-time dan sistem penjadwalan
                otomatis berbasis Constraint Programming dengan React.js,
                Tailwind CSS, dan Laravel.
              </p>
              <p className={`text-sm font-medium ${t.faint}`}>{WORK_NOTE}</p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <a
                  href="#proyek"
                  className="px-7 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 shadow-lg shadow-blue-500/25 transition-all hover:scale-105 flex items-center justify-center gap-2 w-full sm:w-auto"
                >
                  Lihat Proyek <ChevronRight size={18} />
                </a>
                <a
                  href={CV_URL}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-7 py-3.5 rounded-xl font-semibold border transition-all hover:scale-105 flex items-center justify-center gap-2 w-full sm:w-auto ${t.ghost}`}
                >
                  <Download size={18} /> Download CV
                </a>
                <a
                  href="#kontak"
                  className={`px-7 py-3.5 rounded-xl font-semibold border transition-all hover:scale-105 flex items-center justify-center gap-2 w-full sm:w-auto ${t.ghost}`}
                >
                  Hubungi Saya <Mail size={18} />
                </a>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-4 pt-4">
                <span
                  className={`text-xs font-semibold uppercase tracking-wider ${t.faint}`}
                >
                  Ikuti saya:
                </span>
                {[
                  [GITHUB, "GitHub", SiGithub],
                  [LINKEDIN, "LinkedIn", FaLinkedinIn],
                ].map(([href, name, Icon]) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={name}
                    className={`p-2.5 rounded-xl border transition-all hover:scale-110 hover:border-blue-500 ${t.ghost}`}
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            {/* AVATAR */}
            <div className="lg:col-span-5 flex justify-center relative">
              <div className="relative w-64 h-64 min-[400px]:w-72 min-[400px]:h-72 sm:w-80 sm:h-80 md:w-96 md:h-96">
                <div
                  className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-600 via-cyan-500 to-sky-300 blur-2xl opacity-35 animate-pulse"
                  aria-hidden="true"
                />
                <div
                  className={`relative w-full h-full rounded-3xl p-3 border shadow-2xl backdrop-blur-xl flex flex-col items-center justify-center overflow-hidden ${t.card}`}
                >
                  <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full flex items-center justify-center">
                    <img
                      src={fotoku}
                      alt="Foto Davu Andrias Dzakwan"
                      className="w-full h-full object-cover scale-130"
                    />
                  </div>
                  <div className="text-center mt-6">
                    <h3 className="font-bold text-xl">Davu Andrias Dzakwan</h3>
                    <p className={`text-sm mt-1 ${t.faint}`}>
                      Kab. Bekasi, Jawa Barat
                    </p>
                  </div>
                  {/* badge dipindah ke dalam kartu agar tidak terpotong */}
                  <div
                    className={`absolute top-6 left-3 px-3.5 py-2 rounded-xl border shadow-lg flex items-center gap-2 text-xs font-semibold ${darkMode ? "bg-slate-900/90 border-slate-800 text-cyan-400" : "bg-white/90 border-sky-200 text-cyan-700"}`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />{" "}
                    Fresh Graduate
                  </div>
                  <div
                    className={`absolute bottom-8 right-3 px-3.5 py-2 rounded-xl border shadow-lg flex items-center gap-2 text-xs font-semibold ${darkMode ? "bg-slate-900/90 border-slate-800 text-blue-400" : "bg-white/90 border-sky-200 text-blue-700"}`}
                  >
                    <Code size={16} /> Frontend Developer
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TENTANG */}
      <section
        id="tentang"
        className={`scroll-mt-20 py-14 sm:py-20 relative z-10 border-t ${t.band}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Heading
            a="Tentang"
            b="Saya"
            sub="Latar belakang singkat dan hal yang saya kerjakan."
            t={t}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className={`text-base sm:text-lg leading-relaxed ${t.muted}`}>
                Saya lulusan D3 Teknik Informatika Politeknik Negeri Cilacap
                yang berfokus pada pengembangan antarmuka web dengan React.js
                dan Tailwind CSS. Selama lima bulan magang di PT Digital Optima
                Integra, saya membangun dashboard monitoring sensor industri
                real-time. Di luar frontend, saya membangun sistem berbasis
                Laravel dan FastAPI, termasuk sistem penjadwalan otomatis yang
                diajukan HAKI. Saya juga membimbing 50+ peserta belajar dasar
                web di Pemrograman Club PNC.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Antarmuka web responsif (React.js, Tailwind CSS)",
                  "Dashboard IoT real-time (WebSocket/MQTT)",
                  "Backend Laravel dan FastAPI",
                  "Pengajuan HAKI untuk 2 perangkat lunak",
                ].map((x) => (
                  <div key={x} className="flex items-center gap-3">
                    <CheckCircle2
                      className="text-cyan-500 shrink-0"
                      size={20}
                    />
                    <span className="text-sm font-medium">{x}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {stats.map(({ icon: Icon, color, value, label }) => (
                <div
                  key={label}
                  className={`p-4 sm:p-6 rounded-2xl border ${t.card}`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl ${TONE[color].box} flex items-center justify-center mb-4`}
                  >
                    <Icon size={24} />
                  </div>
                  <p
                    className={`text-2xl sm:text-3xl font-extrabold ${TONE[color].text}`}
                  >
                    {value}
                  </p>
                  <p className={`text-sm mt-1 font-medium ${t.faint}`}>
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROYEK */}
      <section
        id="proyek"
        className="scroll-mt-20 py-14 sm:py-20 relative z-10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Heading
            a="Galeri"
            b="Proyek"
            sub="Tiga proyek unggulan dan beberapa proyek pendukung, dari proyek profesional maupun personal."
            t={t}
          />

          <div className="flex gap-2 mb-12 overflow-x-auto pb-2 sm:justify-center">
            {[
              ["all", "Semua Proyek"],
              ["web", "Aplikasi Web"],
              ["app", "Aplikasi Mobile"],
              ["design", "UI/UX Design"],
            ].map(([id, label]) => (
              <button
                key={id}
                onClick={() => setProjectTab(id)}
                className={tabCls(projectTab === id)}
              >
                {label}
              </button>
            ))}
          </div>

          {projectTab === "all" ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {featured.map((p) => (
                  <ProjectCard key={p.id} p={p} t={t} onOpen={setSelected} />
                ))}
              </div>
              <h3 className="text-2xl font-bold mt-16 mb-8">Proyek Lainnya</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {others.map((p) => (
                  <ProjectCard key={p.id} p={p} t={t} onOpen={setSelected} />
                ))}
              </div>
            </>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((p) => (
                <ProjectCard key={p.id} p={p} t={t} onOpen={setSelected} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* MODAL STUDI KASUS */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn"
          onClick={() => setSelected(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-2xl rounded-3xl overflow-hidden border shadow-2xl max-h-[90vh] overflow-y-auto ${darkMode ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-white border-sky-100 text-slate-800"}`}
          >
            <button
              onClick={() => setSelected(null)}
              aria-label="Tutup"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-950/60 text-white hover:bg-slate-800 transition-colors"
            >
              <X size={20} />
            </button>
            <img
              src={selected.image}
              alt={`Tampilan ${selected.title}`}
              className="w-full h-64 object-cover"
            />

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-2">{selected.title}</h3>
                <p className={t.muted}>{selected.description}</p>
                {selected.note && (
                  <p className={`mt-2 text-sm italic ${t.faint}`}>
                    {selected.note}
                  </p>
                )}
              </div>

              {[
                ["Masalah", selected.problem],
                ["Peran Saya", selected.role],
              ].map(
                ([label, text]) =>
                  text && (
                    <div key={label}>
                      <h4 className="text-sm font-bold uppercase tracking-wider mb-2 text-blue-500">
                        {label}
                      </h4>
                      <p className={`text-sm leading-relaxed ${t.muted}`}>
                        {text}
                      </p>
                    </div>
                  ),
              )}

              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider mb-3 text-blue-500">
                  {selected.problem ? "Solusi" : "Sorotan Utama"}
                </h4>
                <ul className="space-y-2">
                  {selected.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm">
                      <CheckCircle2
                        size={16}
                        className="text-cyan-500 shrink-0 mt-0.5"
                      />{" "}
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selected.result && (
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider mb-2 text-blue-500">
                    Hasil
                  </h4>
                  <p className={`text-sm leading-relaxed ${t.muted}`}>
                    {selected.result}
                  </p>
                  {selected.metrics?.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                      {selected.metrics.map((m) => (
                        <div
                          key={m.label}
                          className={`p-3 rounded-xl border text-center ${t.card}`}
                        >
                          <p className="text-xl font-extrabold text-blue-500">
                            {m.value}
                          </p>
                          <p className={`text-xs ${t.faint}`}>{m.label}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider mb-3 text-blue-500">
                  Teknologi
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selected.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold ${t.chip}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {(ok(selected.demoUrl) || ok(selected.githubUrl)) && (
                <div className={`flex flex-wrap gap-3 pt-4 border-t ${t.line}`}>
                  {ok(selected.demoUrl) && (
                    <a
                      href={selected.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm flex items-center gap-2 shadow-lg shadow-blue-600/20"
                    >
                      <ExternalLink size={16} />{" "}
                      {selected.category === "design"
                        ? "Lihat Prototipe"
                        : "Live Demo"}
                    </a>
                  )}
                  {ok(selected.githubUrl) && (
                    <a
                      href={selected.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`px-6 py-2.5 rounded-xl border font-semibold text-sm flex items-center gap-2 ${t.ghost}`}
                    >
                      <SiGithub size={16} /> Source Code
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* KEAHLIAN */}
      <section
        id="keahlian"
        className={`scroll-mt-20 py-14 sm:py-20 relative z-10 border-t ${t.band}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Heading
            a="Keahlian &"
            b="Tech Stack"
            sub="Teknologi yang saya pakai, beserta proyek tempat saya memakainya."
            t={t}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILL_GROUPS.map(({ title, icon: Icon, items, usedIn }) => (
              <div
                key={title}
                className={`p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${t.card}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-bold text-lg">{title}</h3>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {items.map((s) => (
                    <span
                      key={s}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium ${t.chip}`}
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <p className={`text-xs ${t.faint}`}>Dipakai di: {usedIn}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PENGALAMAN */}
      <section
        id="pengalaman"
        className="scroll-mt-20 py-14 sm:py-20 relative z-10"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Heading
            a="Rekam"
            b="Jejak"
            sub="Pengalaman kerja, proyek, pendidikan, dan organisasi."
            t={t}
          />

          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {TIMELINE_TABS.map(([id, label, Icon]) => (
              <button
                key={id}
                onClick={() => setTimelineTab(id)}
                className={tabCls(timelineTab === id)}
              >
                <Icon size={16} /> {label}
              </button>
            ))}
          </div>

          <div className="relative border-l-2 border-blue-500/30 ml-3 md:ml-32 space-y-10 md:space-y-12">
            {TIMELINE[timelineTab].map((item) => (
              <div key={item.role} className="relative pl-6 sm:pl-8 group">
                <div
                  className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-blue-500 ring-4 ${t.ring} group-hover:scale-125 transition-transform duration-300`}
                />
                <div className="md:absolute md:-left-36 md:top-1 md:text-right text-xs font-extrabold uppercase tracking-wider text-blue-500 mb-2 md:mb-0 md:w-28">
                  {item.period}
                </div>
                <div
                  className={`p-5 sm:p-6 rounded-2xl border break-words transition-all duration-300 ${t.card}`}
                >
                  <h3 className="text-lg sm:text-xl font-bold">{item.role}</h3>
                  <p className="text-sm font-semibold text-blue-500 mb-1">
                    {item.company}
                  </p>
                  {item.validity && (
                    <p className={`text-xs mb-3 ${t.faint}`}>{item.validity}</p>
                  )}
                  <p className={`text-sm my-3 leading-relaxed ${t.muted}`}>
                    {item.description}
                  </p>
                  {item.achievements.length > 0 && (
                    <ul className="space-y-1.5">
                      {item.achievements.map((a) => (
                        <li key={a} className="flex items-start gap-2 text-sm">
                          <span className="w-1.5 h-1.5 mt-2 rounded-full bg-cyan-400 shrink-0" />
                          <span className={t.muted}>{a}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {(item.credential || item.link) && (
                    <div
                      className={`flex flex-wrap items-center gap-3 mt-4 pt-4 border-t text-xs ${t.line}`}
                    >
                      {item.credential && (
                        <span className={t.faint}>{item.credential}</span>
                      )}
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                          className="font-bold text-blue-500 hover:underline inline-flex items-center gap-1"
                        >
                          Lihat Sertifikat <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERTIFIKASI */}
      <section
        id="sertifikasi"
        className={`scroll-mt-20 py-14 sm:py-20 relative z-10 border-t ${t.band}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Heading
            a="Sertifikasi &"
            b="Pelatihan"
            sub="Klik sertifikat untuk melihat pratinjau dan memverifikasinya."
            t={t}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {CERTS.map((c, i) => (
              <article
                key={c.id}
                className={`group rounded-2xl overflow-hidden border flex flex-col transition-all duration-300 hover:-translate-y-1 ${t.card} ${t.hover}`}
              >
                <button
                  onClick={() => setCertIdx(i)}
                  aria-label={`Pratinjau sertifikat ${c.title}`}
                  className={`relative h-44 overflow-hidden ${darkMode ? "bg-slate-800/50" : "bg-sky-50"}`}
                >
                  <CertThumb src={c.file} alt={`Sertifikat ${c.title}`} />
                  <span className="absolute inset-0 bg-slate-950/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-sm font-semibold">
                    <ZoomIn size={18} /> Pratinjau
                  </span>
                </button>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-bold text-base leading-snug">
                    {c.title}
                  </h3>
                  <p className="text-sm font-semibold text-blue-500 mt-1">
                    {c.issuer}
                  </p>
                  <p className={`text-xs mt-2 ${t.faint}`}>
                    {c.date}
                    {c.validity ? ` · ${c.validity}` : ""}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {c.skills.map((k) => (
                      <span
                        key={k}
                        className={`px-2 py-0.5 rounded-md text-xs font-medium ${t.chip}`}
                      >
                        {k}
                      </span>
                    ))}
                  </div>
                  <div
                    className={`flex items-center justify-between mt-auto pt-4 border-t text-sm ${t.line}`}
                  >
                    <button
                      onClick={() => setCertIdx(i)}
                      className="font-bold text-blue-500 hover:underline flex items-center gap-1"
                    >
                      Lihat <ChevronRight size={14} />
                    </button>
                    {c.verifyUrl && (
                      <a
                        href={c.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Verifikasi ${c.title}`}
                        className={`hover:text-blue-500 ${t.faint}`}
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {certIdx !== null && (
        <CertLightbox
          c={CERTS[certIdx]}
          index={certIdx}
          total={CERTS.length}
          t={t}
          dark={darkMode}
          onClose={() => setCertIdx(null)}
          onPrev={() => setCertIdx((certIdx + CERTS.length - 1) % CERTS.length)}
          onNext={() => setCertIdx((certIdx + 1) % CERTS.length)}
        />
      )}

      {/* KONTAK */}
      <section
        id="kontak"
        className={`scroll-mt-20 py-14 sm:py-20 relative z-10 border-t ${t.band}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Heading
            a="Informasi"
            b="Kontak"
            sub="Terbuka untuk kesempatan karir, proyek web baru, atau diskusi seputar frontend."
            t={t}
          />

          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                href: `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`,
                icon: Mail,
                label: "Email",
                value: EMAIL,
                color: "blue",
              },
              {
                href: WHATSAPP,
                icon: FaWhatsapp,
                label: "WhatsApp",
                value: "+62 895-0605-8027",
                color: "cyan",
              },
              {
                icon: MapPin,
                label: "Domisili",
                value: "Kab. Bekasi, Jawa Barat",
                color: "indigo",
              },
            ].map(({ href, icon: Icon, label, value, color }) => {
              const body = (
                <>
                  <div
                    className={`p-4 rounded-2xl ${TONE[color].box} shrink-0`}
                  >
                    <Icon size={24} />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-xs font-bold uppercase tracking-wider mb-1 ${t.faint}`}
                    >
                      {label}
                    </p>
                    <p className="font-semibold text-base break-words">
                      {value}
                    </p>
                  </div>
                </>
              );
              const cls = `p-5 sm:p-6 rounded-3xl border flex items-center gap-4 sm:gap-5 transition-all duration-300 ${t.card}`;
              return href ? (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className={`${cls} hover:-translate-y-1 hover:border-blue-500/50`}
                >
                  {body}
                </a>
              ) : (
                <div key={label} className={cls}>
                  {body}
                </div>
              );
            })}
          </div>

          <div className="mt-10 sm:mt-12 flex flex-wrap justify-center gap-3 sm:gap-4">
            <a
              href={CV_URL}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-2xl flex items-center gap-3 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-600 hover:scale-105 transition-all shadow-lg shadow-blue-500/20"
            >
              <Download size={20} /> Download CV
            </a>
            {[
              [GITHUB, "GitHub", SiGithub],
              [LINKEDIN, "LinkedIn", FaLinkedinIn],
            ].map(([href, name, Icon]) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                className={`px-6 py-3.5 rounded-2xl border flex items-center gap-3 text-sm font-semibold transition-all hover:scale-105 hover:border-blue-500 ${t.ghost}`}
              >
                <Icon size={20} /> {name}
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer
        className={`py-8 border-t text-center text-xs ${darkMode ? "border-slate-900 text-slate-400" : "border-sky-200 text-slate-600"}`}
      >
        <p>© {new Date().getFullYear()} Davu Andrias Dzakwan</p>
      </footer>
    </div>
  );
}
