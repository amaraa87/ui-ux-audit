// npm run audit -- <url> [more urls]
// Per host: checks robots.txt, runs the skill's page collector at 1280 and 390 (read-only: it never clicks, types
// or sends), then drafts runs/<host>/<date>/findings.json and report.md from the measurements.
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

const date = new Date().toLocaleDateString("sv"); // YYYY-MM-DD, local time
let first = true, failed = 0;
for (const [host, { origin, paths }] of byHost) {
  if (!first) await new Promise((r) => setTimeout(r, PACE_MS));
  first = false;
  const txt = await robots(origin);
  const allowed = txt === null ? [] : paths.filter((p) => robotsAllows(txt, p));
  for (const p of paths.filter((x) => !allowed.includes(x))) console.error(`skip ${origin}${p}: ${txt === null ? "robots.txt unreachable" : "disallowed by robots.txt"}`);
  if (!allowed.length) { failed++; continue; }

  const dir = path.join(RUNS, host, date);
  // A re-run the same day replaces the measurements, so pages from an earlier run never mix into this report.
  for (const sub of [...WIDTHS.map(String), "shots"]) fs.rmSync(path.join(dir, sub), { recursive: true, force: true });
  const r = spawnSync(process.execPath, [path.join(ROOT, "skill/scripts/audit-pages.mjs"), "--base", origin, "--paths-json", JSON.stringify(allowed),
    "--widths", WIDTHS.join(","), "--out", dir, "--pace", String(PACE_MS)], { stdio: "inherit", cwd: ROOT });
  if (r.status !== 0) { console.error(`collector failed for ${host}`); failed++; continue; }

  const { ok, pages, measured, kept } = writeRun(dir, { site: host, origin, date, widths: WIDTHS });
  for (const p of pages.filter((x) => !ok.includes(x))) console.error(`not audited ${p.url}: status ${WIDTHS.map((w) => p.data[w]?.meta.status).join("/")}`);
  console.log(`${path.relative(ROOT, dir)}: ${measured} measured findings${kept ? `, ${kept} judgement kept` : ""}`);
  if (!ok.length) failed++;
}
process.exit(failed ? 1 : 0);
