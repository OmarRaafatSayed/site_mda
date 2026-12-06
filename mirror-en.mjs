import { writeFileSync, mkdirSync, existsSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const WP_DIR = join(ROOT, "public", "wp");
const MIRROR_DIR = join(ROOT, "public", "mirror");
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const EN_PAGES = [
  ["https://mdafc.com/en/story/", "en-story.html"],
  ["https://mdafc.com/en/team/", "en-team.html"],
  ["https://mdafc.com/en/magazine/", "en-magazine.html"],
  ["https://mdafc.com/en/faq/", "en-faq.html"],
  ["https://mdafc.com/en/contact-us/", "en-contact-us.html"],
  ["https://mdafc.com/en/terms-conditions/", "en-terms-conditions.html"],
  ["https://mdafc.com/en/privacy-policy/", "en-privacy-policy.html"],
  ["https://mdafc.com/en/recovery/", "en-recovery.html"],
  ["https://mdafc.com/en/football-training/", "en-football-training.html"],
  ["https://mdafc.com/en/personality-building/", "en-personality-building.html"],
  ["https://mdafc.com/en/full-medical-team/", "en-full-medical-team.html"],
  ["https://mdafc.com/en/equipped-transportation/", "en-equipped-transportation.html"],
  ["https://mdafc.com/en/rex-fc-pro-program/", "en-rex-fc-pro-program.html"],
  ["https://mdafc.com/en/programs-football-training/", "en-programs-football-training.html"],
  ["https://mdafc.com/en/breaking-news-rex-academy-players-shine-at-the-regional-championships/", "en-post-1.html"],
  ["https://mdafc.com/en/breaking-news-rex-academy-players-shine-at-the-regional-championships-2/", "en-post-2.html"],
  ["https://mdafc.com/en/breaking-news-rex-academy-players-shine-at-the-regional-championships-3/", "en-post-3.html"],
  ["https://mdafc.com/en/breaking-news-rex-academy-players-shine-at-the-regional-championships-4/", "en-post-4.html"],
  ["https://mdafc.com/en/breaking-news-rex-academy-players-shine-at-the-regional-championships-7/", "en-post-7.html"],
];

const AR_MAP = [
  ["https://mdafc.com/%d8%a7%d9%84%d9%85%d8%ac%d9%84%d8%a9/", "/%d8%a7%d9%84%d9%85%d8%ac%d9%84%d8%a9"],
  ["https://mdafc.com/%d8%a7%d9%84%d9%81%d8%b1%d9%8a%d9%82-%d8%a7%d9%84%d8%a3%d9%88%d9%84/", "/%d8%a7%d9%84%d9%81%d8%b1%d9%8a%d9%82-%d8%a7%d9%84%d8%a3%d9%88%d9%84"],
];

async function fetchBuf(url) {
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "*/*" }, redirect: "follow" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      return { buf: Buffer.from(await res.arrayBuffer()), type: res.headers.get("content-type") || "" };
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

function rewriteEn(html) {
  // assets
  html = html.replace(/(https?:)?\/\/mdafc\.com\/((?:wp-content|wp-includes)\b[^"'\s)(&,\\]*)/g, "/wp/$2");
  html = html.replace(/(=["']|url\(['"]?)\/((?:wp-content|wp-includes)\/[^"'\s)(&,\\]+)/g, "$1/wp/$2");
  // EN page links -> local /en routes
  for (const [url] of EN_PAGES) {
    const route = "/" + url.replace("https://mdafc.com/", "").replace(/\/$/, "");
    for (const v of [...new Set([url, url.replace(/\/$/, "")])]) html = html.split(v).join(route);
  }
  // EN home
  html = html.split("https://mdafc.com/en/").join("/en/").split("https://mdafc.com/en").join("/en");
  // AR links found on EN pages
  for (const [url, route] of AR_MAP) {
    html = html.split(url).join(route);
    html = html.split(decodeURIComponent(url)).join(decodeURIComponent(route));
  }
  // plain AR site root links (language switcher to AR home)
  html = html.replace(/href="https:\/\/mdafc\.com\/(["'?#\s])/g, 'href="/$1');
  html = html.replace(/href="https:\/\/mdafc\.com\/"/g, 'href="/"');
  return html;
}

async function main() {
  mkdirSync(MIRROR_DIR, { recursive: true });
  const seen = new Set();
  for (const [url, file] of EN_PAGES) {
    const r = await fetchBuf(url);
    if (r.err) { console.log("PAGE MISS", url, r.err); continue; }
    let html = r.buf.toString("utf8");
    for (const u of collectHtmlAssets(html)) {
      const abs = u.startsWith("/") ? "https://mdafc.com" + u : u;
      if (abs.includes("mdafc.com")) await download(abs, seen);
    }
    html = rewriteEn(html);
    writeFileSync(join(MIRROR_DIR, file), html);
    console.log("PAGE OK", file, html.length);
  }
  // also re-rewrite the EN home already saved (its links to subpages)
  const homePath = join(MIRROR_DIR, "en-index.html");
  if (existsSync(homePath)) {
    let html = readFileSync(homePath, "utf8");
    for (const [url] of EN_PAGES) {
      const route = "/" + url.replace("https://mdafc.com/", "").replace(/\/$/, "");
      for (const v of [...new Set([url, url.replace(/\/$/, "")])]) html = html.split(v).join(route);
    }
    writeFileSync(homePath, html);
    console.log("EN home links rewritten");
  }
  console.log("assets:", seen.size);
}
main().catch(e => { console.error(e); process.exit(1); });
