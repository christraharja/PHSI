import { FoundationInfo, Leader, Pillar, VideoQuote } from "../types";

export const FOUNDATION_INFO: FoundationInfo = {
  name: "PHSI FOUNDATION",
  subName: "Pahlawan Harapan Sejahtera Indonesiaemas",
  deedNumber: "Akta Pendirian No. 14",
  deedDate: "20 Juni 2024 (June 20, 2024)",
  notary: "Harra Meltuani Lubis, S.H., M.Kn.",
  location: "Jakarta, Indonesia",
  address: "Treasury Tower, Lt. 16 Unit H, District 8 SCBD Lot 28, Jl. Jend. Sudirman Kav. 52-53, Kebayoran Baru, Jakarta Selatan 12190, Indonesia",
  aims: "Sosial, Kemanusiaan, & Pendidikan (Social, Humanitarian, & Educational)",
  primaryDomain: "https://phsifoundation.org",
  email: "support@phsifoundation.org",
  logoUrl: "https://res.cloudinary.com/gfklcyey/image/upload/v1788153516/1000060357.jpg",
  defensiveDomains: [
    "https://phsifoundation.id",
    "https://phsifoundation.co.id",
    "https://phsifoundation.com",
  ],
  socialMedia: {
    handle: "@phsifoundation",
    instagram: "https://www.instagram.com/phsifoundation",
    youtube: "https://www.youtube.com/@phsifoundation",
    tiktok: "https://www.tiktok.com/@phsifoundation",
    facebook: "https://www.facebook.com/phsifoundation",
    threads: "https://www.threads.com/@phsifoundation",
  },
  metrics: {
    houseCostIDR: 300_000_000, // Rp 300 Juta each
    batch1Units: 30, // 30 Houses
    batch1TotalIDR: 9_000_000_000, // Rp 9 Miliar total
    targetPresidentialHouses: "3 Juta Rumah (1 Juta Pedesaan, 1 Juta Pesisir, 1 Juta Perkotaan)",
  },
};

export const VIDEO_QUOTES: VideoQuote[] = [
  {
    id: "prabowo",
    author: "Prabowo Subianto",
    title: "Presiden Republik Indonesia",
    affiliation: "Pemerintah Republik Indonesia",
    quote: "BANGSA YANG BESAR ADALAH BANGSA YANG MENGHARGAI JASA PARA PAHLAWANNYA DAN MEMASTIKAN PENGORBANAN MEREKA TIDAK PERNAH DILUPAKAN.",
    tag: "Amanat Presiden RI",
    badgeColor: "bg-red-900 text-red-100",
  },
  {
    id: "hashim",
    author: "Hashim Djojohadikusumo",
    title: "Founder & Patron of the Board",
    affiliation: "PHSI Foundation",
    quote: "MEREKA TELAH MEMBERIKAN YANG TERBAIK UNTUK INDONESIA. KINI SAATNYA KITA MEMBERIKAN KEMBALI SESUATU YANG BERARTI BAGI MEREKA.",
    tag: "Dewan Pembina",
    badgeColor: "bg-emerald-900 text-emerald-100",
  },
  {
    id: "sofia",
    author: "Sofia Koswara",
    title: "Founder & Chairwoman",
    affiliation: "PHSI Foundation",
    quote: "RUMAH CAHAYA BUKAN SEKADAR TEMPAT TINGGAL, TETAPI SEBUAH BENTUK PENGHARGAAN BAGI MEREKA YANG TELAH BERJASA DAN BERKORBAN UNTUK INDONESIA.",
    tag: "Ketua Yayasan",
    badgeColor: "bg-amber-900 text-amber-100",
  },
  {
    id: "nixon",
    author: "Nixon L.P.",
    title: "Direktur Utama PT Bank Tabungan Negara (Persero) Tbk",
    affiliation: "Bank BTN",
    quote: "RUMAH CAHAYA ADALAH WUJUD KOMITMEN BTN UNTUK MENGHADIRKAN HUNIAN SEKALIGUS PENGHARGAAN BAGI MEREKA YANG TELAH BERJASA BAGI BANGSA.",
    tag: "Mitra Strategis Perumahan",
    badgeColor: "bg-blue-900 text-blue-100",
  },
];

export const THREE_PILLARS: Pillar[] = [
  {
    id: "housing",
    title: "HOUSING",
    titleIndonesian: "Hunian Layak & Rumah Cahaya",
    tagline: "DONATE A HOUSE — BATCH 1: 30 RUMAH SENILAI RP 9 MILIAR",
    iconName: "Home",
    accentColor: "from-emerald-800 to-teal-950",
    points: [
      "Pemberantasan dan pengentasan kemiskinan dengan menyediakan hunian layak bagi masyarakat Indonesia.",
      "Inisiatif donasi strategis mendukung program Presiden Prabowo Subianto dalam penyediaan hunian bagi masyarakat pra-sejahtera melalui Program Rumah Cahaya (Noor House Project).",
      "PHSI mendonasikan Batch Pertama sebanyak 30 Rumah senilai Rp 9 Miliar (Rp 300 Juta per unit) untuk 30 Pahlawan Rakyat Indonesia.",
    ],
  },
  {
    id: "poverty",
    title: "POVERTY",
    titleIndonesian: "Pengentasan Kemiskinan Berkelanjutan",
    tagline: "ELEVATING SOCIAL STANDARDS ACROSS INDONESIA",
    iconName: "HeartHandshake",
    accentColor: "from-red-900 to-amber-950",
    points: [
      "Berjuang meningkatkan standar hidup dan martabat sosial bagi masyarakat kurang mampu di seluruh pelosok Indonesia.",
      "Inisiatif donasi melalui berbagai instrumen terpadu: hunian layak, ketahanan pangan, air bersih, kebutuhan pokok, layanan kesehatan, dan bantuan sosial darurat.",
      "Membangun ekosistem kemandirian ekonomi keluarga penerima manfaat agar berdaya secara berkesinambungan.",
    ],
  },
  {
    id: "education",
    title: "EDUCATION",
    titleIndonesian: "Pendidikan, Pelatihan & Beasiswa",
    tagline: "EMPOWERING FUTURE GENERATIONS FOR INDONESIA EMAS 2045",
    iconName: "GraduationCap",
    accentColor: "from-amber-800 to-emerald-950",
    points: [
      "Mendobrak tingginya hambatan akses bagi masyarakat kurang mampu untuk memperoleh pendidikan gratis dan berkualitas tinggi.",
      "Inisiatif donasi melalui program beasiswa penuh (scholarships), pelatihan keterampilan kerja (vocational courses), magang profesional, dan inkubasi keahlian tanpa biaya.",
      "Mempersiapkan talenta unggul generasi muda Indonesia menyongsong visi Indonesia Emas 2045.",
    ],
  },
];

export const FOUNDING_MEMBERS: Leader[] = [
  {
    name: "Hashim S. Djojohadikusumo",
    role: "Founder & Patron of the Board",
    title: "Dewan Pembina Yayasan PHSI",
    phone: "+62 21-5020 0550",
    location: "Jakarta, Indonesia",
    bio: "Tokoh nasional dan filantropis yang berkomitmen mempercepat pengentasan kemiskinan, advokasi kemanusiaan, dan realisasi Indonesia Emas 2045.",
  },
  {
    name: "Iskandar Purnomohadi",
    role: "Co-Founder & Secretary General",
    title: "Sekretaris Jenderal Yayasan PHSI",
    email: "iskandar.purnomohadi@gmail.com",
    phone: "+62 811 995 2020",
    location: "Jakarta, Indonesia",
    bio: "Penggerak tata kelola operasional, program strategis, dan diplomasi jejaring kemitraan nasional maupun internasional.",
  },
  {
    name: "Sofia Koswara",
    role: "Founder & Chairwoman",
    title: "Ketua Dewan Pengurus Yayasan PHSI",
    email: "sofiakoswara@gmail.com",
    phone: "+62 811 838 178",
    location: "Jakarta, Indonesia",
    bio: "Pemimpin inisiatif kemanusiaan yang berfokus pada advokasi sosial dan penyediaan hunian bermartabat bagi pahlawan tanpa tanda jasa di Indonesia.",
  },
];

export const HERO_CATEGORIES = [
  { id: "guru", label: "Guru Honorer / Pejuang Pendidikan Pedalaman & 3T" },
  { id: "veteran", label: "Veteran / Keluarga Pejuang Kemerdekaan" },
  { id: "nakes", label: "Tenaga Kesehatan / Bidan Desa di Pelosok" },
  { id: "relawan", label: "Relawan Kemanusiaan & Penyelamat Bencana" },
  { id: "lingkungan", label: "Pekerja Lingkungan, Pelestari Hutan & Mata Air" },
  { id: "sosial", label: "Tokoh Penggerak Panti / Pemberdaya Sosial Difabel" },
  { id: "lainnya", label: "Kategori Pengabdian Lainnya" },
];
