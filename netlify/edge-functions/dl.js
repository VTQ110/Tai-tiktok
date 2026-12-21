// Tải file từ CDN TikTok rồi chuyển thẳng về điện thoại, kèm tên file để trình duyệt lưu lại
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36";
const ALLOWED = [
  /(^|\.)tikwm\.com$/, /(^|\.)tiktokcdn(-[a-z]+)?\.com$/, /(^|\.)tiktokv\.(com|us)$/, /(^|\.)tiktok\.com$/,
  /(^|\.)ttwstatic\.com$/, /(^|\.)muscdn\.com$/, /(^|\.)byteoversea\.com$/, /(^|\.)ibytedtos\.com$/, /(^|\.)ibyteimg\.com$/,
];
const TYPES = { mp4: "video/mp4", mp3: "audio/mpeg", jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp" };
const ok = (s) => { try { const u = new URL(s); return /^https?:$/.test(u.protocol) && ALLOWED.some((re) => re.test(u.hostname)) ? u : null; } catch { return null; } };
const clean = (s) => String(s || "tiktok").replace(/[\\/:*?"<>|#%&{}$!'@+`=\n\r\t]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80) || "tiktok";

export default async (req) => {
  const q = new URL(req.url).searchParams;
  const ext = (q.get("ext") || "mp4").replace(/[^a-z0-9]/gi, "").slice(0, 5) || "mp4";
  const name = clean(q.get("name")) + "." + ext;
  const targets = [q.get("u"), q.get("alt")].map(ok).filter(Boolean);
  if (!targets.length) return new Response("Link tải không hợp lệ", { status: 400 });

  for (const t of targets) {
    try {
      const r = await fetch(t, { headers: { "user-agent": UA, referer: "https://www.tiktok.com/" }, redirect: "follow" });
      if (!r.ok || !r.body) continue;
      const h = new Headers({
        "content-type": TYPES[ext] || r.headers.get("content-type") || "application/octet-stream",
        "content-disposition": `attachment; filename="tiktok.${ext}"; filename*=UTF-8''${encodeURIComponent(name)}`,
        "cache-control": "no-store",
      });
      const len = r.headers.get("content-length");
      if (len) h.set("content-length", len);
      return new Response(r.body, { status: 200, headers: h });
    } catch {}
  }
  return new Response("Không tải được file, thử lại sau ít phút nhé.", { status: 502, headers: { "content-type": "text/plain; charset=utf-8" } });
};

export const config = { path: "/api/dl" };
