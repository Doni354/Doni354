export interface WallProject {
  id: string;
  name: string;
  tag: string;
  img: string;
  portrait?: boolean;
}

export const ALL_WALL_PROJECTS: WallProject[] = [
  { id: 'velinked', name: 'VeLinked', tag: 'FIKSI Gold', img: 'assets/VeLinked.png' },
  { id: 'vorce', name: 'Vorce API', tag: 'Production', img: 'assets/vorce.png' },
  { id: 'infria', name: 'INFRIA', tag: 'AI Gateway', img: 'assets/infria.png' },
  { id: 'kasir', name: 'Kasir.IDon', tag: 'Laravel POS', img: 'assets/KasirIDon.jpg' },
  { id: 'noury', name: 'Noury', tag: 'Next.js POS', img: 'assets/noury.png', portrait: true },
  { id: 'smartschool', name: 'SmartSchool', tag: '1,000+ Permits', img: 'assets/smartschool.png' },
  { id: 'wisnufarma', name: 'WisnuFarma', tag: 'Pharmacy CMS', img: 'assets/wisnufarma.png' },
  { id: 'spmb', name: 'SPMB / k6', tag: 'Load Tested', img: 'assets/spmb.png', portrait: true },
  { id: 'elecomp', name: 'PT Elecomp', tag: '25+ Sites', img: 'assets/elecomp.png' },
  { id: 'bemweb', name: 'Riset BEM', tag: '2026 Live', img: 'assets/BEM.png' },
  { id: 'piralarm', name: 'PIR Alarm', tag: 'Hardware', img: 'assets/piralarm.png' },
  { id: 'rfid', name: 'RFID Cloud', tag: 'ESP32', img: 'assets/rfid.png', portrait: true },
  { id: 'cetakkartu', name: 'ID Card Gen', tag: 'Automation', img: 'assets/cetakkartu.png' },
  { id: 'classlyai', name: 'Classly AI', tag: 'AI LMS', img: 'assets/classlyai.png' },
  { id: 'simplempg', name: 'Simple MPG', tag: 'Minimax AI', img: 'assets/simplempg.png' },
  { id: 'eppg', name: 'E-PPG', tag: 'Multi-Role', img: 'assets/EPPG.png' },
  { id: 'foodies', name: 'Foodies', tag: 'E-Commerce', img: 'assets/Foodies.png' },
];

export const STACK_ITEMS = [
  'Next.js',
  'Laravel',
  'GoLang',
  'Firebase',
  'PostgreSQL',
  'MySQL',
  'Node.js',
  'ESP32 IoT',
  'k6 Testing',
  'React',
];

