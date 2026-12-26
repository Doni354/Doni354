export type CVLang = "en" | "id";

export interface CVExperience {
  role: string;
  organization: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface CVProject {
  name: string;
  tag: string;
  period: string;
  url?: string;
  summary: string;
}

export interface CVEducation {
  institution: string;
  degree: string;
  period: string;
  note: string;
}

export interface CVSkillRow {
  category: string;
  items: string;
}

export interface CVContent {
  lang: CVLang;
  name: string;
  headline: string;
  location: string;
  email: string;
  phone: string;
  phoneHref: string;
  portfolioLabel: string;
  portfolioUrl: string;
  githubLabel: string;
  githubUrl: string;
  linkedinLabel: string;
  linkedinUrl: string;
  sectionTitles: {
    summary: string;
    experience: string;
    projects: string;
    education: string;
    skills: string;
    honors: string;
  };
  summary: string;
  experience: CVExperience[];
  projects: CVProject[];
  education: CVEducation[];
  skills: CVSkillRow[];
  honors: string[];
}

export const CV_DATA: Record<CVLang, CVContent> = {
  en: {
    lang: "en",
    name: "AIDIL FITRAH ROMADHONI",
    headline: "Full-Stack & Backend Engineer | IoT & Scalable Systems",
    location: "Surabaya, East Java, Indonesia",
    email: "doni.smpn1@gmail.com",
    phone: "+62 896-8332-2400",
    phoneHref: "https://wa.me/6289683322400",
    portfolioLabel: "doni354.vercel.app",
    portfolioUrl: "https://doni354.vercel.app/",
    githubLabel: "github.com/Doni354",
    githubUrl: "https://github.com/Doni354",
    linkedinLabel: "linkedin.com/in/aidil-fitrah-romadhoni",
    linkedinUrl: "https://www.linkedin.com/in/aidil-fitrah-romadhoni-61b49a2b3/",
    sectionTitles: {
      summary: "PROFESSIONAL SUMMARY",
      experience: "WORK EXPERIENCE",
      projects: "KEY ENGINEERING SYSTEMS",
      education: "EDUCATION",
      skills: "TECHNICAL SKILLS",
      honors: "HONORS & CERTIFICATIONS",
    },
    summary:
      "Software Engineering undergraduate at Telkom University Surabaya and FIKSI 2024 National Gold Medalist specializing in backend architecture, real-time Firebase/Node.js systems, GoLang/Laravel APIs, and hardware-to-cloud IoT telemetry. Experienced leading technical operations and building multi-tenant production platforms from zero to deployment.",
    experience: [
      {
        role: "Chief Operating Officer (COO) & Lead Backend Engineer",
        organization: "Vorce (vorce.id)",
        location: "Remote · Indonesia",
        period: "2025 – Present",
        bullets: [
          "Lead technical operations and serve as primary architecture advisor for feature feasibility across a multi-tenant HRIS platform (Mekari Talenta-class workflows) serving web and Android clients.",
          "Architected and shipped core backend modules from scratch using Node.js and Firebase (Cloud Firestore, Auth, Cloud Functions) with strict company-level tenant isolation.",
          "Manage DevOps pipelines and engineered automated server-timestamp employee shift detection to eliminate client clock tampering during attendance check-ins.",
          "Coordinated cross-company system integration between VeLinked and the Hora platform (PT Sama Mikro Solusi, Medan).",
        ],
      },
      {
        role: "Full-Stack & Backend Web Developer",
        organization: "Haltech (PT Halteku Digital Indonesia)",
        location: "Remote · Indonesia",
        period: "Oct 2023 – 2025",
        bullets: [
          "Built GoLang RESTful APIs backed by normalized PostgreSQL schemas powering Flutter mobile apps and web frontends.",
          "Engineered real-time web dashboards connected to Firebase Firestore & Realtime Database for live IoT vehicle telemetry.",
          "Maintained and shipped production modules for PHP (Laravel & CodeIgniter) client platforms including WisnuFarma CMS.",
        ],
      },
      {
        role: "Web Developer & Technical SEO Specialist (Internship)",
        organization: "PT Elecomp Software House",
        location: "Malang, Indonesia",
        period: "Jul 2024 – Dec 2024",
        bullets: [
          "Delivered ~25 responsive SME company profile websites with semantic HTML5, CSS3, JavaScript, and PHP.",
          "Executed technical on-page SEO audits and asset optimization to boost mobile Core Web Vitals and PageSpeed scores.",
        ],
      },
    ],
    projects: [
      {
        name: "VeLinked — Real-Time IoT Fleet Telemetry (Merged into Vorce)",
        tag: "FIKSI 2024 National Gold · ESP32 · Firebase RTDB · WebSockets",
        period: "2024 – Present",
        url: "https://velinked-web.web.app/",
        summary:
          "Built low-latency ESP32-to-Firebase telemetry dashboard streaming live GPS, speed, and diagnostics; won 1st Place National Gold at FIKSI 2024 and evolved into Vorce.",
      },
      {
        name: "SPMB / PPDB Tulungagung Regency — Admissions UI & k6 Load Testing",
        tag: "Grafana k6 · JavaScript · REST API · Stress Testing",
        period: "2024 – 2025",
        summary:
          "Redesigned student admissions visualization dashboard, built automated dummy-data CLI generators, and executed k6 concurrent stress tests to benchmark peak enrollment throughput.",
      },
      {
        name: "E-DISPEN SMAN 1 Rejotangan / SmartSchool & RFID IoT Attendance",
        tag: "Firebase Firestore · ESP8266/ESP32 · RFID RC522 · Google Sheets API",
        period: "2024 – Present",
        url: "https://smartschool-34158.web.app/",
        summary:
          "Operates in live school production with 1,000+ digital permission slips processed; paired with contactless ESP8266/ESP32 RFID hardware logging verified timestamps to Realtime DB & Sheets.",
      },
      {
        name: "Noury Commerce POS & INFRIA AI Gateway (R&D)",
        tag: "Next.js · TypeScript · Node.js · Firebase · n8n · LLM/RAG",
        period: "2025 – 2026",
        url: "https://noury-se.vercel.app/",
        summary:
          "Shipped unified pre-order storefront, QR ticket scanner, and booth POS for Noury; architecting INFRIA unified AI gateway & RAG middleware for Next.js and Flutter apps.",
      },
    ],
    education: [
      {
        institution: "Telkom University Surabaya",
        degree: "B.Sc. in Software Engineering (S1 Rekayasa Perangkat Lunak)",
        period: "Aug 2025 – Present",
        note: "Active in BEM Goes to Desa 2026 research web & IoT security hardware development.",
      },
      {
        institution: "SMK Negeri 1 Boyolangu",
        degree: "Vocational High School — Software Engineering (RPL)",
        period: "Jul 2022 – May 2025",
        note: "Top Distinction UKK Competency Project (Kasir.IDon Laravel POS) · FIKSI 2024 National Gold.",
      },
    ],
    skills: [
      {
        category: "Languages",
        items: "TypeScript, JavaScript (ES6+), GoLang, PHP, C++ (Embedded IoT), SQL, HTML5, CSS3",
      },
      {
        category: "Frameworks & Backend",
        items: "Node.js, Express, Next.js, React, Laravel, CodeIgniter, Tailwind CSS, RESTful APIs, WebSockets",
      },
      {
        category: "Cloud, Databases & IoT",
        items: "Firebase (Firestore, Realtime DB, Cloud Functions, Auth), GCP, PostgreSQL, MySQL, ESP32/ESP8266, RFID RC522",
      },
      {
        category: "DevOps, QA & Operations",
        items: "DevOps Pipelines, Vercel, Grafana k6 Load Testing, Git & GitHub, Technical SEO, Architecture Advisory & Team Ops",
      },
    ],
    honors: [
      "1st Place / National Gold Medalist — FIKSI 2024 Digital Technology (Puspresnas, Kemendikbudristek RI · VeLinked Team)",
      "Top Distinction UKK RPL Certification — Kasir.IDon Full-Stack Laravel POS & Inventory System (SMKN 1 Boyolangu, 2024)",
      "Samsung Innovation Campus Participant (Python & Logic Assessment) · Compfest 17 Cybersecurity Workshop Certificate",
    ],
  },

  id: {
    lang: "id",
    name: "AIDIL FITRAH ROMADHONI",
    headline: "Full-Stack & Backend Engineer | IoT & Sistem Berskala Besar",
    location: "Surabaya, Jawa Timur, Indonesia",
    email: "doni.smpn1@gmail.com",
    phone: "+62 896-8332-2400",
    phoneHref: "https://wa.me/6289683322400",
    portfolioLabel: "doni354.vercel.app",
    portfolioUrl: "https://doni354.vercel.app/",
    githubLabel: "github.com/Doni354",
    githubUrl: "https://github.com/Doni354",
    linkedinLabel: "linkedin.com/in/aidil-fitrah-romadhoni",
    linkedinUrl: "https://www.linkedin.com/in/aidil-fitrah-romadhoni-61b49a2b3/",
    sectionTitles: {
      summary: "RINGKASAN PROFESIONAL",
      experience: "PENGALAMAN KERJA",
      projects: "PROYEK & SISTEM UTAMA",
      education: "PENDIDIKAN",
      skills: "KEAHLIAN TEKNIS",
      honors: "PENGHARGAAN & SERTIFIKASI",
    },
    summary:
      "Mahasiswa S1 Rekayasa Perangkat Lunak di Telkom University Surabaya dan Peraih Medali Emas Nasional FIKSI 2024 dengan spesialisasi arsitektur backend, sistem real-time Node.js & Firebase, API GoLang/Laravel, serta telemetri IoT. Berpengalaman memimpin operasional teknis sekaligus membangun platform produksi multi-tenant dari nol hingga deployment.",
    experience: [
      {
        role: "Chief Operating Officer (COO) & Lead Backend Engineer",
        organization: "Vorce (vorce.id)",
        location: "Remote · Indonesia",
        period: "2025 – Saat Ini",
        bullets: [
          "Memimpin operasional tim serta menjadi konsultan arsitektur utama untuk kelayakan implementasi fitur pada platform HRIS multi-tenant (serupa Mekari Talenta) untuk web dan Android.",
          "Merancang dan membangun seluruh modul backend dari nol menggunakan Node.js dan Firebase (Cloud Firestore, Auth, Cloud Functions) dengan isolasi data per perusahaan.",
          "Menangani infrastruktur DevOps serta merancang deteksi shift karyawan otomatis berbasis server timestamp untuk mencegah manipulasi jam klien saat absensi.",
          "Mengoordinasikan integrasi sistem lintas tim antara VeLinked dan proyek Hora (PT Sama Mikro Solusi, Medan).",
        ],
      },
      {
        role: "Full-Stack & Backend Web Developer",
        organization: "Haltech (PT Halteku Digital Indonesia)",
        location: "Remote · Indonesia",
        period: "Okt 2023 – 2025",
        bullets: [
          "Membangun RESTful API GoLang dengan skema relasional PostgreSQL terstruktur untuk aplikasi mobile Flutter dan web.",
          "Mengembangkan dashboard web real-time berbasis Firebase Firestore & Realtime Database untuk telemetri kendaraan IoT.",
          "Mengelola dan menambahkan fitur baru pada aplikasi klien berbasis PHP (Laravel & CodeIgniter) termasuk WisnuFarma CMS.",
        ],
      },
      {
        role: "Web Developer & Technical SEO Specialist (Magang)",
        organization: "PT Elecomp Software House",
        location: "Malang, Indonesia",
        period: "Jul 2024 – Des 2024",
        bullets: [
          "Membangun ~25 website company profile klien yang responsif menggunakan HTML5 semantik, CSS3, JavaScript, dan PHP.",
          "Melakukan audit technical on-page SEO dan optimasi aset untuk meningkatkan skor Core Web Vitals dan PageSpeed mobile.",
        ],
      },
    ],
    projects: [
      {
        name: "VeLinked — Telemetri Armada IoT Real-Time (Dilebur ke Vorce)",
        tag: "Juara 1 Nasional FIKSI 2024 · ESP32 · Firebase RTDB · WebSockets",
        period: "2024 – Saat Ini",
        url: "https://velinked-web.web.app/",
        summary:
          "Dashboard telemetri ESP32-ke-Firebase berlatensi rendah untuk GPS, kecepatan, dan diagnostik live; meraih Juara 1 Nasional FIKSI 2024 dan bertransformasi menjadi Vorce.",
      },
      {
        name: "SPMB / PPDB Kabupaten Tulungagung — Dashboard & Load Testing k6",
        tag: "Grafana k6 · JavaScript · REST API · Pengujian Performa",
        period: "2024 – 2025",
        summary:
          "Redesign antarmuka visualisasi data penerimaan siswa, membuat command otomatis untuk dummy data generation, dan menjalankan pengujian beban puncak dengan Grafana k6.",
      },
      {
        name: "E-DISPEN SMAN 1 Rejotangan / SmartSchool & Absensi RFID IoT",
        tag: "Firebase Firestore · ESP8266/ESP32 · RFID RC522 · Google Sheets API",
        period: "2024 – Saat Ini",
        url: "https://smartschool-34158.web.app/",
        summary:
          "Aktif digunakan di lingkungan sekolah dengan 1.000+ data surat dispensasi diproses; terintegrasi perangkat keras RFID ESP8266/ESP32 ke Realtime Database & Google Sheets.",
      },
      {
        name: "Noury Commerce POS & INFRIA AI Gateway (R&D)",
        tag: "Next.js · TypeScript · Node.js · Firebase · n8n · LLM/RAG",
        period: "2025 – 2026",
        url: "https://noury-se.vercel.app/",
        summary:
          "Platform pre-order, scanner tiket QR, dan kasir booth POS untuk Noury; merancang gateway AI & pipeline RAG terpusat (INFRIA) untuk integrasi Next.js dan Flutter.",
      },
    ],
    education: [
      {
        institution: "Telkom University Surabaya",
        degree: "S1 Rekayasa Perangkat Lunak",
        period: "Agu 2025 – Saat Ini",
        note: "Aktif pada pengembangan web riset & perangkat keamanan IoT BEM Goes to Desa 2026.",
      },
      {
        institution: "SMK Negeri 1 Boyolangu",
        degree: "SMK — Rekayasa Perangkat Lunak (RPL)",
        period: "Jul 2022 – Mei 2025",
        note: "Proyek UKK RPL Terbaik (Kasir.IDon POS Laravel) · Juara 1 Nasional FIKSI 2024.",
      },
    ],
    skills: [
      {
        category: "Bahasa Pemrograman",
        items: "TypeScript, JavaScript (ES6+), GoLang, PHP, C++ (Embedded IoT), SQL, HTML5, CSS3",
      },
      {
        category: "Framework & Backend",
        items: "Node.js, Express, Next.js, React, Laravel, CodeIgniter, Tailwind CSS, RESTful API, WebSockets",
      },
      {
        category: "Cloud, Database & IoT",
        items: "Firebase (Firestore, Realtime DB, Cloud Functions, Auth), GCP, PostgreSQL, MySQL, ESP32/ESP8266, RFID RC522",
      },
      {
        category: "DevOps, QA & Operasional",
        items: "DevOps Pipelines, Vercel, Grafana k6 Load Testing, Git & GitHub, Technical SEO, Konsultasi Arsitektur & Operasional Tim",
      },
    ],
    honors: [
      "Juara 1 / Medali Emas Nasional — FIKSI 2024 Bidang Teknologi Digital (Puspresnas, Kemendikbudristek RI · Tim VeLinked)",
      "Predikat Terbaik Sertifikasi UKK RPL — Sistem Kasir.IDon POS & Inventaris Berbasis Laravel (SMKN 1 Boyolangu, 2024)",
      "Peserta Program Samsung Innovation Campus (Python & Logic Test) · Sertifikat Compfest 17 Cybersecurity Workshop",
    ],
  },
};

