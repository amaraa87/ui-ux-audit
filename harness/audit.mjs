// npm run audit -- <url> [more urls] [--widths 1280,768,390] [--discover 5] [--press <selector>]
// Per host: checks robots.txt, runs the skill's page collector at 1280 and 390 (read-only: it loads, scrolls and
// presses Tab, and clicks only the control named with --press), then drafts runs/<host>/<run>/findings.json and report.md from the measurements.
// --widths sets other viewport widths. --discover N adds up to N more pages of each site, taken from the links
// on the first page given for it (see pickLinks): a sample of the site, not a crawl. --press is handed to the
// collector: it clicks the named control once per page before measuring (see audit-pages.mjs).
import path from "node:path";
import fs from "node:fs";
import { spawnSync } from "node:child_process";
import { ROOT, RUNS, AGENT, robotsAllows, pickLinks } from "./lib.mjs";
import { writeRun } from "./draft.mjs";

const PACE_MS = Number(process.env.UXA_PACE_MS ?? 4000); // between page loads on one host, and between hosts
const VALUED = ["--widths", "--discover", "--press"];
const option = (name, fallback) => (process.argv.includes(name) ? process.argv[process.argv.indexOf(name) + 1] : fallback);
// An option that is given needs a value of its own: not the end of the line, not the next option.
const bare = VALUED.some((name) => process.argv.includes(name) && !(option(name) && !option(name).startsWith("--")));
const WIDTHS = String(option("--widths", "1280,390")).split(",").map(Number);
const DISCOVER = Number(option("--discover", 0));
const urls = process.argv.slice(2).filter((a, i, all) => !a.startsWith("--") && !VALUED.includes(all[i - 1]));
if (!urls.length || bare || WIDTHS.some((w) => !(w >= 240 && w <= 3840)) || !(Number.isInteger(DISCOVER) && DISCOVER >= 0 && DISCOVER <= 20)) {
  console.error("usage: npm run audit -- <url> [more urls] [--widths 1280,768,390] [--discover 5 (20 at most)] [--press <selector>]");
  process.exit(2);
}

async function robots(origin) {
  try {
    const res = await fetch(origin + "/robots.txt", { headers: { "user-agent": AGENT }, signal: AbortSignal.timeout(15000) });
    if (res.status >= 500) return null; // unreachable robots.txt: treat as "do not crawl"
    return res.ok ? await res.text() : "";
  } catch {
    return null;
  }
}

const byHost = new Map();
for (const u of urls) {
  const url = new URL(/^https?:\/\//.test(u) ? u : "https://" + u);
  if (!byHost.has(url.host)) byHost.set(url.host, { origin: url.origin, paths: [] });
  byHost.get(url.host).paths.push(url.pathname + url.search);
}

// Each audit gets its own folder, runs/<host>/<YYYY-MM-DD>-<HHMM> in local time: earlier runs, their marks and
// their judgement findings are never overwritten. A second run in the same minute adds the seconds.
const now = new Date();
const date = now.toLocaleDateString("sv");
const stamp = now.toLocaleTimeString("sv").replace(/:/g, "");
let first = true, failed = 0;
for (const [host, { origin, paths }] of byHost) {
  if (!first) await new Promise((r) => setTimeout(r, PACE_MS));
  first = false;
  const txt = await robots(origin);
  if (DISCOVER) {
    // When nothing is added, say why: a page that could not be read is not a page without links.
    const may = txt !== null && robotsAllows(txt, paths[0]);
    const page = !may ? { why: txt === null ? "robots.txt could not be read" : "robots.txt does not allow reading it" }
      : await fetch(origin + paths[0], { headers: { "user-agent": AGENT }, signal: AbortSignal.timeout(20000) }).then(
        // Links on a page that redirected to another host belong to that host, and to its robots.txt.
        async (r) => (!r.ok ? { why: `it answered ${r.status}` } : new URL(r.url).host !== host ? { why: "it redirected to another site" }
          : !/html/i.test(r.headers.get("content-type") || "") ? { why: "it is not an HTML page" } : { url: r.url, html: await r.text() }))
        // A failure to connect, or while the page is read, is a bare "fetch failed" whose cause holds the reason
        // (DNS, TLS, a refused connection).
        .catch((e) => ({ why: `it could not be fetched (${String(e.cause?.code || e.cause?.message || e.message || e).slice(0, 80)})` }));
    const more = page.html ? pickLinks(page.html, page.url, txt, DISCOVER, paths) : [];
    console.log(`${host}: ${more.length ? `added ${more.join(", ")}` : `no pages added from ${paths[0]}: ${page.why || "no more pages found in its links"}`}`);
    paths.push(...more);
    if (may) await new Promise((r) => setTimeout(r, PACE_MS));
  }
  const allowed = txt === null ? [] : paths.filter((p) => robotsAllows(txt, p));
  const skipped = paths.filter((p) => !allowed.includes(p)).map((p) => ({
    url: origin + p, reason: txt === null ? "robots.txt unreachable" : "disallowed by robots.txt",
  }));
  for (const { url, reason } of skipped) console.error(`skip ${url}: ${reason}`);
  if (!allowed.length) { failed++; continue; }

  // Claim a new folder atomically (non-recursive mkdir fails on an existing one), so this process only ever
  // writes to, and on failure removes, a folder it created itself.
  fs.mkdirSync(path.join(RUNS, host), { recursive: true });
  let dir;
  for (const name of [`${date}-${stamp.slice(0, 4)}`, `${date}-${stamp}`, ...Array.from({ length: 50 }, (_, i) => `${date}-${stamp}-${i + 2}`)]) {
    try { fs.mkdirSync(path.join(RUNS, host, name)); dir = path.join(RUNS, host, name); break; } catch (e) { if (e.code !== "EEXIST") throw e; }
  }
  if (!dir) throw new Error(`no free run folder under ${path.join(RUNS, host)}`);
  const r = spawnSync(process.execPath, [path.join(ROOT, "skill/scripts/audit-pages.mjs"), "--base", origin, "--paths-json", JSON.stringify(allowed),
    "--widths", WIDTHS.join(","), "--out", dir, "--pace", String(PACE_MS), ...(option("--press") ? ["--press", option("--press")] : [])], { stdio: "inherit", cwd: ROOT });
  // A failed collector leaves a half-made folder of this run only (it is always new): remove it.
  if (r.status !== 0) { console.error(`collector failed for ${host}`); fs.rmSync(dir, { recursive: true, force: true }); failed++; continue; }

  const { ok, pages, measured, kept } = writeRun(dir, { site: host, origin, date, widths: WIDTHS, skipped });
  for (const p of pages) {
    for (const c of p.captures.filter((capture) => capture.state !== "captured")) {
      console.error(`not captured ${p.url} at ${c.width} px: ${c.status ?? c.state}`);
    }
  }
  console.log(`${path.relative(ROOT, dir)}: ${measured} measured findings${kept ? `, ${kept} judgement kept` : ""}`);
  if (!ok.length) failed++;
}
process.exit(failed ? 1 : 0);
