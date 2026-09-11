const DEFAULT_NEWS = [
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

let inMemoryNews = [...DEFAULT_NEWS];

export default function handler(req: any, res: any) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method === "GET") {
    return res.status(200).json({
      success: true,
      count: inMemoryNews.length,
      news: inMemoryNews,
    });
  }

  if (req.method === "POST") {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const { title, category, summary, content, author, imageUrl, videoUrl } = body;

    const newItem = {
      id: `news-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
      title: String(title || "").trim(),
      category: String(category || "Program Rumah Cahaya").trim(),
      date: new Date().toISOString().split("T")[0],
      author: String(author || "Redaksi PHSI Foundation").trim(),
      summary: String(summary || "").trim(),
      content: String(content || "").trim(),
      imageUrl: imageUrl ? String(imageUrl).trim() : undefined,
      videoUrl: videoUrl ? String(videoUrl).trim() : undefined,
      featured: false,
    };

    inMemoryNews.unshift(newItem);

    return res.status(201).json({
      success: true,
      message: "Berita & tautan video berhasil dipublikasikan.",
      news: newItem,
    });
  }

  return res.status(405).json({ success: false, message: "Method not allowed" });
}
