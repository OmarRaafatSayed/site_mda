import { writeFileSync, mkdirSync, existsSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const WP_DIR = join(ROOT, "public", "wp");
const MIRROR_DIR = join(ROOT, "public", "mirror");
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

// [remoteUrl, mirrorFile, localRoutePath]
const PAGES = [
  ["https://mdafc.com/", "index.html", "/"],
  ["https://mdafc.com/story/", "story.html", "/story"],
  ["https://mdafc.com/terms-conditions/", "terms-conditions.html", "/terms-conditions"],
  ["https://mdafc.com/privacy-policy/", "privacy-policy.html", "/privacy-policy"],
  ["https://mdafc.com/faq/", "faq.html", "/faq"],
  ["https://mdafc.com/contact-us/", "contact-us.html", "/contact-us"],
  ["https://mdafc.com/news/", "news.html", "/news"],
  ["https://mdafc.com/football-training/", "football-training.html", "/football-training"],
  ["https://mdafc.com/recovery/", "recovery.html", "/recovery"],
  ["https://mdafc.com/full-medical-team/", "full-medical-team.html", "/full-medical-team"],
  ["https://mdafc.com/personality-building/", "personality-building.html", "/personality-building"],
  ["https://mdafc.com/rex-fc-pro-program/", "rex-fc-pro-program.html", "/rex-fc-pro-program"],
  ["https://mdafc.com/equipped-transportation/", "equipped-transportation.html", "/equipped-transportation"],
  ["https://mdafc.com/academy/", "academy.html", "/academy"],
  ["https://mdafc.com/%d8%a7%d9%84%d9%85%d8%ac%d9%84%d8%a9/", "magazine.html", "/%d8%a7%d9%84%d9%85%d8%ac%d9%84%d8%a9"],
  ["https://mdafc.com/%d8%a7%d9%84%d9%81%d8%b1%d9%8a%d9%82-%d8%a7%d9%84%d8%a3%d9%88%d9%84/", "first-team.html", "/%d8%a7%d9%84%d9%81%d8%b1%d9%8a%d9%82-%d8%a7%d9%84%d8%a3%d9%88%d9%84"],
  ["https://mdafc.com/breaking-news-rex-academy-players-shine-at-the-regional-championships/", "post-breaking-news.html", "/breaking-news-rex-academy-players-shine-at-the-regional-championships"],
  ["https://mdafc.com/%d9%83%d9%84-%d9%85%d8%a7-%d8%aa%d8%ad%d8%aa%d8%a7%d8%ac-%d9%85%d8%b9%d8%b1%d9%81%d8%aa%d9%87-%d8%b9%d9%86-%d8%a3%d9%83%d8%a7%d8%af%d9%8a%d9%85%d9%8a%d8%a9-%d9%83%d8%b1%d8%a9-%d8%a7%d9%84%d9%82-2/", "post-academy-2.html", "/%d9%83%d9%84-%d9%85%d8%a7-%d8%aa%d8%ad%d8%aa%d8%a7%d8%ac-%d9%85%d8%b9%d8%b1%d9%81%d8%aa%d9%87-%d8%b9%d9%86-%d8%a3%d9%83%d8%a7%d8%af%d9%8a%d9%85%d9%8a%d8%a9-%d9%83%d8%b1%d8%a9-%d8%a7%d9%84%d9%82-2"],
  ["https://mdafc.com/%d9%83%d9%84-%d9%85%d8%a7-%d8%aa%d8%ad%d8%aa%d8%a7%d8%ac-%d9%85%d8%b9%d8%b1%d9%81%d8%aa%d9%87-%d8%b9%d9%86-%d8%a3%d9%83%d8%a7%d8%af%d9%8a%d9%85%d9%8a%d8%a9-%d9%83%d8%b1%d8%a9-%d8%a7%d9%84%d9%82-3/", "post-academy-3.html", "/%d9%83%d9%84-%d9%85%d8%a7-%d8%aa%d8%ad%d8%aa%d8%a7%d8%ac-%d9%85%d8%b9%d8%b1%d9%81%d8%aa%d9%87-%d8%b9%d9%86-%d8%a3%d9%83%d8%a7%d8%af%d9%8a%d9%85%d9%8a%d8%a9-%d9%83%d8%b1%d8%a9-%d8%a7%d9%84%d9%82-3"],
  ["https://mdafc.com/%d9%83%d9%84-%d9%85%d8%a7-%d8%aa%d8%ad%d8%aa%d8%a7%d8%ac-%d9%85%d8%b9%d8%b1%d9%81%d8%aa%d9%87-%d8%b9%d9%86-%d8%a3%d9%83%d8%a7%d8%af%d9%8a%d9%85%d9%8a%d8%a9-%d9%83%d8%b1%d8%a9-%d8%a7%d9%84%d9%82-4/", "post-academy-4.html", "/%d9%83%d9%84-%d9%85%d8%a7-%d8%aa%d8%ad%d8%aa%d8%a7%d8%ac-%d9%85%d8%b9%d8%b1%d9%81%d8%aa%d9%87-%d8%b9%d9%86-%d8%a3%d9%83%d8%a7%d8%af%d9%8a%d9%85%d9%8a%d8%a9-%d9%83%d8%b1%d8%a9-%d8%a7%d9%84%d9%82-4"],
  ["https://mdafc.com/%d9%83%d9%84-%d9%85%d8%a7-%d8%aa%d8%ad%d8%aa%d8%a7%d8%ac-%d9%85%d8%b9%d8%b1%d9%81%d8%aa%d9%87-%d8%b9%d9%86-%d8%a3%d9%83%d8%a7%d8%af%d9%8a%d9%85%d9%8a%d8%a9-%d9%83%d8%b1%d8%a9-%d8%a7%d9%84%d9%82-5/", "post-academy-5.html", "/%d9%83%d9%84-%d9%85%d8%a7-%d8%aa%d8%ad%d8%aa%d8%a7%d8%ac-%d9%85%d8%b9%d8%b1%d9%81%d8%aa%d9%87-%d8%b9%d9%86-%d8%a3%d9%83%d8%a7%d8%af%d9%8a%d9%85%d9%8a%d8%a9-%d9%83%d8%b1%d8%a9-%d8%a7%d9%84%d9%82-5"],
  ["https://mdafc.com/category/%d8%a7%d9%84%d8%a3%d8%ae%d8%a8%d8%a7%d8%b1/", "category-news.html", "/category/%d8%a7%d9%84%d8%a3%d8%ae%d8%a8%d8%a7%d8%b1"],
  ["https://mdafc.com/category/%d8%a7%d9%84%d9%85%d9%82%d8%a7%d9%84%d8%a7%d8%aa/", "category-articles.html", "/category/%d8%a7%d9%84%d9%85%d9%82%d8%a7%d9%84%d8%a7%d8%aa"],
];

const decoded = (p) => { try { return decodeURIComponent(p); } catch { return p; } };

async function fetchBuf(url) {
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "*/*" }, redirect: "follow" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const buf = Buffer.from(await res.arrayBuffer());
      return { buf, type: res.headers.get("content-type") || "" };
    } catch (e) {
      if (attempt === 4) return { err: String(e.message) };
      await new Promise(r => setTimeout(r, 1500 * attempt));
    }
  }
}

function assetPathOf(u) {
  let p;
  try { p = new URL(u, "https://mdafc.com"); } catch { return null; }
  if (p.hostname !== "mdafc.com") return null;
  if (!/^\/(wp-content|wp-includes)\//.test(p.pathname)) return null;
  return p.pathname;
}

async function download(u, seen) {
  const path = assetPathOf(u);
  if (!path || seen.has(path)) return;
  seen.add(path);
  const dest = join(WP_DIR, path);
  if (existsSync(dest)) return;
  const r = await fetchBuf("https://mdafc.com" + path);
  if (r.err) { console.log("MISS", path, r.err); return; }
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, r.buf);
  if (path.endsWith(".css")) {
    const css = r.buf.toString("utf8");
    for (const m of css.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) {
      const rel = m[1];
      if (rel.startsWith("data:")) continue;
      let abs;
      if (rel.startsWith("/")) abs = "https://mdafc.com" + rel;
      else if (/^https?:/.test(rel)) abs = rel;
      else {
        const dir = path.split("/").slice(0, -1).join("/");
        abs = "https://mdafc.com" + new URL(rel, "https://mdafc.com" + dir + "/").pathname;
      }
      await download(abs, seen);
    }
  }
}

function collectHtmlAssets(html) {
  const urls = new Set();
  for (const m of html.matchAll(/(?:src|href|poster|data-src|data-bg|data-bg-src|data-lazy-src|data-orig-file|data-large-file)=["']([^"']+)["']/g)) {
    if (!m[1].startsWith("data:")) urls.add(m[1]);
  }
  for (const m of html.matchAll(/(?:srcset|data-srcset)=["']([^"']+)["']/g)) {
    for (const cand of m[1].split(",")) { const t = cand.trim().split(/\s+/)[0]; if (t && !t.startsWith("data:")) urls.add(t); }
  }
  for (const m of html.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) {
    if (!m[1].startsWith("data:")) urls.add(m[1]);
  }
  return [...urls];
}

function rewriteHtml(html) {
  // resources: absolute or protocol-relative site asset URLs -> /wp/...
  html = html.replace(/(https?:)?\/\/mdafc\.com\/((?:wp-content|wp-includes)\b[^"'\s)(&,\\]*)/g, "/wp/$2");
  // root-relative asset references in attributes/styles
  html = html.replace(/(=["']|url\(['"]?)\/((?:wp-content|wp-includes)\/[^"'\s)(&,\\]+)/g, "$1/wp/$2");
  // internal page links -> local routes
  for (const [url, , route] of PAGES) {
    const variants = [url, url.replace(/\/$/, ""), decoded(url), decoded(url).replace(/\/$/, "")];
    for (const v of [...new Set(variants)]) {
      if (v && v !== "https://mdafc.com" && v !== "https://mdafc.com/") {
        html = html.split(v).join(route);
      }
    }
  }
  // home + english home
  html = html.replace(/href="https:\/\/mdafc\.com\/en\/"/g, 'href="/en/"');
  html = html.replace(/(["'(\s])https:\/\/mdafc\.com\/(["'?\s)])/g, "$1/$2");
  return html;
}

async function main() {
  mkdirSync(MIRROR_DIR, { recursive: true });
  const seen = new Set();
  for (const [url, file, route] of PAGES) {
    const r = await fetchBuf(url);
    if (r.err) { console.log("PAGE MISS", url, r.err); continue; }
    let html = r.buf.toString("utf8");
    for (const u of collectHtmlAssets(html)) {
      const abs = u.startsWith("/") ? "https://mdafc.com" + u : u;
      if (abs.includes("mdafc.com")) await download(abs, seen);
    }
    html = rewriteHtml(html);
    writeFileSync(join(MIRROR_DIR, file), html);
    console.log("PAGE OK", route, html.length);
  }
  // English site
  const enLinks = new Set();
  for (const [url, file, route] of [["https://mdafc.com/en/", "en-index.html", "/en"]]) {
    const r = await fetchBuf(url);
    if (r.err) { console.log("EN MISS", url, r.err); return; }
    let html = r.buf.toString("utf8");
    for (const u of collectHtmlAssets(html)) {
      const abs = u.startsWith("/") ? "https://mdafc.com" + u : u;
      if (abs.includes("mdafc.com")) await download(abs, seen);
    }
    for (const m of html.matchAll(/href="(https:\/\/mdafc\.com\/en\/[^"#?]*)"/g)) enLinks.add(m[1]);
    html = rewriteHtml(html);
    html = html.replace(/href="\/en\/"/g, 'href="/en/"');
    writeFileSync(join(MIRROR_DIR, file), html);
    console.log("PAGE OK", route, html.length);
  }
  console.log("EN links found:", [...enLinks].join(" "));
  console.log("assets:", seen.size);
}
main().catch(e => { console.error(e); process.exit(1); });
