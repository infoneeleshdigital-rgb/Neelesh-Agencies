// Vercel Serverless Function: /api/share?id=FIRESTORE_DOCUMENT_ID
// Returns server-rendered Open Graph metadata for WhatsApp/Facebook crawlers.
const PROJECT_ID = "neelesh-agencies";

function esc(value = "") {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[ch]);
}
function field(fields, key) {
  const v = fields && fields[key];
  if (!v) return "";
  return v.stringValue ?? v.integerValue ?? v.doubleValue ?? v.booleanValue ?? "";
}
function absoluteImage(value, origin) {
  if (!value) return "";
  try {
    const u = new URL(value, origin);
    return (u.protocol === "https:" || u.protocol === "http:") ? u.href : "";
  } catch (_) { return ""; }
}
module.exports = async (req, res) => {
  const id = String(req.query.id || "").trim();
  if (!id || !/^[A-Za-z0-9_-]{5,150}$/.test(id)) {
    res.status(400).send("Invalid post ID");
    return;
  }
  const origin = `https://${req.headers.host || "www.neeleshagencies.in"}`;
  const postUrl = `${origin}/share/${encodeURIComponent(id)}`;
  const postPage = `${origin}/updates?post=${encodeURIComponent(id)}`;

  try {
    const endpoint = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/posts/${encodeURIComponent(id)}`;
    const response = await fetch(endpoint, { headers: { "Accept": "application/json" } });
    if (!response.ok) {
      res.setHeader("Cache-Control", "no-store");
      res.status(response.status === 404 ? 404 : 502).send("Post not found or not publicly readable");
      return;
    }
    const doc = await response.json();
    const f = doc.fields || {};
    if (field(f, "status") !== "published") {
      res.setHeader("Cache-Control", "no-store");
      res.status(404).send("Published post not found");
      return;
    }
    const title = field(f, "title") || "Neelesh Agencies Update";
    const description = field(f, "summary") || "Latest updates from Neelesh Agencies.";
    const image = absoluteImage(field(f, "imageUrl"), origin);
    const type = field(f, "type") || "article";

    const ogImage = image ? `<meta property="og:image" content="${esc(image)}">
<meta property="og:image:secure_url" content="${esc(image)}">
<meta property="og:image:alt" content="${esc(title)}">
<meta name="twitter:image" content="${esc(image)}">` : "";
    const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} | Neelesh Agencies</title>
<meta name="description" content="${esc(description)}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Neelesh Agencies">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(postUrl)}">
${ogImage}
<meta name="twitter:card" content="${image ? "summary_large_image" : "summary"}">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<link rel="canonical" href="${esc(postUrl)}">
<meta http-equiv="refresh" content="1;url=${esc(postPage)}">
</head><body>
<main style="font-family:Arial,sans-serif;max-width:760px;margin:40px auto;padding:20px">
${image ? `<img src="${esc(image)}" alt="${esc(title)}" style="display:block;width:100%;height:auto;border-radius:12px;margin-bottom:20px">` : ""}
<h1>${esc(title)}</h1><p>${esc(description)}</p>
<p><a href="${esc(postPage)}">Open this post on Neelesh Agencies</a></p>
</main>
<script>setTimeout(function(){location.replace(${json.dumps(postPage)});},700);</script>
</body></html>`;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=600");
    res.status(200).send(html);
  } catch (error) {
    console.error("Share preview error:", error);
    res.status(500).send("Unable to load this post preview");
  }
};
