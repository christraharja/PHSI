export default function handler(req: any, res: any) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method not allowed" });
  }

  const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
  const { username, password } = body;
  const user = String(username || "").trim().toLowerCase();
  const pass = String(password || "").trim();

  if (
    (user === "admin_phsi" || user === "admin") &&
    (pass === "PHSI#Admin2026!7xK" || pass === "PHSI#Admin2026")
  ) {
    return res.status(200).json({
      success: true,
      message: "Login berhasil sebagai Administrator PHSI Foundation.",
      token: "phsi_auth_sec_88491028",
      user: {
        username: "admin_phsi",
        role: "Administrator Redaksi PHSI",
      },
    });
  }

  return res.status(401).json({
    success: false,
    message: "Username atau password admin salah.",
  });
}
