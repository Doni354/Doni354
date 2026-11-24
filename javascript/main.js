/**
 * AIDIL FITRAH ROMADHONI (DONI354) — TACTILE BENTO INTERACTION ENGINE
 * Light-Default Theme · Interactive Hero Deck · 3D Card Tilt · Scroll Choreography
 * View Transition Filtering · Case Study Modal · Marquee & Form Validation
 */

let openProjectCaseStudy = null;

document.addEventListener('DOMContentLoaded', () => {
  initYear();
  initTheme();
  initClock();
  initHeaderAndScroll();
  initScrollChoreography();
  initCardTiltAndSheen();
  initProjectShowcase();
  initProjectModals();
  initHeroDeck();
  initCopyActions();
  initContactForm();
  initGitHubCards();
  initKeyboardShortcuts();
});

/* ==========================================================================
   Project Case Study Data (Ordered to Match Showcase Index 01–17)
   ========================================================================== */
const projectOrder = [
  'velinked',
  'vorce',
  'infria',
  'kasir',
  'noury',
  'smartschool',
  'wisnufarma',
  'spmb',
  'elecomp',
  'bemweb',
  'piralarm',
  'rfid',
  'cetakkartu',
  'classlyai',
  'simplempg',
  'eppg',
  'foodies',
];

const projectsData = {
  velinked: {
    shortTitle: 'VeLinked IoT Telemetry',
    title: 'VeLinked — Real-Time IoT Fleet Telemetry',
    category: 'IoT Platform · FIKSI 2024',
    status: "FIKSI '24 Gold",
    statusTone: 'gold',
    role: 'Full-Stack & IoT Developer',
    timeline: '2024 · National Competition',
    scope: 'Web Telemetry · Firebase Bridge',
    outcome: 'National Gold Medal (Kemendikbud)',
    environment: 'Firebase Hosting · Firestore · Realtime DB · ESP32 Nodes',
    gallery: [
      {
        src: 'assets/VeLinked.png',
        alt: 'VeLinked live vehicle tracking map, speed readout, and fleet records',
        label: 'Live Track View',
        caption: 'Live GPS tracking map, speed telemetry, engine diagnostics, and trip log.',
      },
      {
        src: 'assets/VeLinkedB.png',
        alt: 'VeLinked vehicle list and online status management dashboard',
        label: 'Fleet Dashboard',
        caption: 'Multi-vehicle overview displaying connected fleet nodes and live online status.',
      },
    ],
    description:
      'VeLinked is our National Gold Medal winning platform at FIKSI 2024 (Puspresnas Kemendikbud). It links physical IoT hardware nodes to a live web dashboard over Firebase to monitor speed, GPS coordinates, temperature, and engine diagnostics in real time.',
    challenge:
      'Fleet operators often deal with fragmented hardware reports and delayed status logs, making live diagnostics and speed monitoring unreliable in the field.',
    solution:
      'Built a low-latency telemetry bridge between ESP32 microcontroller nodes and a responsive web dashboard using Firebase Realtime Database and Firestore for instant bidirectional synchronization.',
    features: [
      'National Gold Medalist in Digital Technology at FIKSI 2024 (Kemendikbud)',
      'Real-time bidirectional device synchronization powered by Firebase Realtime DB',
      'Live sensor readouts covering GPS location, speed, temperature, and diagnostics',
      'Multi-vehicle fleet console tracking online, offline, and parked states',
      'Mobile-friendly dashboard architecture suited for field monitoring',
    ],
    tech: ['Firebase Firestore', 'Realtime Database', 'JavaScript (ES6+)', 'IoT Telemetry', 'WebSockets'],
    liveUrl: 'https://velinked-web.web.app/',
    liveLabel: 'Visit VeLinked Live',
    githubUrl: null,
  },

  vorce: {
    shortTitle: 'Vorce Task API',
    title: 'Vorce — Business Collaboration & Task API',
    category: 'Backend Architecture · Production',
    status: 'Production',
    statusTone: 'accent',
    role: 'Backend Developer',
    timeline: '2024 — Present · Haltech',
    scope: 'RESTful API · Multi-Tenant Data',
    outcome: 'Powers Production Web & Mobile App',
    environment: 'Node.js · Cloud Functions · Firestore · GCP',
    gallery: [
      {
        src: 'assets/vorce.png',
        alt: 'Vorce multi-screen interface showing reimbursement, attendance map, and leave schedules',
        label: 'Platform Overview',
        caption: 'Multi-module team operations showcase powered by the multi-tenant backend.',
      },
    ],
    description:
      'Backend engineering for Vorce, a team collaboration and operations platform. Built the RESTful task lifecycle endpoints, tenant data modeling, and Firestore security rules powering both web and Android clients.',
    challenge:
      'Growing teams need strict data isolation across companies while tracking task assignments, status changes, and proof-of-completion attachments reliably.',
    solution:
      'Architected tenant-scoped Firestore collections (/companies/{idCompany}/tasks/{taskId}) with structured REST endpoints, verified state transitions, and role-based access rules.',
    features: [
      'RESTful API managing complete task lifecycles (Pending, In Progress, Completed)',
      'Multi-company tenant isolation and granular role permissions in Cloud Firestore',
      'Task completion evidence uploads paired with point reward tracking',
      'Real-time state synchronization shared between web and mobile clients',
      'Production backend supporting the Vorce Android application on Google Play',
    ],
    tech: ['Node.js', 'Firebase Firestore', 'RESTful API', 'Cloud Functions', 'Google Cloud'],
    liveUrl: 'https://vorce.id/',
    liveLabel: 'Visit Vorce.id',
    githubUrl: null,
  },

  infria: {
    shortTitle: 'INFRIA AI Gateway',
    title: 'INFRIA — Universal Conversational AI Infrastructure',
    category: 'AI Infrastructure · R&D',
    status: 'Ongoing R&D',
    statusTone: 'indigo',
    role: 'Full-Stack & AI Systems Architect',
    timeline: '2025 — Ongoing',
    scope: 'API Gateway · RAG · Client SDKs',
    outcome: 'Competition-Ready AI Middleware',
    environment: 'Next.js · Node.js · Express · Firebase · n8n · Flutter SDK',
    gallery: [
      {
        src: 'assets/infria.png',
        alt: 'INFRIA conversational AI infrastructure interface preview',
        label: 'Platform Interface',
        caption: 'Unified gateway console for LLM workflows, retrieval pipelines, and client apps.',
      },
    ],
    description:
      'INFRIA (AI Infrastructure for Applications) is an ongoing innovation project built to help developers plug conversational AI, knowledge retrieval (RAG), and function calling into web and mobile apps without rebuilding complex pipelines.',
    challenge:
      'Integrating reliable AI workflows into existing products typically requires months of repetitive API boilerplate, prompt routing, webhook glue, and knowledge indexing.',
    solution:
      'Designed a centralized API gateway combining Node.js microservices, n8n workflow orchestration, RAG pipelines, and lightweight client SDK integrations for Next.js and Flutter.',
    features: [
      'Centralized AI API gateway serving both web portals and mobile clients',
      'Dynamic function calling enabling AI assistants to trigger application actions',
      'Context-aware Retrieval-Augmented Generation (RAG) knowledge pipelines',
      'Workflow automation orchestration via n8n and Express microservices',
      'Client integration patterns targeting Next.js web apps and Flutter mobile SDKs',
    ],
    tech: ['Next.js', 'Node.js', 'Express', 'Firebase Functions', 'Firestore', 'n8n', 'Flutter SDK', 'LLM'],
    liveUrl: null,
    githubUrl: null,
  },

  kasir: {
    shortTitle: 'Kasir.IDon POS',
    title: 'Kasir.IDon — Point of Sale & Inventory System',
    category: 'Full-Stack · UKK SMK Project',
    status: 'UKK Distinction',
    statusTone: 'gold',
    role: 'Solo Full-Stack Developer',
    timeline: '2024 · SMK Negeri 1 Boyolangu',
    scope: 'POS · Inventory · Reporting',
    outcome: 'Top Distinction UKK RPL Certification',
    environment: 'Laravel (PHP) · MySQL · Blade · Chart.js',
    gallery: [
      {
        src: 'assets/KasirIDon.jpg',
        alt: 'Kasir.IDon point of sale dashboard and checkout preview',
        label: 'POS Overview',
        caption: 'Optimized preview of the Kasir.IDon cashier and inventory dashboard.',
      },
      {
        src: 'assets/KasirIDon.png',
        alt: 'Kasir.IDon full high-resolution system capture',
        label: 'Full High-Res',
        caption: 'High-resolution capture (8K source — click image to zoom and inspect details).',
      },
    ],
    description:
      'Kasir.IDon is a web-based Point of Sale and inventory management platform built for my UKK software engineering competency examination at SMK Negeri 1 Boyolangu, covering checkout, roles, stock thresholds, and receipts.',
    challenge:
      'Small retail counters frequently encounter manual stock mismatches, slow checkout calculations, and lack structured daily revenue summaries.',
    solution:
      'Built a clean Laravel + MySQL POS workflow that automates stock deduction on checkout, applies member loyalty discounts, prints clean receipts, and plots sales trends via Chart.js.',
    features: [
      'Role-based access control separating Admin, Manager, and Cashier workflows',
      'Fast cashier checkout screen with instant subtotal and change calculation',
      'Inventory tracking equipped with automatic low-stock threshold alerts',
      'Customer membership registry with loyalty discount point redemption',
      'Printable transaction receipts and interactive Chart.js revenue analytics',
    ],
    tech: ['Laravel (PHP)', 'MySQL', 'JavaScript', 'Blade', 'Chart.js', 'Bootstrap', 'Receipt Engine'],
    liveUrl: null,
    githubUrl: 'https://github.com/Doni354/Kasir.IDon',
  },

  noury: {
    shortTitle: 'Noury POS & Pre-Order',
    title: 'Noury — POS & Pre-Order Commerce Platform',
    category: 'Commerce · Operational POS',
    status: 'Live App',
    statusTone: 'accent',
    role: 'Full-Stack Developer',
    timeline: '2025 — 2026 · Campus Commerce',
    scope: 'Storefront · Booth POS · Analytics',
    outcome: 'Unified Online & On-Site Sales Flow',
    environment: 'Next.js · Firebase · Cloudinary · Vercel',
    gallery: [
      {
        src: 'assets/noury.png',
        alt: 'Noury full editorial case board showcasing customer pre-order storefront, mobile stamp card, operational dashboard, and POS',
        label: 'Full Case Board',
        caption: 'Full product board (click image or press Z to zoom and scroll through every screen).',
      },
    ],
    description:
      'A Next.js and Firebase commerce ecosystem connecting a healthy food online pre-order storefront and mobile stamp loyalty card with an operational booth POS, ticket QR verification, and cash-flow auditing.',
    challenge:
      'Campus booth operations commonly rely on scattered chat messages and manual spreadsheets, leading to payment verification bottlenecks and inaccurate stock counts.',
    solution:
      'Unified customer pre-orders, QR ticket pickup scanning, direct booth cashiering, expense logging, and real-time profit/loss audit reports into one Next.js + Firebase app.',
    features: [
      'Customer pre-order catalog paired with digital loyalty stamp cards on mobile',
      'Direct booth POS cashier workspace supporting QRIS and cash transactions',
      'QR ticket redemption scanner and transfer proof verification for staff',
      'Operational dashboard summarizing revenue, expenses, net cash flow, and low stock',
      'Cloudinary media pipeline powering crisp product showcases on Vercel',
    ],
    tech: ['Next.js', 'Firebase', 'Cloudinary', 'TailwindCSS', 'Vercel'],
    liveUrl: 'https://noury-se.vercel.app/',
    liveLabel: 'Visit Noury Live',
    githubUrl: 'https://github.com/Doni354/black-market',
  },

  smartschool: {
    shortTitle: 'SmartSchool Portal',
    title: 'SmartSchool — Student Permission Slip Platform',
    category: 'Education · Production App',
    status: '1,000+ Permits',
    statusTone: 'accent',
    role: 'Full-Stack Web Developer',
    timeline: '2024 · School Deployment',
    scope: 'Submission Flow · Admin Approval',
    outcome: '1,000+ Real Permits Processed',
    environment: 'Firebase Hosting · Cloud Firestore · Vanilla JS',
    gallery: [
      {
        src: 'assets/smartschool.png',
        alt: 'SmartSchool student permission request and approval web interface',
        label: 'Portal Interface',
        caption: 'Digital permission submission and administrative review dashboard.',
      },
    ],
    description:
      'SmartSchool digitizes student leave and permission slips in an active school environment, successfully handling over 1,000 student permission submissions with instant status verification and search.',
    challenge:
      'Paper-based student permission slips are slow to track, easy to misplace, and hard for school staff to verify quickly during busy hours.',
    solution:
      'Created a lightweight Firebase Firestore web portal enabling mobile submissions and near-instant teacher/admin approval with searchable digital logs.',
    features: [
      'Processed 1,000+ digital student leave and permission slip requests',
      'Fast administrative filtering and real-time status approval dashboard',
      'Live Cloud Firestore synchronization across student and staff devices',
      'Lightweight mobile-first UI optimized for quick school-hour usage',
    ],
    tech: ['Firebase', 'Cloud Firestore', 'JavaScript', 'Responsive UI'],
    liveUrl: 'https://smartschool-34158.web.app/',
    liveLabel: 'Open SmartSchool',
    githubUrl: null,
  },

  wisnufarma: {
    shortTitle: 'WisnuFarma CMS',
    title: 'WisnuFarma & CMS — Pharmacy Web Application',
    category: 'Healthcare · CMS Module',
    status: 'Haltec Client',
    statusTone: 'sky',
    role: 'Full-Stack Developer',
    timeline: '2024 · Haltec Collaboration',
    scope: 'CMS Admin · Auth · Catalog',
    outcome: 'Deployed to Production Portal',
    environment: 'PHP · MySQL · JavaScript · Production Hosting',
    gallery: [
      {
        src: 'assets/wisnufarma.png',
        alt: 'WisnuFarma pharmacy web portal and CMS interface',
        label: 'Portal Preview',
        caption: 'Administrative login and pharmacy catalog management environment.',
      },
    ],
    description:
      'Developed custom CMS modules and pharmacy management capabilities for WisnuFarma in collaboration with Haltec software house, empowering staff to maintain catalog records without developer intervention.',
    challenge:
      'Pharmacy staff needed a dependable interface to update product listings, categories, and operational notices without editing raw files or databases.',
    solution:
      'Built modular PHP + MySQL CMS screens with role-scoped session authentication integrated cleanly into the existing WisnuFarma production codebase.',
    features: [
      'Custom CMS admin panel for medicine catalog and site content updates',
      'Session authentication and role-based access protection',
      'Clean, modular code structure integrated into production infrastructure',
      'Responsive administrative layout usable across desktop and mobile',
    ],
    tech: ['PHP', 'JavaScript', 'MySQL', 'CMS Architecture', 'Responsive CSS'],
    liveUrl: 'https://wisnu-farma.com/login',
    liveLabel: 'Visit Portal',
    githubUrl: null,
  },

  spmb: {
    shortTitle: 'SPMB Admissions & k6',
    title: 'SPMB / PPDB — Student Admissions & k6 Load Testing',
    category: 'Public Sector · QA & UI',
    status: 'k6 Load Tested',
    statusTone: 'sky',
    role: 'Frontend UI & Performance Tester',
    timeline: '2025 · Tulungagung Regency',
    scope: 'Admissions UI · Stress Testing',
    outcome: 'Peak-Load Bottlenecks Benchmarked',
    environment: 'k6 Load Testing · JavaScript · REST API · Bootstrap',
    gallery: [
      {
        src: 'assets/spmb.png',
        alt: 'SPMB 2025 Tulungagung mobile-first admissions portal screen',
        label: 'Admissions Portal',
        caption: 'Mobile-friendly public registration portal view (click to zoom).',
      },
    ],
    description:
      'Contributed UI refinement for the Junior High School (SMP) student admissions system in Tulungagung Regency and executed automated k6 stress testing to validate server resilience during enrollment spikes.',
    challenge:
      'Regional school admissions generate sharp concurrent traffic bursts that can degrade response times or crash unoptimized endpoints.',
    solution:
      'Authored k6 load-testing scripts simulating concurrent registration surges to pinpoint API bottlenecks while streamlining frontend assets for fast rendering.',
    features: [
      'Clean registration and operator dashboard tailored for school admissions workflows',
      'Automated concurrent load and stress test suites built with Grafana k6',
      'Quota and school selection visibility for regional operators',
      'Asset optimization minimizing payload overhead during peak registration windows',
    ],
    tech: ['k6 (Load Testing)', 'JavaScript', 'Web Development', 'REST API', 'Bootstrap'],
    liveUrl: null,
    githubUrl: null,
  },

  elecomp: {
    shortTitle: 'PT Elecomp (25+ Sites)',
    title: 'PT Elecomp — 25+ Client Websites & Technical SEO',
    category: 'Software House Internship',
    status: '25+ Client Sites',
    statusTone: 'sky',
    role: 'Web Developer & SEO Intern',
    timeline: 'Jul — Dec 2024 (6 Months)',
    scope: 'Client Web Builds · On-Page SEO',
    outcome: '~25 Production Sites Shipped',
    environment: 'HTML5 · CSS3 · JavaScript · PHP · PageSpeed Insights',
    gallery: [
      {
        src: 'assets/elecomp.png',
        alt: 'PT Elecomp software house client website development showcase',
        label: 'Internship Showcase',
        caption: 'Representative client web development and SEO work at PT Elecomp.',
      },
    ],
    description:
      'During a 6-month internship at PT Elecomp Software House, I developed approximately 25 business company profile websites, structured on-page technical SEO metadata, and tuned mobile PageSpeed performance.',
    challenge:
      'Client SME websites frequently suffered from sluggish mobile load times, heavy unoptimized media, and inconsistent heading/metadata hierarchy hurting search visibility.',
    solution:
      'Standardized semantic HTML structure, trimmed render-blocking assets, optimized images, and implemented consistent meta tags and sitemaps across client deliverables.',
    features: [
      'Built and delivered ~25 responsive business company profile websites',
      'Configured on-page technical SEO (semantic headings, meta tags, sitemaps)',
      'Improved mobile Google PageSpeed Insights and Core Web Vitals scores',
      'Verified layout consistency across desktop, tablet, and mobile browsers',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'Technical SEO', 'PageSpeed Insights'],
    liveUrl: null,
    githubUrl: null,
  },

  bemweb: {
    shortTitle: 'Riset BEM GTD 2026',
    title: 'Riset BEM Goes to Desa 2026 — Web Platform',
    category: 'Community Research Portal',
    status: '2026 Live',
    statusTone: 'accent',
    role: 'Web Developer',
    timeline: '2026 · Telkom University Surabaya',
    scope: 'Publication Site · Deployment',
    outcome: 'Live Public Research Documentation',
    environment: 'JavaScript · Responsive Web · Vercel',
    gallery: [
      {
        src: 'assets/BEM.png',
        alt: 'Riset BEM Goes to Desa 2026 official web publication portal',
        label: 'Portal View',
        caption: 'Public research and community service portal deployed on Vercel.',
      },
    ],
    description:
      'Official public web platform for the BEM Goes to Desa 2026 initiative, centralizing student rural research outputs, program documentation, and community service updates.',
    challenge:
      'University community programs often scatter updates across social posts, making research documentation hard for stakeholders and villagers to reference.',
    solution:
      'Built and deployed a fast, clean publication website on Vercel giving students and community partners structured access to program outputs on any device.',
    features: [
      'Centralized public publication hub for BEM Goes to Desa 2026',
      'Fast static delivery on Vercel with straightforward section navigation',
      'Responsive layout accessible across phones and desktop browsers',
      'Structured presentation for ongoing rural research documentation',
    ],
    tech: ['JavaScript', 'Web Platform', 'Responsive UI', 'Vercel'],
    liveUrl: 'https://risetbemgtd2026.vercel.app/',
    liveLabel: 'Visit Web Portal',
    githubUrl: 'https://github.com/Doni354/risetBEMGTD2026',
  },

  piralarm: {
    shortTitle: 'IoT PIR Motion Alarm',
    title: 'IoT PIR Motion Alarm — Perimeter Security',
    category: 'BEM GTD 2026 · Hardware',
    status: 'Hardware',
    statusTone: 'amber',
    role: 'Embedded & Hardware Engineer',
    timeline: '2026 · BEM GTD Field Post',
    scope: 'Wiring Architecture · C++ Firmware',
    outcome: 'Deployed Perimeter Security Unit',
    environment: 'Arduino Uno · HC-SR501 PIR · LM2596 · 5V Relay · 12V Siren',
    gallery: [
      {
        src: 'assets/piralarm.png',
        alt: 'Dual-rail hardware architecture and wiring schematic for PIR motion alarm',
        label: 'Wiring Schematic',
        caption: 'Dual-rail isolated 12V/5V wiring diagram (click image or press Z to inspect pinouts).',
      },
    ],
    description:
      'A standalone perimeter intrusion alarm engineered for the BEM Goes to Desa 2026 student community post, pairing an HC-SR501 PIR motion sensor, LM2596 buck converter, relay isolator, and 12V 115dB piezo siren.',
    challenge:
      'Rural community posts often have low night-time visibility and need dependable perimeter security without unstable voltage drops damaging the microcontroller.',
    solution:
      'Designed a dual-rail power architecture stepping 12V DC down to a clean 5V logic rail for the MCU/PIR while isolating the 12V high-output piezo horn through an opto-isolated relay.',
    features: [
      'Passive Infrared (HC-SR501) perimeter motion detection on Pin D2',
      'Dual-rail power isolation (12V direct siren path + LM2596 regulated 5V logic)',
      '5V relay isolator driven from Pin D8 triggering a 115dB 12V piezo horn',
      'Clean, power-conscious C++ firmware built for reliable standalone operation',
    ],
    tech: ['Arduino / MCU', 'C++', 'HC-SR501 PIR', 'LM2596 Step-Down', 'Relay Isolation'],
    liveUrl: null,
    githubUrl: 'https://github.com/Doni354/risetBEMGTD2026-Hardware',
    repoLabel: 'Hardware Repo',
  },

  rfid: {
    shortTitle: 'IoT RFID Attendance',
    title: 'IoT RFID Attendance — Microcontroller to Cloud',
    category: 'IoT Hardware & Telemetry',
    status: 'ESP32 + Cloud',
    statusTone: 'amber',
    role: 'IoT & Firmware Developer',
    timeline: '2024 · Embedded Project',
    scope: 'ESP32 Firmware · Cloud Logging',
    outcome: 'Contactless WiFi Sheet Logger',
    environment: 'ESP32 / ESP8266 · RC522 RFID · C++ · Google Sheets API',
    gallery: [
      {
        src: 'assets/rfid.png',
        alt: 'Finished RFID attendance hardware unit with LCD display prompting to tap card',
        label: 'Hardware Enclosure',
        caption: 'Physical attendance unit featuring LCD prompt and contactless card zone.',
      },
    ],
    description:
      'A portable hardware attendance scanner combining an ESP32 microcontroller, RC522 contactless RFID reader, LCD prompt, and WiFi telemetry pushing verified attendance timestamps straight to Google Sheets.',
    challenge:
      'Paper sign-in sheets slow down classroom check-ins and create manual data-entry errors for attendance tracking.',
    solution:
      'Assembled an enclosed ESP32 + RC522 terminal that reads smartcard UIDs in milliseconds, provides instant LCD/audio confirmation, and logs timestamps directly to Google Sheets over WiFi.',
    features: [
      'Contactless smartcard scanning powered by the RC522 RFID module',
      'Direct WiFi telemetry logging verified timestamps to Google Sheets',
      'Clear LCD user prompt paired with buzzer/LED confirmation feedback',
      'Self-contained portable enclosure built for classroom and lab desks',
    ],
    tech: ['ESP32 / ESP8266', 'C++', 'RFID RC522', 'Google Sheets API', 'IoT Telemetry'],
    liveUrl: null,
    githubUrl: 'https://github.com/Doni354/Absensi-RFID',
    repoLabel: 'Hardware Repo',
  },

  cetakkartu: {
    shortTitle: 'ID Card Generator',
    title: 'Web Cetak Kartu Pelajar — Bulk ID Card Generator',
    category: 'Workflow Automation Tool',
    status: 'Live Tool',
    statusTone: 'accent',
    role: 'Solo Web Developer',
    timeline: '2024 · School Utility',
    scope: 'Sheets Sync · Print Layout Engine',
    outcome: 'Minutes Instead of Hours of Manual Design',
    environment: 'JavaScript · Google Sheets API · Cloudinary · CSS Print · Vercel',
    gallery: [
      {
        src: 'assets/cetakkartu.png',
        alt: 'Web Cetak Kartu Pelajar batch student ID card print preview',
        label: 'Generator UI',
        caption: 'Automated batch layout tool formatting print-ready A4 student card sheets.',
      },
    ],
    description:
      'An automated browser utility that bulk-generates student ID cards by pulling student rosters from Google Sheets API, matching student photos via Cloudinary, and rendering print-accurate A4 templates.',
    challenge:
      'Laying out hundreds of individual student ID cards manually in graphic editors takes hours of error-prone repetitive formatting.',
    solution:
      'Automated roster ingestion, portrait aspect-ratio cropping, QR/barcode generation, and exact CSS @media print A4 alignment directly inside a zero-install web app.',
    features: [
      'Direct batch roster import connected to Google Sheets API',
      'Automatic student portrait pairing and scaling via Cloudinary',
      'Print-accurate A4 grid templates calibrated for standard cutting/laminating',
      'Automated per-student barcode and QR code generation',
    ],
    tech: ['JavaScript', 'Google Sheets API', 'Cloudinary', 'CSS Print Media', 'Vercel'],
    liveUrl: 'https://cetak-kartu-pelajar.vercel.app/',
    liveLabel: 'Open Generator',
    githubUrl: 'https://github.com/Doni354/cetak-kartu-pelajar',
  },

  classlyai: {
    shortTitle: 'Classly AI LMS',
    title: 'Classly AI — Learning Management with AI Tutor',
    category: 'ZTE Competition · AI Concept',
    status: 'ZTE Competition',
    statusTone: 'indigo',
    role: 'Backend & AI Integration Developer',
    timeline: '2024 · ZTE National Competition',
    scope: 'LMS Backend · AI Tutor API',
    outcome: 'Architectural Foundation for INFRIA',
    environment: 'Node.js · Express · REST API · Cloud Storage · LLM',
    gallery: [
      {
        src: 'assets/classlyai.png',
        alt: 'Classly AI classroom management and AI tutor interface concept',
        label: 'LMS Interface',
        caption: 'Intelligent LMS prototype featuring an interactive student coursework tutor.',
      },
    ],
    description:
      'Backend development and conversational AI integration for an intelligent classroom LMS concept submitted to the national ZTE innovation competition—laying the early architectural groundwork that later evolved into INFRIA.',
    challenge:
      'Conventional online classrooms leave students waiting for instructor feedback when stuck on assignments outside class hours.',
    solution:
      'Integrated a contextual AI tutor endpoint directly into the Express LMS API so students can ask clarifying questions grounded in their course materials.',
    features: [
      'Conversational AI tutor providing interactive coursework explanations and hints',
      'RESTful backend API covering courses, learning materials, and assignments',
      'Role-separated authentication flows for students and instructors',
      'Established reusable AI integration patterns later expanded into INFRIA',
    ],
    tech: ['Node.js', 'Express', 'AI Integration', 'RESTful API', 'Cloud Storage'],
    liveUrl: null,
    githubUrl: null,
  },

  simplempg: {
    shortTitle: 'Simple MPG Games',
    title: 'Simple MPG — Browser Mini-Games Hub',
    category: 'Interactive Web Game',
    status: 'Playable',
    statusTone: 'accent',
    role: 'Solo Developer',
    timeline: '2024 · Personal Project',
    scope: 'Game Logic · Minimax AI · Multiplayer',
    outcome: 'Instant Zero-Install Web Play',
    environment: 'Vanilla JavaScript · Firebase Realtime DB · HTML5 Canvas',
    gallery: [
      {
        src: 'assets/simplempg.png',
        alt: 'Simple MPG browser mini-games interface',
        label: 'Game Hub',
        caption: 'Lightweight browser game portal with Minimax AI and real-time room sync.',
      },
    ],
    description:
      'Simple MPG is a lightweight, ad-free browser gaming hub built in vanilla JavaScript and Firebase Realtime Database, featuring Tic Tac Toe against an unbeatable Minimax AI or live 2-player online rooms.',
    challenge:
      'Casual browser games are frequently weighed down by intrusive ads, slow frameworks, or required installations.',
    solution:
      'Built a fast vanilla JS + HTML5 Canvas experience implementing the Minimax game-tree algorithm for solo matches alongside low-latency Firebase Realtime DB rooms for friends.',
    features: [
      'Instant zero-install browser gameplay with crisp DOM and Canvas visuals',
      'Unbeatable solo Tic Tac Toe opponent driven by Minimax decision logic',
      'Real-time 2-player online multiplayer synchronized via Firebase Realtime DB',
      'Responsive controls tuned for both touchscreens and desktop pointers',
    ],
    tech: ['JavaScript (ES6+)', 'Firebase Realtime DB', 'Minimax Algorithm', 'HTML5 Canvas', 'CSS3'],
    liveUrl: 'https://simplempg-6c08f.web.app/',
    liveLabel: 'Play Simple MPG',
    githubUrl: null,
  },

  eppg: {
    shortTitle: 'E-PPG Portal',
    title: 'E-PPG — Regional Attendance & Learning Portal',
    category: 'Education · Multi-Role System',
    status: 'Multi-Role',
    statusTone: 'sky',
    role: 'Full-Stack Developer',
    timeline: '2023 — 2024 · Regional Portal',
    scope: 'Multi-Branch Auth · Attendance',
    outcome: 'Centralized Regional Records',
    environment: 'PHP · MySQL · JavaScript · Data Tables',
    gallery: [
      {
        src: 'assets/EPPG.png',
        alt: 'E-PPG regional attendance and learning management portal',
        label: 'Portal Overview',
        caption: 'Multi-role attendance logging and regional student database interface.',
      },
    ],
    description:
      'E-PPG is a multi-user attendance and learning portal built for regional education management, allowing branch teachers to submit daily attendance logs and share study materials centrally.',
    challenge:
      'Regional education networks with distributed branches often struggle with fragmented paper attendance sheets and inconsistent student directories.',
    solution:
      'Built a centralized PHP and MySQL portal with multi-role branch accounts, timestamped attendance logging, and filterable regional supervisor summaries.',
    features: [
      'Multi-role authentication separating regional supervisors, branch admins, and teachers',
      'Daily student attendance tracking with timestamp verification',
      'Centralized learning material upload and student repository',
      'Regional summary views with quick date and branch filters',
    ],
    tech: ['PHP', 'MySQL', 'Multi-Tenant DB', 'JavaScript', 'Role Auth', 'CSS3'],
    liveUrl: null,
    githubUrl: 'https://github.com/Doni354/E-PPG',
  },

  foodies: {
    shortTitle: 'Foodies E-Commerce',
    title: 'Foodies — Online Food Ordering Website',
    category: 'E-Commerce · Debut Project',
    status: 'Debut Build',
    statusTone: 'sky',
    role: 'Solo Web Developer',
    timeline: '2023 · Early Web Dev Milestone',
    scope: 'Storefront · Cart · Admin CRUD',
    outcome: 'First Complete Full-Stack Web App',
    environment: 'PHP · MySQL · JavaScript · Responsive CSS',
    gallery: [
      {
        src: 'assets/Foodies.png',
        alt: 'Foodies online food ordering menu and storefront preview',
        label: 'Storefront View',
        caption: 'Debut full-stack food ordering catalog and shopping cart interface.',
      },
    ],
    description:
      'Foodies was my debut full-stack web application created during my early web development learning phase. It lets customers browse categorized food menus, adjust cart quantities, and place orders while admins manage items via a CRUD dashboard.',
    challenge:
      'Local food sellers relied purely on manual chat ordering without a visual digital menu or structured price totals.',
    solution:
      'Built an approachable PHP + MySQL storefront with dynamic category browsing, instant client-side cart totals, and a simple admin panel to manage menu listings.',
    features: [
      'Categorized food menu catalog with live pricing and imagery',
      'Interactive client-side cart calculations and quantity controls',
      'Streamlined customer checkout order submission flow',
      'Admin CRUD dashboard for creating, editing, and removing menu items',
    ],
    tech: ['PHP', 'MySQL', 'JavaScript', 'Responsive CSS'],
    liveUrl: 'https://foodiesxiakl1.000webhostapp.com/',
    liveLabel: 'Visit Foodies',
    githubUrl: 'https://github.com/Doni354/Foodies',
  },
};

/* ==========================================================================
   1. Footer Year
   ========================================================================== */
function initYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* ==========================================================================
   2. Theme Management (Light Default + Explicit Dark Toggle + GitHub Sync)
   ========================================================================== */
function getEffectiveTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function applyTheme(theme, persist = false) {
  const toggleBtn = document.getElementById('themeToggleBtn');
  const themeIcon = document.getElementById('themeIcon');

  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;

  if (persist) {
    try {
      localStorage.setItem('doni-theme', theme);
    } catch (_) {}
  }

  const isDark = theme === 'dark';
  if (themeIcon) {
    themeIcon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }
  if (toggleBtn) {
    toggleBtn.setAttribute('aria-pressed', String(isDark));
    toggleBtn.setAttribute(
      'aria-label',
      isDark ? 'Switch to light theme' : 'Switch to dark theme'
    );
  }

  syncGitHubCardTheme(theme);
}

function initTheme() {
  const toggleBtn = document.getElementById('themeToggleBtn');
  const saved = (() => {
    try {
      return localStorage.getItem('doni-theme');
    } catch (_) {
      return null;
    }
  })();

  // Default to Light Mode unless user explicitly persisted Dark Mode
  applyTheme(saved === 'dark' ? 'dark' : 'light', false);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const next = getEffectiveTheme() === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
    });
  }
}

/* ==========================================================================
   3. Live Surabaya / WIB Clock (Hero + About Bento Synced)
   ========================================================================== */
function initClock() {
  const heroClockEl = document.getElementById('heroClock');
  const clockEl = document.getElementById('surabayaClock');
  const dateEl = document.getElementById('surabayaDate');
  if (!heroClockEl && !clockEl && !dateEl) return;

  const timeFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const dateFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Jakarta',
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  function tick() {
    const now = new Date();
    const t = timeFormatter.format(now);
    if (heroClockEl) heroClockEl.textContent = t;
    if (clockEl) clockEl.textContent = `${t} WIB`;
    if (dateEl) dateEl.textContent = dateFormatter.format(now);
  }

  tick();
  setInterval(tick, 1000);
}

/* ==========================================================================
   4. Floating Dock State, Mobile Drawer & Scrollspy
   ========================================================================== */
function initHeaderAndScroll() {
  const header = document.getElementById('siteHeader');
  const mobileToggle = document.getElementById('mobileNavToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerLinks = document.querySelectorAll('.mobile-drawer__link');

  if (header) {
    const updateHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  function setDrawerOpen(open) {
    if (!mobileToggle || !mobileDrawer) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    const icon = mobileToggle.querySelector('i');
    if (icon) {
      icon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    }
  }

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      setDrawerOpen(!mobileDrawer.classList.contains('is-open'));
    });

    document.addEventListener('click', (e) => {
      if (
        mobileDrawer.classList.contains('is-open') &&
        !mobileDrawer.contains(e.target) &&
        !mobileToggle.contains(e.target)
      ) {
        setDrawerOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
        mobileToggle.focus();
      }
    });

    drawerLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });
  }

  // Native CSS Scrollspy (scroll-target-group: auto) + IntersectionObserver Fallback
  const navLinks = document.querySelectorAll('.primary-nav .nav-link');
  const sections = document.querySelectorAll('main section[id]');

  if (CSS.supports('scroll-target-group', 'auto')) {
    const syncAriaCurrent = () => {
      const currentLink = document.querySelector('.primary-nav .nav-link:target-current');
      navLinks.forEach((link) => {
        if (link === currentLink) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };
    syncAriaCurrent();
    document.addEventListener('scrollend', syncAriaCurrent, { passive: true });
  } else if ('IntersectionObserver' in window && sections.length > 0) {
    const setActive = (id) => {
      const matchHref = `#${id}`;
      [...navLinks, ...drawerLinks].forEach((link) => {
        const active = link.getAttribute('href') === matchHref;
        link.classList.toggle('target-current', active);
        if (active) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };

    setActive('hero');
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    );
    sections.forEach((sec) => spyObserver.observe(sec));
  }
}

/* ==========================================================================
   5. Scroll-Down Choreography (Staggered Cascade + Progress & Timeline Fallbacks)
   ========================================================================== */
function initScrollChoreography() {
  const prefersMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  if (!prefersMotion) return;

  // Staggered Scroll-Down Entrance Cascade for Every Section & Bento Card
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js-scroll-anim');

    // Assign per-container stagger indices so grid siblings cascade smoothly
    const staggerContainers = document.querySelectorAll(
      '.about-grid, .projects-grid, .timeline-track, .awards-grid, .awards-stack, .skills-matrix, .github-grid, .contact-grid'
    );
    staggerContainers.forEach((container) => {
      const items = container.querySelectorAll(':scope > .reveal-item, :scope > .reveal-slide-left');
      items.forEach((el, i) => {
        el.style.setProperty('--reveal-delay', String(i % 4));
      });
    });

    const revealEls = document.querySelectorAll('.reveal-item, .reveal-slide-left');
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  // Fallback for Top Reading Progress Bar when CSS animation-timeline: scroll() is unsupported
  const progressBar = document.getElementById('scrollProgress');
  const supportsScrollTimeline = CSS.supports('animation-timeline', 'scroll()');
  const supportsViewTimeline = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  const timelineTracks = document.querySelectorAll('.timeline-track');

  if (!supportsScrollTimeline || !supportsViewTimeline) {
    let ticking = false;
    const syncScrollEffects = () => {
      ticking = false;
      if (progressBar && !supportsScrollTimeline) {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
        progressBar.style.transform = `scaleX(${ratio})`;
      }

      if (!supportsViewTimeline && timelineTracks.length > 0) {
        const vh = window.innerHeight;
        timelineTracks.forEach((track) => {
          const fill = track.querySelector('.timeline-track__progress');
          if (!fill) return;
          const rect = track.getBoundingClientRect();
          const progress = Math.min(1, Math.max(0, (vh * 0.78 - rect.top) / (rect.height || 1)));
          fill.style.transform = `scaleY(${progress})`;
        });
      }
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(syncScrollEffects);
        }
      },
      { passive: true }
    );
    syncScrollEffects();
  }
}

/* ==========================================================================
   6. Interactive Pointer Spotlight & Subtle 3D Card Tilt (Fine Pointer Only)
   ========================================================================== */
function initCardTiltAndSheen() {
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const prefersMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  if (!canHover || !prefersMotion) return;

  const grid = document.getElementById('projectsGrid');

  document.addEventListener(
    'pointermove',
    (e) => {
      const card = e.target.closest('.bento-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);

      // Subtle tactile 3D tilt on project cards in Grid mode only
      if (card.classList.contains('project-card') && grid?.dataset.view === 'grid') {
        const normX = x / rect.width - 0.5;
        const normY = y / rect.height - 0.5;
        const rotateY = (normX * 4.2).toFixed(2);
        const rotateX = (-normY * 3.6).toFixed(2);
        card.style.transform = `perspective(950px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      }
    },
    { passive: true }
  );

  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

/* ==========================================================================
   7. Interactive Hero Showcase Deck (4 Flagships + Accessible Auto-Rotation)
   ========================================================================== */
function initHeroDeck() {
  const deck = document.getElementById('heroDeck');
  const stage = document.getElementById('heroDeckStage');
  const imgEl = document.getElementById('heroDeckImg');
  const badgeEl = document.getElementById('heroDeckBadge');
  const titleEl = document.getElementById('heroDeckTitle');
  const subEl = document.getElementById('heroDeckSub');
  const inspectBtn = document.getElementById('heroDeckInspectBtn');
  const tabs = document.querySelectorAll('.deck-tab');
  if (!deck || !stage || !imgEl || tabs.length === 0) return;

  const deckItems = [
    {
      id: 'velinked',
      src: 'assets/VeLinked.png',
      alt: 'VeLinked real-time IoT vehicle telemetry dashboard preview',
      badge: "FIKSI '24 Gold Medal",
      title: 'VeLinked — IoT Fleet Telemetry',
      sub: 'Firebase · ESP32 · WebSockets',
      framed: false,
    },
    {
      id: 'vorce',
      src: 'assets/vorce.png',
      alt: 'Vorce multi-tenant operations and task collaboration interface',
      badge: 'Production Backend',
      title: 'Vorce — Collaboration & Task API',
      sub: 'Node.js · Firestore · Cloud Functions',
      framed: false,
    },
    {
      id: 'noury',
      src: 'assets/noury.png',
      alt: 'Noury healthy food storefront, operational dashboard, and POS preview',
      badge: 'Live Commerce App',
      title: 'Noury — POS & Pre-Order Platform',
      sub: 'Next.js · Firebase · Cloudinary',
      framed: true,
    },
    {
      id: 'infria',
      src: 'assets/infria.png',
      alt: 'INFRIA conversational AI infrastructure gateway interface',
      badge: 'AI R&D Gateway',
      title: 'INFRIA — AI Infrastructure & RAG',
      sub: 'Next.js · Node.js · n8n · LLM',
      framed: false,
    },
  ];

  let activeIdx = 0;
  let timerId = null;
  const prefersMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

  function showSlide(index, animate = true) {
    const item = deckItems[index];
    if (!item) return;
    activeIdx = index;

    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-pressed', String(active));
    });

    const applyContent = () => {
      imgEl.src = item.src;
      imgEl.alt = item.alt;
      stage.classList.toggle('is-framed', item.framed);
      if (badgeEl) badgeEl.textContent = item.badge;
      if (titleEl) titleEl.textContent = item.title;
      if (subEl) subEl.textContent = item.sub;
      if (inspectBtn) inspectBtn.setAttribute('data-project', item.id);
    };

    if (animate && prefersMotion) {
      stage.classList.add('is-swapping');
      setTimeout(() => {
        applyContent();
        stage.classList.remove('is-swapping');
      }, 150);
    } else {
      applyContent();
    }
  }

  function resetCycle() {
    if (!prefersMotion) return;
    if (timerId) clearInterval(timerId);
    timerId = setInterval(() => {
      if (!document.hidden) {
        showSlide((activeIdx + 1) % deckItems.length, true);
      }
    }, 4500);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      showSlide(index, true);
      resetCycle();
    });
  });

  if (inspectBtn) {
    inspectBtn.addEventListener('click', () => {
      const id = inspectBtn.getAttribute('data-project');
      if (id && typeof openProjectCaseStudy === 'function') {
        openProjectCaseStudy(id, true);
      }
    });
  }

  stage.style.cursor = 'pointer';
  stage.addEventListener('click', () => {
    const id = deckItems[activeIdx]?.id;
    if (id && typeof openProjectCaseStudy === 'function') {
      openProjectCaseStudy(id, true);
    }
  });

  resetCycle();
}

/* ==========================================================================
   9. Project Filtering & Grid / Strict 1-Row Index Switcher (View Transitions)
   ========================================================================== */
function initProjectShowcase() {
  const showcase = document.getElementById('projectsShowcase');
  const grid = document.getElementById('projectsGrid');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const viewBtns = document.querySelectorAll('.view-btn');
  const cards = document.querySelectorAll('.project-card');
  if (!grid || cards.length === 0) return;

  cards.forEach((card) => {
    const id = card.getAttribute('data-project-id');
    if (id) {
      card.style.viewTransitionName = `vt-proj-${id}`;
    }
  });

  // Compute exact counts per filter tab dynamically
  filterTabs.forEach((tab) => {
    const filter = tab.getAttribute('data-filter');
    const badge = tab.querySelector('.filter-tab__count');
    if (!badge || !filter) return;
    if (filter === 'all') {
      badge.textContent = String(cards.length);
    } else {
      let count = 0;
      cards.forEach((card) => {
        const cats = (card.getAttribute('data-category') || '').split(/\s+/);
        if (cats.includes(filter)) count += 1;
      });
      badge.textContent = String(count);
    }
  });

  const runTransition = (mutateDOM) => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (typeof document.startViewTransition === 'function' && !reduceMotion) {
      document.startViewTransition(mutateDOM);
    } else {
      mutateDOM();
    }
  };

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.getAttribute('data-filter') || 'all';
      if (grid.dataset.filter === filter) return;

      runTransition(() => {
        grid.dataset.filter = filter;
        filterTabs.forEach((btn) => {
          const active = btn === tab;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', String(active));
        });

        cards.forEach((card) => {
          const cats = (card.getAttribute('data-category') || '').split(/\s+/);
          const visible = filter === 'all' || cats.includes(filter);
          card.classList.toggle('is-hidden', !visible);
          // Ensure newly filtered-in cards are immediately crisp
          if (visible) card.classList.add('is-visible');
        });
      });
    });
  });

  viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-view-mode') || 'grid';
      if (grid.dataset.view === mode) return;

      runTransition(() => {
        grid.dataset.view = mode;
        if (showcase) showcase.dataset.view = mode;
        cards.forEach((card) => {
          card.style.transform = '';
          card.classList.add('is-visible');
        });
        viewBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
      });
    });
  });
}

/* ==========================================================================
   10. Case Study Project Detail Modal (Gallery · Zoom · Prev/Next · Fallbacks)
   ========================================================================== */
let cachedDisplayTransitionSupport;

function canTransitionDisplay() {
  if (cachedDisplayTransitionSupport !== undefined) return cachedDisplayTransitionSupport;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  cachedDisplayTransitionSupport = getComputedStyle(probe).display === 'block';
  probe.remove();
  return cachedDisplayTransitionSupport;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto')) && canTransitionDisplay();
}

function initProjectModals() {
  const modal = document.getElementById('projectModal');
  if (!modal) return;

  const closeBtn = document.getElementById('closeProjectModalBtn');
  const headerPrev = document.getElementById('modalHeaderPrev');
  const headerNext = document.getElementById('modalHeaderNext');
  const footerPrev = document.getElementById('modalFooterPrev');
  const footerNext = document.getElementById('modalFooterNext');
  const shareBtn = document.getElementById('modalShareBtn');
  const zoomBtn = document.getElementById('modalZoomBtn');
  const stageViewport = document.getElementById('modalStageViewport');
  const scrollArea = document.getElementById('modalScrollArea');
  const galleryTabsEl = document.getElementById('modalGalleryTabs');

  const imgEl = document.getElementById('modalProjectImg');
  const captionEl = document.getElementById('modalImgCaption');

  let activeProjectId = null;

  function setZoomState(zoomed) {
    if (!stageViewport || !zoomBtn) return;
    stageViewport.classList.toggle('is-zoomed', zoomed);
    zoomBtn.setAttribute('aria-pressed', String(zoomed));
    zoomBtn.innerHTML = zoomed
      ? '<i class="fa-solid fa-magnifying-glass-minus" aria-hidden="true"></i><span>Fit to Frame</span>'
      : '<i class="fa-solid fa-magnifying-glass-plus" aria-hidden="true"></i><span>Zoom Full Size</span>';
  }

  function renderGallerySlide(data, slideIndex) {
    const slides = data.gallery || [];
    const slide = slides[slideIndex] || slides[0];
    if (!slide) return;

    setZoomState(false);

    if (imgEl) {
      imgEl.src = slide.src;
      imgEl.alt = slide.alt;
    }
    if (captionEl) {
      captionEl.textContent = slide.caption || data.title;
    }

    if (galleryTabsEl) {
      galleryTabsEl.querySelectorAll('.gallery-pill').forEach((pill, i) => {
        const active = i === slideIndex;
        pill.classList.toggle('is-active', active);
        pill.setAttribute('aria-pressed', String(active));
      });
    }
  }

  function populateProject(projectId, updateHash = true) {
    const data = projectsData[projectId];
    if (!data) return;

    activeProjectId = projectId;
    const idx = projectOrder.indexOf(projectId);
    const total = projectOrder.length;
    const prevId = projectOrder[(idx - 1 + total) % total];
    const nextId = projectOrder[(idx + 1) % total];

    const numStr = String(idx + 1).padStart(2, '0');
    const totalStr = String(total).padStart(2, '0');
    document.getElementById('modalProjectCounter').textContent = `${numStr} / ${totalStr}`;
    document.getElementById('modalProjectCategory').textContent = data.category;

    const statusBadge = document.getElementById('modalProjectStatus');
    statusBadge.textContent = data.status;
    statusBadge.className = 'project-card__status';
    if (data.statusTone && data.statusTone !== 'neutral') {
      statusBadge.classList.add(`project-card__status--${data.statusTone}`);
    }

    galleryTabsEl.innerHTML = '';
    if (data.gallery && data.gallery.length > 1) {
      data.gallery.forEach((item, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `gallery-pill${i === 0 ? ' is-active' : ''}`;
        btn.setAttribute('aria-pressed', String(i === 0));
        btn.textContent = `${String(i + 1).padStart(2, '0')} · ${item.label}`;
        btn.addEventListener('click', () => renderGallerySlide(data, i));
        galleryTabsEl.appendChild(btn);
      });
    }
    renderGallerySlide(data, 0);

    document.getElementById('modalProjectTitle').textContent = data.title;
    document.getElementById('modalProjectDesc').textContent = data.description;
    document.getElementById('modalSpecRole').textContent = data.role;
    document.getElementById('modalSpecTimeline').textContent = data.timeline;
    document.getElementById('modalSpecScope').textContent = data.scope;
    document.getElementById('modalSpecOutcome').textContent = data.outcome;
    document.getElementById('modalSpecEnv').textContent = data.environment;

    document.getElementById('modalProjectChallenge').textContent = data.challenge;
    document.getElementById('modalProjectSolution').textContent = data.solution;

    const featuresEl = document.getElementById('modalProjectFeatures');
    featuresEl.innerHTML = '';
    data.features.forEach((feat, i) => {
      const li = document.createElement('li');
      const num = document.createElement('span');
      num.className = 'case-deliverables__idx';
      num.textContent = String(i + 1).padStart(2, '0');
      const text = document.createElement('span');
      text.textContent = feat;
      li.append(num, text);
      featuresEl.appendChild(li);
    });

    const techEl = document.getElementById('modalProjectTech');
    techEl.innerHTML = '';
    data.tech.forEach((tech) => {
      const tag = document.createElement('span');
      tag.className = 'tech-tag';
      tag.textContent = tech;
      techEl.appendChild(tag);
    });

    const liveBtn = document.getElementById('modalLiveLink');
    const ghBtn = document.getElementById('modalGithubLink');
    const privateNote = document.getElementById('modalPrivateNote');

    if (data.liveUrl) {
      liveBtn.href = data.liveUrl;
      liveBtn.hidden = false;
      liveBtn.innerHTML = `<i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i><span>${data.liveLabel || 'Visit Live App'}</span>`;
    } else {
      liveBtn.hidden = true;
    }

    if (data.githubUrl) {
      ghBtn.href = data.githubUrl;
      ghBtn.hidden = false;
      const icon = data.repoLabel ? 'fa-solid fa-microchip' : 'fa-brands fa-github';
      ghBtn.innerHTML = `<i class="${icon}" aria-hidden="true"></i><span>${data.repoLabel || 'View Repository'}</span>`;
    } else {
      ghBtn.hidden = true;
    }

    privateNote.hidden = Boolean(data.liveUrl || data.githubUrl);

    document.getElementById('modalPrevName').textContent = projectsData[prevId].shortTitle;
    document.getElementById('modalNextName').textContent = projectsData[nextId].shortTitle;

    if (scrollArea) {
      scrollArea.scrollTop = 0;
    }

    if (updateHash) {
      try {
        history.replaceState(null, '', `#project=${projectId}`);
      } catch (_) {}
    }
  }

  function openProject(projectId, updateHash = true) {
    if (!projectsData[projectId]) return;
    populateProject(projectId, updateHash);
    modal.removeAttribute('data-closing');
    if (!modal.open) {
      modal.showModal();
    }
  }

  openProjectCaseStudy = openProject;

  function stepProject(delta) {
    if (!activeProjectId) return;
    const idx = projectOrder.indexOf(activeProjectId);
    const total = projectOrder.length;
    const targetId = projectOrder[(idx + delta + total) % total];
    populateProject(targetId, true);
  }

  async function closeModalSmoothly() {
    if (!modal.open || modal.hasAttribute('data-closing')) return;

    if (!supportsTopLayerExit()) {
      modal.setAttribute('data-closing', '');
      const animations = modal.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((resolve) => setTimeout(resolve, 600)),
        ]);
      }
      if (!modal.hasAttribute('data-closing')) return;
      modal.removeAttribute('data-closing');
    }

    modal.close();
  }

  modal.addEventListener('close', () => {
    modal.returnValue = '';
    setZoomState(false);
    if (window.location.hash.startsWith('#project=')) {
      try {
        history.replaceState(null, '', '#projects');
      } catch (_) {}
    }
  });

  modal.addEventListener('cancel', (event) => {
    if (!supportsTopLayerExit()) {
      event.preventDefault();
      closeModalSmoothly();
    }
  });

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e) => {
      const r = modal.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    modal.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutside(e);
    });
    modal.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutside(e)) {
        closeModalSmoothly();
      }
      pressedOutside = false;
    });
  }

  document.querySelectorAll('.view-project-details-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const id = btn.getAttribute('data-project');
      if (id) openProject(id, true);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', () => closeModalSmoothly());
  if (headerPrev) headerPrev.addEventListener('click', () => stepProject(-1));
  if (headerNext) headerNext.addEventListener('click', () => stepProject(1));
  if (footerPrev) footerPrev.addEventListener('click', () => stepProject(-1));
  if (footerNext) footerNext.addEventListener('click', () => stepProject(1));

  if (zoomBtn) {
    zoomBtn.addEventListener('click', () => {
      setZoomState(!stageViewport.classList.contains('is-zoomed'));
    });
  }

  if (stageViewport) {
    stageViewport.addEventListener('click', () => {
      setZoomState(!stageViewport.classList.contains('is-zoomed'));
    });
  }

  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      if (!activeProjectId) return;
      const url = `${window.location.origin}${window.location.pathname}#project=${activeProjectId}`;
      navigator.clipboard
        .writeText(url)
        .then(() => showToast('Direct link to case study copied.'))
        .catch(() => showToast('Copy failed — copy the URL from your address bar.'));
    });
  }

  modal.addEventListener('keydown', (e) => {
    if (!modal.open) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepProject(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepProject(1);
    } else if (e.key === 'z' || e.key === 'Z') {
      e.preventDefault();
      setZoomState(!stageViewport.classList.contains('is-zoomed'));
    }
  });

  const hashMatch = window.location.hash.match(/^#project=([a-z0-9_-]+)$/i);
  if (hashMatch && projectsData[hashMatch[1]]) {
    openProject(hashMatch[1], false);
  }
}

/* ==========================================================================
   11. Copy-to-Clipboard & Accessible Toast Notifications
   ========================================================================== */
function initCopyActions() {
  document.querySelectorAll('.copy-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;

      navigator.clipboard
        .writeText(value)
        .then(() => {
          showToast(`Copied ${value} to clipboard.`);
          const original = btn.innerHTML;
          btn.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i><span>Copied</span>';
          setTimeout(() => {
            btn.innerHTML = original;
          }, 2000);
        })
        .catch(() => {
          showToast(`Could not access clipboard. Email: ${value}`);
        });
    });
  });
}

function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  const icon = document.createElement('i');
  icon.className = 'fa-solid fa-circle-check toast__icon';
  icon.setAttribute('aria-hidden', 'true');
  const span = document.createElement('span');
  span.textContent = message;
  toast.append(icon, span);
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('is-leaving');
    setTimeout(() => toast.remove(), 260);
  }, 3000);
}

/* ==========================================================================
   12. Contact Message Composer (Accessible Field Validation)
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('quickMessageForm');
  const sendWaBtn = document.getElementById('sendViaWhatsAppBtn');
  const sendEmailBtn = document.getElementById('sendViaEmailBtn');
  if (!form) return;

  const fields = [
    { input: document.getElementById('msgName'), err: document.getElementById('msgNameError'), label: 'Please enter your name.' },
    { input: document.getElementById('msgSubject'), err: document.getElementById('msgSubjectError'), label: 'Please add a short topic.' },
    { input: document.getElementById('msgBody'), err: document.getElementById('msgBodyError'), label: 'Please write a brief message.' },
  ];

  fields.forEach(({ input, err }) => {
    if (!input || !err) return;
    input.addEventListener('input', () => {
      if (input.value.trim()) {
        input.removeAttribute('aria-invalid');
        err.textContent = '';
      }
    });
  });

  function validateForm() {
    let firstInvalid = null;
    fields.forEach(({ input, err, label }) => {
      if (!input || !err) return;
      const valid = input.value.trim().length > 0;
      if (!valid) {
        input.setAttribute('aria-invalid', 'true');
        err.textContent = label;
        if (!firstInvalid) firstInvalid = input;
      } else {
        input.removeAttribute('aria-invalid');
        err.textContent = '';
      }
    });
    if (firstInvalid) {
      firstInvalid.focus();
      return false;
    }
    return true;
  }

  form.addEventListener('submit', (e) => e.preventDefault());

  if (sendWaBtn) {
    sendWaBtn.addEventListener('click', () => {
      if (!validateForm()) return;
      const name = document.getElementById('msgName').value.trim();
      const subject = document.getElementById('msgSubject').value.trim();
      const body = document.getElementById('msgBody').value.trim();
      const text = `Halo Doni!\nNama: ${name}\nTopik: ${subject}\nPesan: ${body}`;
      window.open(`https://wa.me/6289683322400?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    });
  }

  if (sendEmailBtn) {
    sendEmailBtn.addEventListener('click', () => {
      if (!validateForm()) return;
      const name = document.getElementById('msgName').value.trim();
      const subject = document.getElementById('msgSubject').value.trim();
      const body = document.getElementById('msgBody').value.trim();
      const mailto = `mailto:doni.smpn1@gmail.com?subject=${encodeURIComponent(`[Portfolio] ${subject} — ${name}`)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
    });
  }
}

/* ==========================================================================
   13. GitHub Stats Theme Sync & Graceful Offline Fallback
   ========================================================================== */
function syncGitHubCardTheme(theme) {
  const isDark = theme === 'dark';
  const titleColor = isDark ? '34d399' : '059669';
  const textColor = isDark ? 'a4aec0' : '4a4d54';
  const iconColor = isDark ? '38bdf8' : '0284c7';

  const langImg = document.getElementById('ghLangImg');
  const statsImg = document.getElementById('ghStatsImg');

  if (langImg) {
    langImg.src = `https://github-readme-stats.vercel.app/api/top-langs/?username=Doni354&langs_count=6&theme=transparent&title_color=${titleColor}&text_color=${textColor}&hide_border=true&layout=compact`;
  }
  if (statsImg) {
    statsImg.src = `https://github-readme-stats.vercel.app/api?username=Doni354&show_icons=true&theme=transparent&title_color=${titleColor}&text_color=${textColor}&icon_color=${iconColor}&hide_border=true`;
  }
}

function initGitHubCards() {
  const pairs = [
    { img: document.getElementById('ghLangImg'), wrap: document.getElementById('ghLangWrap') },
    { img: document.getElementById('ghStatsImg'), wrap: document.getElementById('ghStatsWrap') },
  ];

  pairs.forEach(({ img, wrap }) => {
    if (!img || !wrap) return;
    img.addEventListener('error', () => wrap.classList.add('is-fallback'));
    img.addEventListener('load', () => wrap.classList.remove('is-fallback'));
  });
}

/* ==========================================================================
   14. Global Keyboard Shortcuts (T for Theme Toggle)
   ========================================================================== */
function initKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (e.key === 't' || e.key === 'T') {
      const next = getEffectiveTheme() === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
      showToast(`Switched to ${next === 'dark' ? 'Dark' : 'Light'} mode (press T anytime).`);
    }
  });
}
