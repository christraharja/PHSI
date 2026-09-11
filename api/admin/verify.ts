export default function handler(req: any, res: any) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.startsWith("Bearer ") ? authHeader.substring(7) : req.headers["x-admin-token"];

  if (token === "phsi_auth_sec_88491028") {
    return res.status(200).json({
      success: true,
      authenticated: true,
      user: {
        username: "admin_phsi",
        role: "Administrator Redaksi PHSI",
      },
    });
  }

  return res.status(200).json({
    success: false,
    authenticated: false,
  });
}
