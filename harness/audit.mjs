// npm run audit -- <url> [more urls]
// Per host: checks robots.txt, runs the skill's page collector at 1280 and 390 (read-only: it loads, scrolls and
// presses Tab, and never clicks, types or sends), then drafts runs/<host>/<run>/findings.json and report.md from the measurements.
import path from "node:path";
import fs from "node:fs";
import { spawnSync } from "node:child_process";
import { ROOT, RUNS, AGENT, robotsAllows } from "./lib.mjs";
import { writeRun } from "./draft.mjs";

const PACE_MS = Number(process.env.UXA_PACE_MS ?? 4000); // between page loads on one host, and between hosts
const WIDTHS = [1280, 390];
const urls = process.argv.slice(2).filter((a) => !a.startsWith("--"));
if (!urls.length) {
  console.error("usage: npm run audit -- <url> [more urls]");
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
    "--widths", WIDTHS.join(","), "--out", dir, "--pace", String(PACE_MS)], { stdio: "inherit", cwd: ROOT });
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
