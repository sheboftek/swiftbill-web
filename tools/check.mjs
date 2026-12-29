// Checks the finished site in out/: links, pictures, titles, structured data.
import fs from "node:fs"; import path from "node:path";
const O = "out", bad = [], pages = []; const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith(".html") && !e.name.startsWith("_") && !e.name.startsWith("google") && pages.push(path.join(d, e.name))); walk(O);
const has = (u) => { const p = path.join(O, decodeURIComponent(u.split(/[?#]/)[0])); return fs.existsSync(p) && (fs.statSync(p).isFile() || fs.existsSync(path.join(p, "index.html"))); }, seen = { t: {}, d: {} }, inl = {};
for (const f of pages) {
  const h = fs.readFileSync(f, "utf8"), n = f.slice(O.length), no = /name="robots" content="noindex"/.test(h) || /http-equiv="refresh"/.test(h), say = (m) => bad.push(`${n}: ${m}`);
  for (const [, u] of h.matchAll(/(?:href|src)="(\/[^"]*)"/g)) { if (!has(u)) say(`missing ${u}`); if (u.endsWith("/")) inl[u] = (inl[u] || 0) + 1; }
  for (const [, l] of h.matchAll(/srcset="([^"]+)"/g)) l.split(",").forEach((x) => has(x.trim().split(" ")[0]) || say(`missing ${x}`));
  for (const [, u] of h.matchAll(/href="#([^"]+)"/g)) if (!h.includes(`id="${u}"`)) say(`no target #${u}`);
  for (const [t] of h.matchAll(/<img [^>]*>/g)) { if (!/ alt=/.test(t)) say("picture without alt"); if (!/ width=/.test(t)) say("picture without size " + t.slice(0, 80)); }
  if (/http-equiv="refresh"/.test(h)) continue;
  if ((h.match(/<h1[ >]/g) || []).length !== 1) say(`${(h.match(/<h1[ >]/g) || []).length} h1`); if (/\{\{|\[\[|undefined|PLACEHOLDER|NaN/.test(h.replace(/<script[\s\S]*?<\/script>/g, ""))) say("leftover text");
  const ids = [...h.matchAll(/ id="([^"]+)"/g)].map((x) => x[1]); if (new Set(ids).size !== ids.length) say("double id " + ids.filter((x, i) => ids.indexOf(x) !== i));
  const t = h.match(/<title>(.*?)<\/title>/)[1], d = h.match(/name="description" content="(.*?)"/)[1]; for (const s of h.matchAll(/ld\+json">([\s\S]*?)<\/script>/g)) try { JSON.parse(s[1]); } catch { say("bad structured data"); }
  if (no) continue; if (t.length > 72) say(`title ${t.length}`); if (d.length < 90 || d.length > 175) say(`description ${d.length}`); if (seen.t[t]) say("same title as " + seen.t[t]); if (seen.d[d]) say("same description as " + seen.d[d]); seen.t[t] = seen.d[d] = n; if (!h.includes(`rel="canonical"`)) say("no canonical");
}
const sm = [...fs.readFileSync(O + "/sitemap.xml", "utf8").matchAll(/<loc>https?:\/\/[^/]+([^<]*)</g)].map((x) => x[1]); sm.forEach((u) => has(u) || bad.push("sitemap " + u));
const few = sm.filter((u) => (inl[u] || 0) < 3); console.log(pages.length, "pages,", sm.length, "in the sitemap, problems:", bad.length); bad.forEach((b) => console.log("  ", b)); if (few.length) console.log("few links to:", few.join(" ")); process.exit(bad.length ? 1 : 0);
