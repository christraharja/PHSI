import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL =
  process.env.SUPABASE_URL || "https://wkckumdsdgmjczkypaqg.supabase.co";
const SUPABASE_ANON_KEY =
  process.env.SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndrY2t1bWRzZGdtamN6a3lwYXFnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODgxMTg3NDQsImV4cCI6MjEwMzY5NDc0NH0.uPFfZ5kk-LZLBl_JdOT7nn9bT1qFdkh6HxR2DPiV7H4";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

interface Nomination {
  id: string;
  submitterName: string;
  submitterEmail: string;
  submitterPhone: string;
  submitterCity: string;
  heroName: string;
  heroCategory: string;
  heroCity: string;
  heroStory: string;
  supportingLinks?: string;
  createdAt: string;
  status: "submitted" | "under_review" | "verified";
  referenceCode: string;
}

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Ensure data directory exists
const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "nominations.json");

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    const initialNominations: Nomination[] = [
      {
        id: "nom-001",
        submitterName: "Rudi Hartono",
        submitterEmail: "rudi.hartono@example.com",
        submitterPhone: "+62 812-3456-7890",
        submitterCity: "Yogyakarta",
        heroName: "Pak Guru Suwandi (72 Th)",
        heroCategory: "Guru Honorer & Perintis Literasi 3T",
        heroCity: "Gunungkidul, D.I. Yogyakarta",
        heroStory: "Telah mengabdi selama 43 tahun mengajar anak-anak di pelosok perbukitan tanpa gaji tetap, menempuh jalan setapak 12 km setiap hari dengan sepeda tua.",
        supportingLinks: "https://example.com/kisah-pak-suwandi",
        createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
        status: "verified",
        referenceCode: "PHSI-2026-0801",
      },
      {
        id: "nom-002",
        submitterName: "Siti Rahmawati",
        submitterEmail: "siti.rahma@example.com",
        submitterPhone: "+62 856-7890-1234",
        submitterCity: "Bandung",
        heroName: "Ibu Maryati (68 Th)",
        heroCategory: "Keluarga Pejuang & Relawan Kemanusiaan",
        heroCity: "Cianjur, Jawa Barat",
        heroStory: "Janda veteran pejuang kemerdekaan yang mendedikasikan hidupnya mendirikan dapur umum dan posko pertolongan bencana secara mandiri di rumah kayunya yang kini lapuk.",
        supportingLinks: "",
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
        status: "verified",
        referenceCode: "PHSI-2026-0802",
      },
      {
        id: "nom-003",
        submitterName: "Hendro Wibowo",
        submitterEmail: "hendro.w@example.com",
        submitterPhone: "+62 821-4567-8901",
        submitterCity: "Surabaya",
        heroName: "Mbah Suroso (75 Th)",
        heroCategory: "Pekerja Lingkungan & Penjaga Mata Air",
        heroCity: "Mojokerto, Jawa Timur",
        heroStory: "Menanam lebih dari 15.000 pohon secara mandiri selama 35 tahun demi menyelamatkan sumber mata air desa dari kekeringan ekstrem.",
        supportingLinks: "",
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        status: "under_review",
        referenceCode: "PHSI-2026-0803",
      },
    ];
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialNominations, null, 2), "utf-8");
  }
}

function getNominations(): Nomination[] {
  ensureDataFile();
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(raw);
  } catch (e) {
    console.error("Error reading nominations:", e);
    return [];
  }
}

function saveNominations(nominations: Nomination[]) {
  ensureDataFile();
  fs.writeFileSync(DATA_FILE, JSON.stringify(nominations, null, 2), "utf-8");
}

// News data structure & management
const NEWS_FILE = path.join(DATA_DIR, "news.json");

// Assigned Admin Credentials
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin_phsi";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "PHSI#Admin2026!7xK";
const ADMIN_AUTH_TOKEN = "phsi_auth_sec_88491028";

interface ServerNewsItem {
  id: string;
  title: string;
  category: string;
  date: string;
  author: string;
  summary: string;
  content: string;
  imageUrl?: string;
  videoUrl?: string;
  featured?: boolean;
}

function ensureNewsFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(NEWS_FILE)) {
    const initialNews: ServerNewsItem[] = [
      {
        id: "news-001",
        title: "Peluncuran Inisiatif 30 Unit Rumah Cahaya Perdana untuk Guru Honorer & Pejuang Sosial",
        category: "Program Rumah Cahaya",
        date: "2026-08-25",
        author: "Humas PHSI Foundation",
        summary: "Yayasan PHSI resmi memulai konstruksi dan seleksi tahap 1 program Rumah Cahaya senilai total Rp 9 Miliar untuk pahlawan tanpa tanda jasa.",
        content: "Yayasan Pahlawan Harapan Sejahtera Indonesiaemas (PHSI Foundation) meresmikan alokasi 30 unit hunian mandiri bermartabat 'Rumah Cahaya' (Noor House Project) dengan nilai per unit Rp 300 Juta. Program ini diprioritaskan bagi guru pejuang literasi, relawan kemanusiaan, serta veteran masyarakat yang telah berkorban demi nusa dan bangsa tanpa pamrih. Seluruh proses penyerahan dilakukan secara cuma-cuma tanpa beban cicilan.",
        imageUrl: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
        videoUrl: "https://www.youtube.com/watch?v=ScMzIvxBSi4",
        featured: true,
      },
      {
        id: "news-002",
        title: "Dewan Pembina Hashim Djojohadikusumo: Komitmen Percepatan 3 Juta Rumah Layak",
        category: "Siaran Pers",
        date: "2026-08-18",
        author: "Sekretariat PHSI",
        summary: "Mendukung target nasional pengentasan kemiskinan dan penyediaan perumahan terintegrasi menuju visi Indonesia Emas 2045.",
        content: "Dalam arahannya di kantor sekretariat Treasury Tower SCBD, Bapak Hashim S. Djojohadikusumo menekankan bahwa inisiatif Rumah Cahaya oleh PHSI Foundation adalah manifestasi gotong royong konkrit sektor filantropi swasta untuk bersinergi dengan visi pemerintah dalam menyediakan 3 juta rumah layak huni bagi keluarga pra-sejahtera di seluruh pelosok Indonesia.",
        imageUrl: "https://images.unsplash.com/photo-1541888946425-d0fbb186c5f7?auto=format&fit=crop&w=1200&q=80",
        videoUrl: "https://www.youtube.com/watch?v=qR1Z1z0LrqY",
        featured: false,
      },
      {
        id: "news-003",
        title: "Sofia Koswara: Transparansi dan Audit Independen dalam Penyaluran Rumah Cahaya",
        category: "Kemanusiaan",
        date: "2026-08-10",
        author: "Redaksi PHSI",
        summary: "Setiap calon penerima manfaat diverifikasi secara multi-lapis oleh tim penilai independen untuk memastikan ketepatan sasaran.",
        content: "Ketua Dewan Pengurus Yayasan PHSI, Ibu Sofia Koswara, menegaskan prinsip transparansi mutlak. Tim verifikator lapangan akan meninjau langsung kelayakan rumah, riwayat pengabdian pahlawan, serta legalitas tanah agar bantuan rumah permanen dapat dinikmati seumur hidup oleh para pahlawan dan keluarganya secara aman dan bermartabat.",
        imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
        videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        featured: false,
      },
    ];
    fs.writeFileSync(NEWS_FILE, JSON.stringify(initialNews, null, 2), "utf-8");
  }
}

function getNewsList(): ServerNewsItem[] {
  ensureNewsFile();
  try {
    const raw = fs.readFileSync(NEWS_FILE, "utf-8");
    return JSON.parse(raw);
  } catch (e) {
    console.error("Error reading news file:", e);
    return [];
  }
}

function saveNewsList(news: ServerNewsItem[]) {
  ensureNewsFile();
  fs.writeFileSync(NEWS_FILE, JSON.stringify(news, null, 2), "utf-8");
}

// Middleware to verify Admin token
function checkAdminAuth(req: express.Request, res: express.Response, next: express.NextFunction) {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.startsWith("Bearer ") ? authHeader.substring(7) : (req.headers["x-admin-token"] as string);

  if (token === ADMIN_AUTH_TOKEN) {
    return next();
  }
  return res.status(401).json({
    success: false,
    message: "Akses ditolak: Anda harus login sebagai admin untuk mengunggah atau mengelola berita.",
  });
}

// Admin Login Route
app.post("/api/admin/login", (req, res) => {
  const { username, password } = req.body || {};
  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    return res.json({
      success: true,
      message: "Login berhasil sebagai Administrator PHSI Foundation.",
      token: ADMIN_AUTH_TOKEN,
      user: {
        username: ADMIN_USERNAME,
        role: "Administrator Redaksi PHSI",
      },
    });
  }
  return res.status(401).json({
    success: false,
    message: "Username atau password admin salah.",
  });
});

// Admin Auth Status Check
app.get("/api/admin/verify", (req, res) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.startsWith("Bearer ") ? authHeader.substring(7) : (req.headers["x-admin-token"] as string);

  if (token === ADMIN_AUTH_TOKEN) {
    return res.json({
      success: true,
      authenticated: true,
      user: {
        username: ADMIN_USERNAME,
        role: "Administrator Redaksi PHSI",
      },
    });
  }
  return res.json({
    success: false,
    authenticated: false,
  });
});

// Public: Get all news articles
app.get("/api/news", (_req, res) => {
  const list = getNewsList();
  res.json({
    success: true,
    count: list.length,
    news: list,
  });
});

// Protected: Post new news article with external video link
app.post("/api/news", checkAdminAuth, (req, res) => {
  try {
    const { title, category, summary, content, author, imageUrl, videoUrl, featured } = req.body || {};

    if (!title || !content || !summary) {
      return res.status(400).json({
        success: false,
        message: "Harap isi Judul, Ringkasan, dan Konten Berita.",
      });
    }

    const currentList = getNewsList();
    const newItem: ServerNewsItem = {
      id: `news-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
      title: String(title).trim(),
      category: String(category || "Kabar PHSI").trim(),
      date: new Date().toISOString().split("T")[0],
      author: String(author || "Redaksi PHSI Foundation").trim(),
      summary: String(summary).trim(),
      content: String(content).trim(),
      imageUrl: imageUrl ? String(imageUrl).trim() : undefined,
      videoUrl: videoUrl ? String(videoUrl).trim() : undefined,
      featured: Boolean(featured),
    };

    currentList.unshift(newItem);
    saveNewsList(currentList);

    return res.status(201).json({
      success: true,
      message: "Berita & tautan video berhasil dipublikasikan.",
      news: newItem,
    });
  } catch (err) {
    console.error("Error creating news post:", err);
    return res.status(500).json({
      success: false,
      message: "Terjadi kesalahan internal saat menyimpan berita.",
    });
  }
});

// Protected: Delete news article
app.delete("/api/news/:id", checkAdminAuth, (req, res) => {
  const { id } = req.params;
  const currentList = getNewsList();
  const filtered = currentList.filter((item) => item.id !== id);

  if (filtered.length === currentList.length) {
    return res.status(404).json({
      success: false,
      message: "Berita tidak ditemukan.",
    });
  }

  saveNewsList(filtered);
  return res.json({
    success: true,
    message: "Berita berhasil dihapus.",
  });
});

// API Routes
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    foundation: "PHSI Foundation (Pahlawan Harapan Sejahtera Indonesiaemas)",
    project: "Rumah Cahaya (Noor House Project)",
    timestamp: new Date().toISOString(),
  });
});

// Get Nominations (Anonymized for privacy protection)
app.get("/api/nominations", async (_req, res) => {
  try {
    // Try fetching from Supabase table first
    const { data: dbNominations, error: dbError } = await supabase
      .from("nominations")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(30);

    if (!dbError && dbNominations && dbNominations.length > 0) {
      const safeList = dbNominations.map((item: any) => ({
        id: item.id,
        referenceCode: item.reference_code,
        heroName: item.hero_name,
        heroCategory: item.hero_category,
        heroCity: item.hero_city,
        heroStory:
          item.hero_story.slice(0, 180) +
          (item.hero_story.length > 180 ? "..." : ""),
        submitterCity: item.submitter_city,
        createdAt: item.created_at,
        status: item.status || "submitted",
      }));
      return res.json({
        success: true,
        count: safeList.length,
        source: "supabase",
        nominations: safeList,
      });
    }
  } catch (e) {
    console.warn("Supabase fetch error, falling back to local storage:", e);
  }

  // Fallback to local files
  const all = getNominations();
  const safeList = all.map((item) => ({
    id: item.id,
    referenceCode: item.referenceCode,
    heroName: item.heroName,
    heroCategory: item.heroCategory,
    heroCity: item.heroCity,
    heroStory:
      item.heroStory.slice(0, 180) +
      (item.heroStory.length > 180 ? "..." : ""),
    submitterCity: item.submitterCity,
    createdAt: item.createdAt,
    status: item.status,
  }));
  res.json({
    success: true,
    count: safeList.length,
    source: "local",
    nominations: safeList,
  });
});

// Submit Nomination (Secure Storage to Supabase)
app.post("/api/nominate", async (req, res) => {
  try {
    const {
      submitterName,
      submitterEmail,
      submitterPhone,
      submitterCity,
      heroName,
      heroCategory,
      heroCity,
      heroStory,
      supportingLinks,
    } = req.body;

    if (!submitterName || !submitterEmail || !submitterPhone || !submitterCity) {
      return res.status(400).json({
        success: false,
        message:
          "Data pengusul tidak lengkap. Harap lengkapi Nama, Email, Nomor Telepon, dan Kota Asal.",
      });
    }

    if (!heroName || !heroCategory || !heroStory) {
      return res.status(400).json({
        success: false,
        message:
          "Data calon pahlawan tidak lengkap. Harap lengkapi Nama Pahlawan, Kategori, dan Kisah Pengabdian.",
      });
    }

    const nominations = getNominations();
    const sequence = String(nominations.length + 1).padStart(4, "0");
    const referenceCode = `PHSI-2026-${sequence}`;

    const newNomination: Nomination = {
      id: `nom-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      submitterName: String(submitterName).trim(),
      submitterEmail: String(submitterEmail).trim().toLowerCase(),
      submitterPhone: String(submitterPhone).trim(),
      submitterCity: String(submitterCity).trim(),
      heroName: String(heroName).trim(),
      heroCategory: String(heroCategory).trim(),
      heroCity: String(heroCity || submitterCity).trim(),
      heroStory: String(heroStory).trim(),
      supportingLinks: supportingLinks ? String(supportingLinks).trim() : "",
      createdAt: new Date().toISOString(),
      status: "submitted",
      referenceCode,
    };

    // Save to Supabase
    try {
      const { data: dbData, error: dbError } = await supabase
        .from("nominations")
        .insert([
          {
            reference_code: referenceCode,
            submitter_name: newNomination.submitterName,
            submitter_email: newNomination.submitterEmail,
            submitter_phone: newNomination.submitterPhone,
            submitter_city: newNomination.submitterCity,
            hero_name: newNomination.heroName,
            hero_category: newNomination.heroCategory,
            hero_city: newNomination.heroCity,
            hero_story: newNomination.heroStory,
            supporting_links: newNomination.supportingLinks,
            status: "pending",
          },
        ])
        .select();

      if (dbError) {
        console.error("Supabase insert warning:", dbError.message);
      } else {
        console.log("Successfully stored nomination in Supabase:", dbData);
      }
    } catch (dbEx) {
      console.warn("Supabase network error, fallback saved locally:", dbEx);
    }

    // Also keep local fallback record
    nominations.unshift(newNomination);
    saveNominations(nominations);

    return res.status(201).json({
      success: true,
      message:
        "Nominasi Pahlawan Harapan Sejahtera Indonesiaemas berhasil dikirim dan tersimpan di database.",
      referenceCode,
      nominationId: newNomination.id,
      timestamp: newNomination.createdAt,
    });
  } catch (error) {
    console.error("Error saving nomination:", error);
    return res.status(500).json({
      success: false,
      message: "Terjadi kesalahan saat memproses data nominasi.",
    });
  }
});

// Foundation Info Stats Endpoint
app.get("/api/foundation-info", (_req, res) => {
  res.json({
    officialName: "PHSI FOUNDATION (Pahlawan Harapan Sejahtera Indonesiaemas)",
    project: "Rumah Cahaya (Noor House Project)",
    deed: "Deed of Establishment No. 14 on June 20, 2024",
    notary: "Harra Meltuani Lubis",
    location: "Jakarta, Indonesia",
    aims: "Social, Humanitarian, & Educational",
    keyValuations: {
      houseValueIDR: 300_000_000,
      batch1Count: 30,
      batch1TotalIDR: 9_000_000_000,
      targetPresidentHousing: "3 Million Houses for Indonesia",
    },
    leadership: [
      {
        name: "Sofia Koswara",
        role: "Founder & Chairwoman",
        email: "sofiakoswara@gmail.com",
        phone: "+62 811 838 178",
      },
      {
        name: "Hashim S. Djojohadikusumo",
        role: "Founder & Patron of the Board",
        phone: "+62 21-5020 0550",
      },
      {
        name: "Iskandar Purnomohadi",
        role: "Co-Founder & Secretary General",
        email: "iskandar.purnomohadi@gmail.com",
        phone: "+62 811 995 2020",
      },
    ],
    domains: {
      primary: "https://phsifoundation.org",
      defensive: [
        "https://phsifoundation.id",
        "https://phsifoundation.co.id",
        "https://phsifoundation.com",
      ],
    },
    socialMedia: {
      handle: "@phsifoundation",
      instagram: "https://www.instagram.com/phsifoundation",
      youtube: "https://www.youtube.com/@phsifoundation",
      tiktok: "https://www.tiktok.com/@phsifoundation",
      facebook: "https://www.facebook.com/phsifoundation",
      threads: "https://www.threads.com/@phsifoundation",
    },
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[PHSI Server] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
