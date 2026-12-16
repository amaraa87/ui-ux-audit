// Small pure helpers shared by the harness scripts, kept here so test.mjs can check them.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
// The env overrides exist for the tests, so they never touch the real runs or marks.
export const RUNS = path.resolve(process.env.UXA_RUNS || path.join(ROOT, "runs"));
export const FEEDBACK = path.resolve(process.env.UXA_FEEDBACK || path.join(ROOT, "feedback.jsonl"));
export const AGENT = "ui-ux-audit";

// Rules and paths compared in one form: non-ASCII percent-encoded as UTF-8, %xx in upper case.
const encodePath = (p) => p.replace(/[^\x00-\x7F]+/g, (c) => encodeURIComponent(c)).replace(/%[0-9a-f]{2}/gi, (m) => m.toUpperCase());

// More pages of the same site, from the links in one page's HTML: same host, one to three path segments, no
// query, allowed by robots.txt, and not a file, a feed, an API address or a sign-in, account, cart, checkout or
// search page (matched as whole words of the path, so /research and /accounting stay). The same path in another
// case or with a trailing slash counts once, and so does a page already `given`. One page per section (first path
// segment) comes first, so a small sample still covers different kinds of page.
const NOT_FOR_AUDIT = /(^|[\/_.-])(log-?in|log-?out|sign-?(in|up|out)|account|cart|basket|bag|checkout|search|register|subscribe|donate|password|wishlist|api|cdn-cgi|feed)([\/_.-]|$)/i;
export function pickLinks(html, pageUrl, robotsTxt, limit, given = []) {
  const base = new URL(pageUrl), found = [], same = (p) => p.toLowerCase().replace(/\/+$/, "");
  // A given path is read as a path, never as an address: "//" alone is not a URL, and "//foo/bar" names no host.
  const seen = new Set([base.pathname, ...given.map((p) => p.replace(/[?#].*/, ""))].map(same));
  // Comments and scripts are matched whole, so a link inside one is passed over.
  for (const [, , href] of html.matchAll(/<!--[\s\S]*?--!?>|<script\b[\s\S]*?<\/script\b[^>]*>|<a\b[^>]*?\shref\s*=\s*(["'])(.*?)\1/gi)) {
    if (!href) continue;
    let u;
    try { u = new URL(href.replace(/&amp;/g, "&"), base); } catch { continue; }
    const parts = u.pathname.split("/").filter(Boolean), file = /\.[a-z][a-z0-9]{1,4}$/i.test(parts.at(-1) || "") && !/\.(html?|php|aspx?)$/i.test(parts.at(-1));
    if (u.host !== base.host || u.search || parts.length < 1 || parts.length > 3 || file || seen.has(same(u.pathname))) continue;
    if (NOT_FOR_AUDIT.test(u.pathname) || !robotsAllows(robotsTxt, u.pathname)) continue;
    seen.add(same(u.pathname));
    found.push(u.pathname);
  }
  const section = (p) => p.split("/").filter(Boolean)[0];
  const firsts = found.filter((p, i) => found.findIndex((q) => section(q) === section(p)) === i);
  return [...firsts, ...found.filter((p) => !firsts.includes(p))].slice(0, Math.max(0, limit));
}

// robots.txt: use the group naming our agent, else the "*" group; the longest matching rule wins, Allow on a tie.
export function robotsAllows(txt, urlPath, agent = AGENT) {
  urlPath = encodePath(urlPath);
  const groups = [];
  let cur = null, lastWasAgent = false;
  for (const raw of txt.split(/\r?\n/)) {
    const line = raw.replace(/#.*/, "").trim();
    const m = line.match(/^([a-z-]+)\s*:\s*(.*)$/i);
    if (!m) continue;
    const [key, val] = [m[1].toLowerCase(), m[2].trim()];
    if (key === "user-agent") {
      if (!lastWasAgent) groups.push((cur = { agents: [], rules: [] }));
      cur.agents.push(val.toLowerCase());
      lastWasAgent = true;
    } else {
      lastWasAgent = false;
      if (cur && (key === "allow" || key === "disallow") && val) cur.rules.push({ allow: key === "allow", val: encodePath(val) });
    }
  }
  const mine = groups.filter((g) => g.agents.some((a) => a !== "*" && agent.toLowerCase().includes(a)));
  const rules = (mine.length ? mine : groups.filter((g) => g.agents.includes("*"))).flatMap((g) => g.rules);
  let best = null;
  for (const r of rules) {
    const re = new RegExp("^" + r.val.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\\\$$/, "$"));
    if (!re.test(urlPath)) continue;
    if (!best || r.val.length > best.val.length || (r.val.length === best.val.length && r.allow)) best = r;
  }
  return !best || best.allow;
}

// feedback.jsonl lines -> the latest verdict per finding (a later line re-marks an earlier one). Missed entries are all kept.
export function latestVerdicts(lines) {
  const byKey = new Map();
  for (const l of lines) byKey.set(l.verdict === "missed" ? `${l.run}#missed#${l.at}` : `${l.run}#${l.id}`, l);
  return [...byKey.values()];
}

// Keep only marks on findings the runs still produce (missed notes always stay): after a check is fixed and the
// runs re-drafted, its old wrong marks drop out, so the improvement shows in the score.
export const keepCurrent = (verdicts, idsByRun) =>
  verdicts.filter((v) => v.verdict === "missed" || idsByRun.get(v.run)?.has(v.id));

// Precision per rule = correct / (correct + wrong). Missed notes are listed apart: they are rules the audit lacks.
export function score(verdicts) {
  const rules = new Map(), runs = new Map();
  const tally = (map, key) => map.get(key) || map.set(key, { correct: 0, wrong: 0 }).get(key);
  for (const v of verdicts) {
    if (v.verdict === "missed") continue;
    tally(rules, v.rule || "(no rule)")[v.verdict]++;
    tally(runs, v.run)[v.verdict]++;
  }
  const withP = (map) => [...map].map(([key, t]) => ({ key, ...t, precision: t.correct / (t.correct + t.wrong) }));
  return {
    rules: withP(rules).sort((a, b) => b.wrong - a.wrong || a.precision - b.precision || a.key.localeCompare(b.key)),
    runs: withP(runs).sort((a, b) => a.key.localeCompare(b.key)),
    missed: verdicts.filter((v) => v.verdict === "missed"),
  };
}

export const readJsonl = (file) =>
  fs.existsSync(file) ? fs.readFileSync(file, "utf8").split("\n").filter((l) => l.trim()).map((l) => JSON.parse(l)) : [];

// Every run folder (runs/<host>/<run>) that has a findings.json.
export const listRuns = () =>
  fs.existsSync(RUNS)
    ? fs.readdirSync(RUNS).flatMap((h) => fs.statSync(path.join(RUNS, h)).isDirectory() ? fs.readdirSync(path.join(RUNS, h)).map((d) => `${h}/${d}`) : [])
        .filter((r) => fs.existsSync(path.join(RUNS, r, "findings.json"))).sort()
    : [];
