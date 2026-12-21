// Tra cứu video qua tikwm từ máy chủ Netlify (tránh bị chặn theo mạng của người dùng)
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36";
const LINK = /^https?:\/\/([a-z0-9-]+\.)*tiktok\.com\/\S+$/i;
const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export default async (req) => {
  const url = (new URL(req.url).searchParams.get("url") || "").trim();
  if (!LINK.test(url)) return json({ code: -1, msg: "invalid link" }, 400);
  let last = "";
  for (let i = 0; i < 3; i++) {
    if (i) await sleep(1200 * i);
    try {
      const r = await fetch("https://www.tikwm.com/api/", {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded; charset=UTF-8", "user-agent": UA, "accept": "application/json" },
        body: new URLSearchParams({ url, hd: "1" }),
      });
      if (!r.ok) { last = "upstream " + r.status; continue; }
      const j = await r.json();
      if (j.code === 0 && j.data) return json(j);
      last = j.msg || "failed";
      if (!/limit/i.test(last)) break; // lỗi link thật thì không cần thử lại
    } catch (e) { last = "network"; }
  }
  return json({ code: -1, msg: last }, 502);
};

export const config = { path: "/api/info" };
