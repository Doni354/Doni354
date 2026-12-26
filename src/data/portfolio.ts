export type ProjectCategory = "all" | "fullstack" | "realtime" | "ai" | "webapp";

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  label: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  shortTitle: string;
  title: string;
  categoryLabel: string;
  categories: Exclude<ProjectCategory, "all">[];
  status: string;
  statusTone: "gold" | "signal" | "cad" | "coral";
  role: string;
  timeline: string;
  scope: string;
  outcome: string;
  environment: string;
  gallery: ProjectGalleryItem[];
  description: string;
  challenge: string;
  solution: string;
  features: string[];
  tech: string[];
  liveUrl: string | null;
  liveLabel?: string;
  githubUrl: string | null;
  repoLabel?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  current?: boolean;
  bullets: string[];
}

export interface AwardItem {
  id: string;
  index: string;
  year: string;
  level: string;
  title: string;
  organization: string;
  description: string;
  image?: string;
  highlight?: boolean;
}

export interface CapabilityItem {
  index: string;
  title: string;
  kicker: string;
  description: string;
  tags: string[];
}

export interface SkillGroup {
  index: string;
  title: string;
  subtitle: string;
  items: string[];
}

export const SITE_SECTIONS = [
  { id: "hero", code: "00", label: "HERO", short: "TOP" },
  { id: "about", code: "01", label: "ABOUT", short: "ABOUT" },
  { id: "featured", code: "02", label: "FEATURED", short: "BUILDS" },
  { id: "archive", code: "03", label: "ARCHIVE", short: "ARCHIVE" },
  { id: "journey", code: "04", label: "JOURNEY", short: "JOURNEY" },
  { id: "stack", code: "05", label: "STACK", short: "STACK" },
  { id: "contact", code: "06", label: "CONTACT", short: "CONTACT" },
] as const;

export const SOCIAL_LINKS = [
  {
    name: "GitHub",
    handle: "@Doni354",
    href: "https://github.com/Doni354",
  },
  {
    name: "LinkedIn",
    handle: "aidil-fitrah-romadhoni",
    href: "https://www.linkedin.com/in/aidil-fitrah-romadhoni-61b49a2b3/",
  },
  {
    name: "WhatsApp",
    handle: "+62 896-8332-2400",
    href: "https://wa.me/6289683322400?text=Halo%20Doni,%20saya%20melihat%20portfolio%20Anda",
  },
  {
    name: "Email",
    handle: "doni.smpn1@gmail.com",
    href: "mailto:doni.smpn1@gmail.com",
  },
  {
    name: "Instagram",
    handle: "@doni_j354",
    href: "https://www.instagram.com/doni_j354/",
  },
  {
    name: "Support",
    handle: "nyawer.co/Doni354",
    href: "https://nyawer.co/Doni354",
  },
] as const;

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: "01",
    title: "Real-Time Web & IoT Telemetry",
    kicker: "HARDWARE-TO-CLOUD BRIDGES",
    description:
      "Connecting ESP32 microcontrollers, RFID RC522 readers, and PIR perimeter sensors directly to live web consoles via Firebase Realtime DB, Firestore, and WebSockets.",
    tags: ["ESP32", "FIREBASE RTDB", "WEBSOCKETS", "C++ FIRMWARE"],
  },
  {
    index: "02",
    title: "Backend APIs & Relational Systems",
    kicker: "MULTI-TENANT ARCHITECTURE",
    description:
      "Designing structured RESTful APIs in GoLang, Node.js, and Laravel backed by normalized PostgreSQL, MySQL, and role-scoped Firestore schemas built for real traffic.",
    tags: ["GOLANG", "LARAVEL", "NODE.JS", "POSTGRESQL", "K6 LOAD TEST"],
  },
  {
    index: "03",
    title: "High-Craft Full-Stack Interfaces",
    kicker: "PRODUCTION WEB PLATFORMS",
    description:
      "Shipping responsive, fast-loading applications in Next.js, TypeScript, and modern CSS — from operational POS checkouts to real-time fleet command centers.",
    tags: ["NEXT.JS", "TYPESCRIPT", "TAILWIND CSS", "VERCEL"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "velinked",
    index: "01",
    shortTitle: "VeLinked IoT Telemetry",
    title: "VeLinked — Real-Time IoT Fleet Telemetry",
    categoryLabel: "IoT Platform · FIKSI 2024",
    categories: ["realtime", "fullstack"],
    status: "FIKSI '24 GOLD",
    statusTone: "gold",
    role: "Full-Stack & IoT Developer",
    timeline: "2024 · National Competition",
    scope: "Web Telemetry · Firebase Bridge",
    outcome: "National Gold Medal (Kemendikbud)",
    environment: "Firebase Hosting · Firestore · Realtime DB · ESP32 Nodes",
    gallery: [
      {
        src: "/assets/VeLinked.png",
        alt: "VeLinked live vehicle tracking map, speed readout, and fleet records",
        label: "Live Track View",
        caption: "Live GPS tracking map, speed telemetry, engine diagnostics, and trip log.",
      },
      {
        src: "/assets/VeLinkedB.png",
        alt: "VeLinked vehicle list and online status management dashboard",
        label: "Fleet Dashboard",
        caption: "Multi-vehicle overview displaying connected fleet nodes and live online status.",
      },
    ],
    description:
      "National Gold Medal winning platform at FIKSI 2024 (Puspresnas Kemendikbud). Links physical ESP32 hardware nodes to a live web console over Firebase to monitor speed, GPS routes, temperature, and engine diagnostics in real time.",
    challenge:
      "Fleet operators often deal with fragmented hardware reports and delayed status logs, making live diagnostics and speed monitoring unreliable in the field.",
    solution:
      "Built a low-latency telemetry bridge between ESP32 microcontroller nodes and a responsive web dashboard using Firebase Realtime Database and Firestore for instant bidirectional synchronization.",
    features: [
      "National Gold Medalist in Digital Technology at FIKSI 2024 (Kemendikbud)",
      "Real-time bidirectional device synchronization powered by Firebase Realtime DB",
      "Live sensor readouts covering GPS location, speed, temperature, and diagnostics",
      "Multi-vehicle fleet console tracking online, offline, and parked states",
      "Mobile-friendly dashboard architecture suited for field monitoring",
    ],
    tech: ["Firebase", "Realtime DB", "ESP32", "JavaScript", "WebSockets"],
    liveUrl: "https://velinked-web.web.app/",
    liveLabel: "Visit VeLinked Live",
    githubUrl: null,
    featured: true,
  },
  {
    id: "vorce",
    index: "02",
    shortTitle: "Vorce Task API",
    title: "Vorce — Business Collaboration & Task API",
    categoryLabel: "Backend Architecture · Production",
    categories: ["fullstack"],
    status: "PRODUCTION",
    statusTone: "signal",
    role: "Backend Developer",
    timeline: "2024 — Present · Haltech",
    scope: "RESTful API · Multi-Tenant Data",
    outcome: "Powers Production Web & Mobile App",
    environment: "Node.js · Cloud Functions · Firestore · GCP",
    gallery: [
      {
        src: "/assets/vorce.png",
        alt: "Vorce multi-screen interface showing reimbursement, attendance map, and leave schedules",
        label: "Platform Overview",
        caption: "Multi-module team operations showcase powered by the multi-tenant backend.",
      },
    ],
    description:
      "Multi-tenant backend architecture powering team task workflows, completion evidence verification, and role-scoped Firestore security rules for the Vorce web and Android platform.",
    challenge:
      "Growing teams need strict data isolation across companies while tracking task assignments, status changes, and proof-of-completion attachments reliably.",
    solution:
      "Architected tenant-scoped Firestore collections (/companies/{idCompany}/tasks/{taskId}) with structured REST endpoints, verified state transitions, and role-based access rules.",
    features: [
      "RESTful API managing complete task lifecycles (Pending, In Progress, Completed)",
      "Multi-company tenant isolation and granular role permissions in Cloud Firestore",
      "Task completion evidence uploads paired with point reward tracking",
      "Real-time state synchronization shared between web and mobile clients",
      "Production backend supporting the Vorce Android application on Google Play",
    ],
    tech: ["Node.js", "Firestore", "REST API", "Cloud Functions", "GCP"],
    liveUrl: "https://vorce.id/",
    liveLabel: "Visit Vorce.id",
    githubUrl: null,
    featured: true,
  },
  {
    id: "infria",
    index: "03",
    shortTitle: "INFRIA AI Gateway",
    title: "INFRIA — Universal Conversational AI Infrastructure",
    categoryLabel: "AI Infrastructure · R&D",
    categories: ["ai", "fullstack"],
    status: "ONGOING R&D",
    statusTone: "cad",
    role: "Full-Stack & AI Systems Architect",
    timeline: "2025 — Ongoing",
    scope: "API Gateway · RAG · Client SDKs",
    outcome: "Competition-Ready AI Middleware",
    environment: "Next.js · Node.js · Express · Firebase · n8n · Flutter SDK",
    gallery: [
      {
        src: "/assets/infria.png",
        alt: "INFRIA conversational AI infrastructure interface preview",
        label: "Platform Interface",
        caption: "Unified gateway console for LLM workflows, retrieval pipelines, and client apps.",
      },
    ],
    description:
      "Unified AI gateway and SDK middleware simplifying conversational AI, RAG retrieval pipelines, and dynamic function calling across Next.js web portals and Flutter mobile apps.",
    challenge:
      "Integrating reliable AI workflows into existing products typically requires months of repetitive API boilerplate, prompt routing, webhook glue, and knowledge indexing.",
    solution:
      "Designed a centralized API gateway combining Node.js microservices, n8n workflow orchestration, RAG pipelines, and lightweight client SDK integrations for Next.js and Flutter.",
    features: [
      "Centralized AI API gateway serving both web portals and mobile clients",
      "Dynamic function calling enabling AI assistants to trigger application actions",
      "Context-aware Retrieval-Augmented Generation (RAG) knowledge pipelines",
      "Workflow automation orchestration via n8n and Express microservices",
      "Client integration patterns targeting Next.js web apps and Flutter mobile SDKs",
    ],
    tech: ["Next.js", "Node.js", "Express", "n8n", "RAG · LLM", "Flutter SDK"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
  },
  {
    id: "kasir",
    index: "04",
    shortTitle: "Kasir.IDon POS",
    title: "Kasir.IDon — Point of Sale & Inventory System",
    categoryLabel: "Full-Stack · UKK Distinction",
    categories: ["fullstack"],
    status: "UKK DISTINCTION",
    statusTone: "gold",
    role: "Solo Full-Stack Developer",
    timeline: "2024 · SMK Negeri 1 Boyolangu",
    scope: "POS · Inventory · Reporting",
    outcome: "Top Distinction UKK RPL Certification",
    environment: "Laravel (PHP) · MySQL · Blade · Chart.js",
    gallery: [
      {
        src: "/assets/KasirIDon.jpg",
        alt: "Kasir.IDon point of sale dashboard and checkout preview",
        label: "POS Overview",
        caption: "Optimized preview of the Kasir.IDon cashier and inventory dashboard.",
      },
      {
        src: "/assets/KasirIDon.png",
        alt: "Kasir.IDon full high-resolution system capture",
        label: "Full High-Res",
        caption: "High-resolution system capture showing checkout and inventory views.",
      },
    ],
    description:
      "Full-featured retail Point of Sale and inventory management platform built for SMK vocational competency certification: role permissions, automated stock alerts, loyalty points, receipt printing, and Chart.js reporting.",
    challenge:
      "Small retail counters frequently encounter manual stock mismatches, slow checkout calculations, and lack structured daily revenue summaries.",
    solution:
      "Built a clean Laravel + MySQL POS workflow that automates stock deduction on checkout, applies member loyalty discounts, prints clean receipts, and plots sales trends via Chart.js.",
    features: [
      "Role-based access control separating Admin, Manager, and Cashier workflows",
      "Fast cashier checkout screen with instant subtotal and change calculation",
      "Inventory tracking equipped with automatic low-stock threshold alerts",
      "Customer membership registry with loyalty discount point redemption",
      "Printable transaction receipts and interactive Chart.js revenue analytics",
    ],
    tech: ["Laravel", "MySQL", "PHP", "Chart.js", "Blade"],
    liveUrl: null,
    githubUrl: "https://github.com/Doni354/Kasir.IDon",
    featured: true,
  },
  {
    id: "noury",
    index: "05",
    shortTitle: "Noury POS & Pre-Order",
    title: "Noury — POS & Pre-Order Commerce Platform",
    categoryLabel: "Commerce · Operational POS",
    categories: ["fullstack", "webapp"],
    status: "LIVE APP",
    statusTone: "signal",
    role: "Full-Stack Developer",
    timeline: "2025 — 2026 · Campus Commerce",
    scope: "Storefront · Booth POS · Analytics",
    outcome: "Unified Online & On-Site Sales Flow",
    environment: "Next.js · Firebase · Cloudinary · Vercel",
    gallery: [
      {
        src: "/assets/noury.png",
        alt: "Noury product overview showing storefront, operational dashboard, and POS",
        label: "Full Case Board",
        caption: "Full product board showcasing customer pre-order, stamp card, and booth POS.",
      },
    ],
    description:
      "Next.js and Firebase commerce ecosystem connecting a healthy food online pre-order storefront and mobile stamp loyalty card with an operational booth POS, QR ticket verification, and cash-flow auditing.",
    challenge:
      "Campus booth operations commonly rely on scattered chat messages and manual spreadsheets, leading to payment verification bottlenecks and inaccurate stock counts.",
    solution:
      "Unified customer pre-orders, QR ticket pickup scanning, direct booth cashiering, expense logging, and real-time profit/loss audit reports into one Next.js + Firebase app.",
    features: [
      "Customer pre-order catalog paired with digital loyalty stamp cards on mobile",
      "Direct booth POS cashier workspace supporting QRIS and cash transactions",
      "QR ticket redemption scanner and transfer proof verification for staff",
      "Operational dashboard summarizing revenue, expenses, net cash flow, and low stock",
      "Cloudinary media pipeline powering crisp product showcases on Vercel",
    ],
    tech: ["Next.js", "Firebase", "Cloudinary", "TailwindCSS", "Vercel"],
    liveUrl: "https://noury-se.vercel.app/",
    liveLabel: "Visit Noury Live",
    githubUrl: "https://github.com/Doni354/black-market",
  },
  {
    id: "smartschool",
    index: "06",
    shortTitle: "SmartSchool Portal",
    title: "SmartSchool — Student Permission Platform",
    categoryLabel: "Education · Production App",
    categories: ["fullstack", "webapp"],
    status: "1,000+ PERMITS",
    statusTone: "signal",
    role: "Full-Stack Web Developer",
    timeline: "2024 · School Deployment",
    scope: "Submission Flow · Admin Approval",
    outcome: "1,000+ Real Permits Processed",
    environment: "Firebase Hosting · Cloud Firestore · Vanilla JS",
    gallery: [
      {
        src: "/assets/smartschool.png",
        alt: "SmartSchool student permission request and approval web interface",
        label: "Portal Interface",
        caption: "Digital permission submission and administrative review dashboard.",
      },
    ],
    description:
      "Digital student leave and permission workflow built on Cloud Firestore, processing over 1,000 real school permission records with fast search and live approvals.",
    challenge:
      "Paper-based student permission slips are slow to track, easy to misplace, and hard for school staff to verify quickly during busy hours.",
    solution:
      "Created a lightweight Firebase Firestore web portal enabling mobile submissions and near-instant teacher/admin approval with searchable digital logs.",
    features: [
      "Processed 1,000+ digital student leave and permission slip requests",
      "Fast administrative filtering and real-time status approval dashboard",
      "Live Cloud Firestore synchronization across student and staff devices",
      "Lightweight mobile-first UI optimized for quick school-hour usage",
    ],
    tech: ["Firebase", "Firestore", "JavaScript", "Responsive UI"],
    liveUrl: "https://smartschool-34158.web.app/",
    liveLabel: "Open SmartSchool",
    githubUrl: null,
  },
  {
    id: "wisnufarma",
    index: "07",
    shortTitle: "WisnuFarma CMS",
    title: "WisnuFarma & CMS — Pharmacy Web Application",
    categoryLabel: "Healthcare · CMS Module",
    categories: ["fullstack", "webapp"],
    status: "HALTEC CLIENT",
    statusTone: "cad",
    role: "Full-Stack Developer",
    timeline: "2024 · Haltec Collaboration",
    scope: "CMS Admin · Auth · Catalog",
    outcome: "Deployed to Production Portal",
    environment: "PHP · MySQL · JavaScript · Production Hosting",
    gallery: [
      {
        src: "/assets/wisnufarma.png",
        alt: "WisnuFarma pharmacy web portal and CMS interface",
        label: "Portal Preview",
        caption: "Administrative login and pharmacy catalog management environment.",
      },
    ],
    description:
      "Custom CMS modules and pharmacy catalog administration built in collaboration with Haltec software house for production healthcare operations.",
    challenge:
      "Pharmacy staff needed a dependable interface to update product listings, categories, and operational notices without editing raw files or databases.",
    solution:
      "Built modular PHP + MySQL CMS screens with role-scoped session authentication integrated cleanly into the existing WisnuFarma production codebase.",
    features: [
      "Custom CMS admin panel for medicine catalog and site content updates",
      "Session authentication and role-based access protection",
      "Clean, modular code structure integrated into production infrastructure",
      "Responsive administrative layout usable across desktop and mobile",
    ],
    tech: ["PHP", "MySQL", "JavaScript", "CMS"],
    liveUrl: "https://wisnu-farma.com/login",
    liveLabel: "Visit Portal",
    githubUrl: null,
  },
  {
    id: "spmb",
    index: "08",
    shortTitle: "SPMB Admissions & k6",
    title: "SPMB / PPDB — Admissions & k6 Load Testing",
    categoryLabel: "Public Sector · QA & UI",
    categories: ["fullstack", "webapp"],
    status: "K6 LOAD TESTED",
    statusTone: "cad",
    role: "Frontend UI & Performance Tester",
    timeline: "2025 · Tulungagung Regency",
    scope: "Admissions UI · Stress Testing",
    outcome: "Peak-Load Bottlenecks Benchmarked",
    environment: "k6 Load Testing · JavaScript · REST API · Bootstrap",
    gallery: [
      {
        src: "/assets/spmb.png",
        alt: "SPMB 2025 Tulungagung mobile-first admissions portal screen",
        label: "Admissions Portal",
        caption: "Mobile-friendly public registration portal view.",
      },
    ],
    description:
      "Junior High School student admissions dashboard for Tulungagung Regency, paired with automated Grafana k6 stress testing to benchmark peak-traffic throughput and bottlenecks.",
    challenge:
      "Regional school admissions generate sharp concurrent traffic bursts that can degrade response times or crash unoptimized endpoints.",
    solution:
      "Authored k6 load-testing scripts simulating concurrent registration surges to pinpoint API bottlenecks while streamlining frontend assets for fast rendering.",
    features: [
      "Clean registration and operator dashboard tailored for school admissions workflows",
      "Automated concurrent load and stress test suites built with Grafana k6",
      "Quota and school selection visibility for regional operators",
      "Asset optimization minimizing payload overhead during peak registration windows",
    ],
    tech: ["k6 Load Testing", "JavaScript", "REST API", "Bootstrap"],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: "elecomp",
    index: "09",
    shortTitle: "PT Elecomp (25+ Sites)",
    title: "PT Elecomp — 25+ Client Websites & Technical SEO",
    categoryLabel: "Software House Internship",
    categories: ["webapp"],
    status: "25+ CLIENT SITES",
    statusTone: "cad",
    role: "Web Developer & SEO Intern",
    timeline: "Jul — Dec 2024 (6 Months)",
    scope: "Client Web Builds · On-Page SEO",
    outcome: "~25 Production Sites Shipped",
    environment: "HTML5 · CSS3 · JavaScript · PHP · PageSpeed Insights",
    gallery: [
      {
        src: "/assets/elecomp.png",
        alt: "PT Elecomp software house client website development showcase",
        label: "Internship Showcase",
        caption: "Representative client web development and SEO work at PT Elecomp.",
      },
    ],
    description:
      "Delivered ~25 responsive business company profile websites during a 6-month software house internship, focusing on technical on-page SEO and mobile PageSpeed.",
    challenge:
      "Client SME websites frequently suffered from sluggish mobile load times, heavy unoptimized media, and inconsistent heading/metadata hierarchy hurting search visibility.",
    solution:
      "Standardized semantic HTML structure, trimmed render-blocking assets, optimized images, and implemented consistent meta tags and sitemaps across client deliverables.",
    features: [
      "Built and delivered ~25 responsive business company profile websites",
      "Configured on-page technical SEO (semantic headings, meta tags, sitemaps)",
      "Improved mobile Google PageSpeed Insights and Core Web Vitals scores",
      "Verified layout consistency across desktop, tablet, and mobile browsers",
    ],
    tech: ["HTML5 · CSS3", "Technical SEO", "PHP", "PageSpeed"],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: "bemweb",
    index: "10",
    shortTitle: "Riset BEM GTD 2026",
    title: "Riset BEM Goes to Desa 2026 — Web Platform",
    categoryLabel: "Community Research Portal",
    categories: ["webapp", "fullstack"],
    status: "2026 LIVE",
    statusTone: "signal",
    role: "Web Developer",
    timeline: "2026 · Telkom University Surabaya",
    scope: "Publication Site · Deployment",
    outcome: "Live Public Research Documentation",
    environment: "JavaScript · Responsive Web · Vercel",
    gallery: [
      {
        src: "/assets/BEM.png",
        alt: "Riset BEM Goes to Desa 2026 official web publication portal",
        label: "Portal View",
        caption: "Public research and community service portal deployed on Vercel.",
      },
    ],
    description:
      "Official public publication portal for BEM Goes to Desa 2026, documenting student rural research findings and community service programs on Vercel.",
    challenge:
      "University community programs often scatter updates across social posts, making research documentation hard for stakeholders and villagers to reference.",
    solution:
      "Built and deployed a fast, clean publication website on Vercel giving students and community partners structured access to program outputs on any device.",
    features: [
      "Centralized public publication hub for BEM Goes to Desa 2026",
      "Fast static delivery on Vercel with straightforward section navigation",
      "Responsive layout accessible across phones and desktop browsers",
      "Structured presentation for ongoing rural research documentation",
    ],
    tech: ["JavaScript", "Vercel", "Responsive UI"],
    liveUrl: "https://risetbemgtd2026.vercel.app/",
    liveLabel: "Visit Web Portal",
    githubUrl: "https://github.com/Doni354/risetBEMGTD2026",
  },
  {
    id: "piralarm",
    index: "11",
    shortTitle: "IoT PIR Motion Alarm",
    title: "IoT PIR Motion Alarm — Perimeter Security",
    categoryLabel: "BEM GTD 2026 · Hardware",
    categories: ["realtime"],
    status: "HARDWARE",
    statusTone: "coral",
    role: "Embedded & Hardware Engineer",
    timeline: "2026 · BEM GTD Field Post",
    scope: "Wiring Architecture · C++ Firmware",
    outcome: "Deployed Perimeter Security Unit",
    environment: "Arduino Uno · HC-SR501 PIR · LM2596 · 5V Relay · 12V Siren",
    gallery: [
      {
        src: "/assets/piralarm.png",
        alt: "Dual-rail hardware architecture and wiring schematic for PIR motion alarm",
        label: "Wiring Schematic",
        caption: "Dual-rail isolated 12V/5V wiring diagram for perimeter security.",
      },
    ],
    description:
      "Dual-rail isolated perimeter intrusion alarm built with an HC-SR501 PIR sensor, LM2596 buck converter, 5V relay isolator, and 12V 115dB piezo horn for BEM GTD 2026 field posts.",
    challenge:
      "Rural community posts often have low night-time visibility and need dependable perimeter security without unstable voltage drops damaging the microcontroller.",
    solution:
      "Designed a dual-rail power architecture stepping 12V DC down to a clean 5V logic rail for the MCU/PIR while isolating the 12V high-output piezo horn through an opto-isolated relay.",
    features: [
      "Passive Infrared (HC-SR501) perimeter motion detection on Pin D2",
      "Dual-rail power isolation (12V direct siren path + LM2596 regulated 5V logic)",
      "5V relay isolator driven from Pin D8 triggering a 115dB 12V piezo horn",
      "Clean, power-conscious C++ firmware built for reliable standalone operation",
    ],
    tech: ["C++ Firmware", "HC-SR501 PIR", "LM2596", "Relay Isolator"],
    liveUrl: null,
    githubUrl: "https://github.com/Doni354/risetBEMGTD2026-Hardware",
    repoLabel: "Hardware Repo",
  },
  {
    id: "rfid",
    index: "12",
    shortTitle: "IoT RFID Attendance",
    title: "IoT RFID Attendance — Microcontroller to Cloud",
    categoryLabel: "IoT Hardware & Telemetry",
    categories: ["realtime"],
    status: "ESP32 + CLOUD",
    statusTone: "coral",
    role: "IoT & Firmware Developer",
    timeline: "2024 · Embedded Project",
    scope: "ESP32 Firmware · Cloud Logging",
    outcome: "Contactless WiFi Sheet Logger",
    environment: "ESP32 / ESP8266 · RC522 RFID · C++ · Google Sheets API",
    gallery: [
      {
        src: "/assets/rfid.png",
        alt: "Finished RFID attendance hardware unit with LCD display prompting to tap card",
        label: "Hardware Enclosure",
        caption: "Physical attendance unit featuring LCD prompt and contactless card zone.",
      },
    ],
    description:
      "Standalone contactless RFID attendance terminal pairing an ESP32, RC522 reader, and LCD enclosure that pushes verified timestamps directly to Google Sheets over WiFi.",
    challenge:
      "Paper sign-in sheets slow down classroom check-ins and create manual data-entry errors for attendance tracking.",
    solution:
      "Assembled an enclosed ESP32 + RC522 terminal that reads smartcard UIDs in milliseconds, provides instant LCD/audio confirmation, and logs timestamps directly to Google Sheets over WiFi.",
    features: [
      "Contactless smartcard scanning powered by the RC522 RFID module",
      "Direct WiFi telemetry logging verified timestamps to Google Sheets",
      "Clear LCD user prompt paired with buzzer/LED confirmation feedback",
      "Self-contained portable enclosure built for classroom and lab desks",
    ],
    tech: ["ESP32", "RFID RC522", "C++", "Sheets API"],
    liveUrl: null,
    githubUrl: "https://github.com/Doni354/Absensi-RFID",
    repoLabel: "Hardware Repo",
  },
  {
    id: "cetakkartu",
    index: "13",
    shortTitle: "ID Card Generator",
    title: "Web Cetak Kartu Pelajar — Bulk ID Card Generator",
    categoryLabel: "Workflow Automation Tool",
    categories: ["webapp"],
    status: "LIVE TOOL",
    statusTone: "signal",
    role: "Solo Web Developer",
    timeline: "2024 · School Utility",
    scope: "Sheets Sync · Print Layout Engine",
    outcome: "Minutes Instead of Hours of Manual Design",
    environment: "JavaScript · Google Sheets API · Cloudinary · CSS Print · Vercel",
    gallery: [
      {
        src: "/assets/cetakkartu.png",
        alt: "Web Cetak Kartu Pelajar batch student ID card print preview",
        label: "Generator UI",
        caption: "Automated batch layout tool formatting print-ready A4 student card sheets.",
      },
    ],
    description:
      "Bulk student ID card generator pulling rosters from Google Sheets API, matching portraits via Cloudinary, and outputting print-ready A4 sheets with QR/barcodes.",
    challenge:
      "Laying out hundreds of individual student ID cards manually in graphic editors takes hours of error-prone repetitive formatting.",
    solution:
      "Automated roster ingestion, portrait aspect-ratio cropping, QR/barcode generation, and exact CSS @media print A4 alignment directly inside a zero-install web app.",
    features: [
      "Direct batch roster import connected to Google Sheets API",
      "Automatic student portrait pairing and scaling via Cloudinary",
      "Print-accurate A4 grid templates calibrated for standard cutting/laminating",
      "Automated per-student barcode and QR code generation",
    ],
    tech: ["JavaScript", "Sheets API", "Cloudinary", "CSS Print"],
    liveUrl: "https://cetak-kartu-pelajar.vercel.app/",
    liveLabel: "Open Generator",
    githubUrl: "https://github.com/Doni354/cetak-kartu-pelajar",
  },
  {
    id: "classlyai",
    index: "14",
    shortTitle: "Classly AI LMS",
    title: "Classly AI — LMS with Conversational Tutor",
    categoryLabel: "ZTE Competition · AI Concept",
    categories: ["ai", "webapp"],
    status: "ZTE COMPETITION",
    statusTone: "cad",
    role: "Backend & AI Integration Developer",
    timeline: "2024 · ZTE National Competition",
    scope: "LMS Backend · AI Tutor API",
    outcome: "Architectural Foundation for INFRIA",
    environment: "Node.js · Express · REST API · Cloud Storage · LLM",
    gallery: [
      {
        src: "/assets/classlyai.png",
        alt: "Classly AI classroom management and AI tutor interface concept",
        label: "LMS Interface",
        caption: "Intelligent LMS prototype featuring an interactive student coursework tutor.",
      },
    ],
    description:
      "Backend API and conversational AI tutor integration for an intelligent classroom LMS submitted to the national ZTE competition — architectural precursor to INFRIA.",
    challenge:
      "Conventional online classrooms leave students waiting for instructor feedback when stuck on assignments outside class hours.",
    solution:
      "Integrated a contextual AI tutor endpoint directly into the Express LMS API so students can ask clarifying questions grounded in their course materials.",
    features: [
      "Conversational AI tutor providing interactive coursework explanations and hints",
      "RESTful backend API covering courses, learning materials, and assignments",
      "Role-separated authentication flows for students and instructors",
      "Established reusable AI integration patterns later expanded into INFRIA",
    ],
    tech: ["Node.js", "Express", "AI Tutor", "REST API"],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: "simplempg",
    index: "15",
    shortTitle: "Simple MPG Games",
    title: "Simple MPG — Browser Mini-Games Hub",
    categoryLabel: "Interactive Web Game",
    categories: ["webapp", "ai"],
    status: "PLAYABLE",
    statusTone: "signal",
    role: "Solo Developer",
    timeline: "2024 · Personal Project",
    scope: "Game Logic · Minimax AI · Multiplayer",
    outcome: "Instant Zero-Install Web Play",
    environment: "Vanilla JavaScript · Firebase Realtime DB · HTML5 Canvas",
    gallery: [
      {
        src: "/assets/simplempg.png",
        alt: "Simple MPG browser mini-games interface",
        label: "Game Hub",
        caption: "Lightweight browser game portal with Minimax AI and real-time room sync.",
      },
    ],
    description:
      "Zero-install browser gaming hub built in vanilla JavaScript and Firebase Realtime DB, featuring an unbeatable Minimax AI Tic Tac Toe opponent and live 2-player rooms.",
    challenge:
      "Casual browser games are frequently weighed down by intrusive ads, slow frameworks, or required installations.",
    solution:
      "Built a fast vanilla JS + HTML5 Canvas experience implementing the Minimax game-tree algorithm for solo matches alongside low-latency Firebase Realtime DB rooms for friends.",
    features: [
      "Instant zero-install browser gameplay with crisp DOM and Canvas visuals",
      "Unbeatable solo Tic Tac Toe opponent driven by Minimax decision logic",
      "Real-time 2-player online multiplayer synchronized via Firebase Realtime DB",
      "Responsive controls tuned for both touchscreens and desktop pointers",
    ],
    tech: ["JavaScript", "Realtime DB", "Minimax AI", "Canvas"],
    liveUrl: "https://simplempg-6c08f.web.app/",
    liveLabel: "Play Simple MPG",
    githubUrl: null,
  },
  {
    id: "eppg",
    index: "16",
    shortTitle: "E-PPG Portal",
    title: "E-PPG — Regional Attendance & Learning Portal",
    categoryLabel: "Education · Multi-Role System",
    categories: ["fullstack", "webapp"],
    status: "MULTI-ROLE",
    statusTone: "cad",
    role: "Full-Stack Developer",
    timeline: "2023 — 2024 · Regional Portal",
    scope: "Multi-Branch Auth · Attendance",
    outcome: "Centralized Regional Records",
    environment: "PHP · MySQL · JavaScript · Data Tables",
    gallery: [
      {
        src: "/assets/EPPG.png",
        alt: "E-PPG regional attendance and learning management portal",
        label: "Portal Overview",
        caption: "Multi-role attendance logging and regional student database interface.",
      },
    ],
    description:
      "Multi-branch regional attendance and student records portal supporting role-based logins, daily timestamped logs, and centralized course material uploads.",
    challenge:
      "Regional education networks with distributed branches often struggle with fragmented paper attendance sheets and inconsistent student directories.",
    solution:
      "Built a centralized PHP and MySQL portal with multi-role branch accounts, timestamped attendance logging, and filterable regional supervisor summaries.",
    features: [
      "Multi-role authentication separating regional supervisors, branch admins, and teachers",
      "Daily student attendance tracking with timestamp verification",
      "Centralized learning material upload and student repository",
      "Regional summary views with quick date and branch filters",
    ],
    tech: ["PHP", "MySQL", "Multi-Tenant", "JavaScript"],
    liveUrl: null,
    githubUrl: "https://github.com/Doni354/E-PPG",
  },
  {
    id: "foodies",
    index: "17",
    shortTitle: "Foodies E-Commerce",
    title: "Foodies — Online Food Ordering Website",
    categoryLabel: "E-Commerce · Debut Project",
    categories: ["webapp", "fullstack"],
    status: "DEBUT BUILD",
    statusTone: "cad",
    role: "Solo Web Developer",
    timeline: "2023 · Early Web Dev Milestone",
    scope: "Storefront · Cart · Admin CRUD",
    outcome: "First Complete Full-Stack Web App",
    environment: "PHP · MySQL · JavaScript · Responsive CSS",
    gallery: [
      {
        src: "/assets/Foodies.png",
        alt: "Foodies online food ordering menu and storefront preview",
        label: "Storefront View",
        caption: "Debut full-stack food ordering catalog and shopping cart interface.",
      },
    ],
    description:
      "Debut full-stack web application featuring categorized food menus, live cart calculation, order checkout, and a PHP/MySQL admin panel for CRUD catalog management.",
    challenge:
      "Local food sellers relied purely on manual chat ordering without a visual digital menu or structured price totals.",
    solution:
      "Built an approachable PHP + MySQL storefront with dynamic category browsing, instant client-side cart totals, and a simple admin panel to manage menu listings.",
    features: [
      "Categorized food menu catalog with live pricing and imagery",
      "Interactive client-side cart calculations and quantity controls",
      "Streamlined customer checkout order submission flow",
      "Admin CRUD dashboard for creating, editing, and removing menu items",
    ],
    tech: ["PHP", "MySQL", "JavaScript", "CSS3"],
    liveUrl: "https://foodiesxiakl1.000webhostapp.com/",
    liveLabel: "Visit Foodies",
    githubUrl: "https://github.com/Doni354/Foodies",
  },
];

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    id: "vorce-coo",
    period: "2025 — PRESENT",
    role: "Chief Operating Officer (COO) & Lead Backend Engineer",
    organization: "Vorce (vorce.id)",
    location: "Remote · Indonesia",
    current: true,
    bullets: [
      "Lead technical operations and serve as primary architecture advisor for a multi-tenant HRIS platform (Mekari Talenta-class workflows) serving web and Android clients.",
      "Architected core backend modules from scratch in Node.js & Firebase (Firestore, Auth, Cloud Functions) with automated server-timestamp employee shift detection.",
      "Coordinated cross-team technical integration between VeLinked (FIKSI 2024 Gold) and the Hora platform (PT Sama Mikro Solusi, Medan).",
    ],
  },
  {
    id: "haltech-fs",
    period: "2023/10 — 2025",
    role: "Full-Stack & Backend Web Developer",
    organization: "Haltech (PT Halteku Digital Indonesia)",
    location: "Remote · Indonesia",
    bullets: [
      "Built GoLang RESTful APIs with normalized PostgreSQL schemas powering Flutter mobile apps and web frontends.",
      "Developed real-time web applications integrated with Firebase Firestore & Realtime Database for live IoT telemetry.",
      "Maintained and shipped production features on PHP (Laravel & CodeIgniter) client platforms including WisnuFarma CMS.",
    ],
  },
  {
    id: "elecomp-intern",
    period: "2024/07 — 2024/12",
    role: "Web Developer & SEO Specialist (Internship)",
    organization: "PT Elecomp Software House",
    location: "Malang · Indonesia",
    bullets: [
      "Developed ~25 client company profile websites with responsive layouts.",
      "Conducted on-page technical SEO audits to improve search engine indexing.",
      "Optimized page load speed and Core Web Vitals for mobile devices.",
    ],
  },
];

export const EDUCATION: ExperienceItem[] = [
  {
    id: "telkom-uni",
    period: "ONGOING",
    role: "S1 Software Engineering (Rekayasa Perangkat Lunak)",
    organization: "Telkom University Surabaya",
    location: "Surabaya, East Java",
    current: true,
    bullets: [
      "Pursuing Bachelor of Software Engineering with focus on distributed systems & cloud platforms.",
      "Active in software innovation, BEM Goes to Desa 2026 research, and national tech competitions.",
    ],
  },
  {
    id: "smkn1-boyolangu",
    period: "2022/07 — 2025",
    role: "Vocational High School — Software Engineering (RPL)",
    organization: "SMK Negeri 1 Boyolangu",
    location: "Tulungagung, East Java",
    bullets: [
      "Built Kasir.IDon POS system as flagship UKK vocational competency project (Top Distinction).",
      "Won National Winner (Gold Medal) in FIKSI 2024 Digital Technology category.",
    ],
  },
  {
    id: "smpn1-rejotangan",
    period: "2019/07 — 2022/06",
    role: "Junior High School",
    organization: "SMP Negeri 1 Rejotangan",
    location: "Tulungagung, East Java",
    bullets: ["Built foundational problem solving, mathematics, and computing skills."],
  },
];

export const AWARDS: AwardItem[] = [
  {
    id: "fiksi-2024",
    index: "01",
    year: "2024",
    level: "NATIONAL LEVEL · GOLD MEDAL",
    title: "Gold Medalist / National Winner — FIKSI 2024",
    organization: "Puspresnas · Kemendikbudristek RI (VeLinked Team)",
    description:
      "First place / National Gold Medal in Digital Technology at Festival Inovasi dan Kewirausahaan Siswa Indonesia (FIKSI) 2024 for engineering VeLinked's real-time IoT fleet telemetry platform.",
    image: "/assets/fiksi2024-hd.jpg",
    highlight: true,
  },
  {
    id: "ukk-kasir",
    index: "02",
    year: "2024",
    level: "COMPETENCY EXAM · TOP DISTINCTION",
    title: "Best UKK RPL Project — Kasir.IDon POS",
    organization: "SMK Negeri 1 Boyolangu",
    description:
      "Awarded highest distinction in the vocational Software Engineering practical exam for architecting a complete Laravel + MySQL Point-of-Sale and inventory management suite.",
  },
  {
    id: "haltech-prod",
    index: "03",
    year: "2023 — PRESENT",
    level: "STARTUP & INDUSTRY LEADERSHIP",
    title: "COO & Lead Backend Engineering — Vorce & Haltech",
    organization: "Vorce (vorce.id) · Haltech · PT Sama Mikro Solusi",
    description:
      "Scaled VeLinked into the Vorce multi-tenant HRIS platform, engineered automated server-timestamp shift detection & DevOps pipelines, and shipped production GoLang & Firebase backends.",
  },
  {
    id: "cert-programs",
    index: "04",
    year: "2024 — 2025",
    level: "TECHNICAL PROGRAMS & CERTIFICATIONS",
    title: "Samsung Innovation Campus & Compfest 17",
    organization: "Samsung Innovation Campus · Fasilkom UI (Compfest 17)",
    description:
      "Selected participant in Samsung Innovation Campus (Python & Logic Assessment) and certified attendee of the Compfest 17 Cybersecurity Workshop.",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: "01",
    title: "Frontend Engineering",
    subtitle: "INTERFACES · MOTION · A11Y",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP", "Framer Motion", "HTML5 / CSS3"],
  },
  {
    index: "02",
    title: "Backend & Cloud",
    subtitle: "APIS · REAL-TIME · AUTH",
    items: ["GoLang", "Node.js", "Express", "Laravel (PHP)", "Firebase Firestore", "Realtime DB", "Cloud Functions"],
  },
  {
    index: "03",
    title: "Databases & Data",
    subtitle: "RELATIONAL · NOSQL",
    items: ["PostgreSQL", "MySQL", "Cloud Firestore", "Schema Design", "Multi-Tenant Isolation"],
  },
  {
    index: "04",
    title: "IoT & Embedded",
    subtitle: "HARDWARE · TELEMETRY",
    items: ["ESP32 / ESP8266", "Arduino C++", "RFID RC522", "HC-SR501 PIR", "Relay Isolation", "WebSockets"],
  },
  {
    index: "05",
    title: "QA, DevOps & Design",
    subtitle: "SHIPPING · TESTING",
    items: ["Grafana k6", "Git & GitHub", "Vercel", "Postman", "Technical SEO", "Figma"],
  },
];

