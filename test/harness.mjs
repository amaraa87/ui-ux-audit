// End-to-end checks for the harness on the local test server: audit.mjs (robots, comma paths, same-day re-runs)
// and the review server and page (bad input, cross-site writes, unsaved notes, error display).
// Uses throwaway runs and feedback files (UXA_RUNS, UXA_FEEDBACK), never the real ones.
import assert from "node:assert/strict";
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { startServer, playwright } from "./server.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "uxa-harness-"));
const env = { ...process.env, UXA_RUNS: path.join(tmp, "runs"), UXA_FEEDBACK: path.join(tmp, "feedback.jsonl"), UXA_PACE_MS: "0" };
let site, server, browser;
try {
  site = await startServer();
  const base = `http://127.0.0.1:${site.port}`;
  // Async, not spawnSync: the test server runs in this process and must keep answering.
  const auditIn = (env, ...urls) => new Promise((resolve) => {
    const c = spawn(process.execPath, [path.join(ROOT, "harness/audit.mjs"), ...urls], { env });
    let stderr = "", stdout = "";
    c.stderr.on("data", (d) => (stderr += d));
    c.stdout.on("data", (d) => (stdout += d));
    const t = setTimeout(() => c.kill(), 240000);
    c.on("exit", (status) => { clearTimeout(t); resolve({ status, stderr, stdout }); });
  });
  const audit = (...urls) => auditIn(env, ...urls);

  // 11 + 12: robots.txt disallows /café-private (written unencoded there); a path with a comma goes through whole.
  let r = await audit(`${base}/simple.html`, `${base}/x,y`, `${base}/café-private`);
  assert.match(r.stderr, /skip .*caf.*private: disallowed by robots.txt/, r.stderr);
  const host = `127.0.0.1:${site.port}`;
  const runDirs = () => fs.readdirSync(path.join(env.UXA_RUNS, host)).sort().map((d) => path.join(env.UXA_RUNS, host, d));
  const firstDir = runDirs()[0];
  assert.match(path.basename(firstDir), /^\d{4}-\d{2}-\d{2}-\d{4}$/);
  let run = JSON.parse(fs.readFileSync(path.join(firstDir, "findings.json"), "utf8"));
  assert.deepEqual(run.pages.map((p) => new URL(p.url).pathname).sort(), ["/simple.html", "/x,y"]);

  // 14 + 30: a second run gets its own folder and reports only its own pages; the first run is left as it was.
  r = await audit(`${base}/names.html`);
  assert.equal(r.status, 0, r.stderr);
  assert.equal(runDirs().length, 2);
  assert.equal(JSON.parse(fs.readFileSync(path.join(firstDir, "findings.json"), "utf8")).pages.length, 2, "first run untouched");
  const runDir = runDirs().find((d) => d !== firstDir);
  run = JSON.parse(fs.readFileSync(path.join(runDir, "findings.json"), "utf8"));
  assert.deepEqual(run.pages.map((p) => new URL(p.url).pathname), ["/names.html"]);
  assert.ok(run.findings.length > 0, "names page should give findings");
  // An option without a value of its own, or a --discover that is not a whole number up to 20, stops the run
  // before anything is fetched. These runs write to a folder of their own, away from the runs counted above.
  const aside = { ...env, UXA_RUNS: path.join(tmp, "runs-options") };
  for (const bad of [["--discover", "-1"], ["--discover", "21"], ["--discover", "x"], ["--press"], ["--press", "--discover", "2"], ["--widths"]]) {
    r = await auditIn(aside, `${base}/simple.html`, ...bad);
    assert.deepEqual([r.status, /^usage: /.test(r.stderr)], [2, true], `${bad.join(" ")}: ${r.stderr}`);
  }
  // --discover says why it added nothing: a first page that answers 404 is not a page without links.
  r = await auditIn(aside, `${base}/missing-page`, "--discover", "2");
  assert.match(r.stdout, /no pages added from \/missing-page: it answered 404/, r.stdout);
  // A first page that redirects to another host adds nothing: its links belong to that host.
  const other = await startServer();
  r = await auditIn(aside, `${base}/away?to=${other.port}`, "--discover", "2");
  other.close();
  assert.match(r.stdout, /no pages added from \/away\?to=\d+: it redirected to another site/, r.stdout);
  site.close();
  site = null;

  // Review server on a free port.
  server = spawn(process.execPath, [path.join(ROOT, "harness/review.mjs"), "--no-open"], { env: { ...env, PORT: "0" } });
  const port = await new Promise((resolve, reject) => {
    server.stdout.on("data", (d) => { const m = String(d).match(/127\.0\.0\.1:(\d+)/); if (m) resolve(+m[1]); });
    server.on("exit", () => reject(new Error("review server exited")));
  });
  const req = (method, p, body, headers = {}) => new Promise((resolve, reject) => {
    const q = http.request({ host: "127.0.0.1", port, method, path: p, headers: { host: `127.0.0.1:${port}`, ...headers } }, (res) => {
      let b = ""; res.on("data", (c) => (b += c)); res.on("end", () => resolve({ status: res.statusCode, body: b }));
    });
    q.on("error", reject);
    if (body !== undefined) q.write(body);
    q.end();
  });
  const json = { "content-type": "application/json" };
  const runId = path.relative(env.UXA_RUNS, runDir);
  const id = run.findings[0].id;

  // 18: bad input gets a 4xx and the server stays up.
  assert.equal((await req("POST", "/api/feedback", "{not json", json)).status, 400);
  assert.equal((await req("POST", "/api/feedback", "null", json)).status, 400);
  assert.equal((await req("POST", "/api/feedback", "[1]", json)).status, 400);
  assert.equal((await req("POST", "/api/feedback", JSON.stringify({ run: runId, verdict: "wrong" }), json)).status, 400, "mark without id");
  // 19: wrong host, cross-site origin, or a non-JSON body cannot write.
  assert.equal((await req("GET", "/api/runs", undefined, { host: "evil.example" })).status, 403);
  const good = JSON.stringify({ run: runId, id, rule: "x", verdict: "correct" });
  assert.equal((await req("POST", "/api/feedback", good, { ...json, origin: "https://evil.example" })).status, 403);
  assert.equal((await req("POST", "/api/feedback", good, { "content-type": "text/plain" })).status, 415);
  assert.equal(fs.existsSync(env.UXA_FEEDBACK), false, "nothing written so far");
  assert.equal((await req("POST", "/api/feedback", good, { ...json, origin: `http://127.0.0.1:${port}` })).status, 200);
  assert.equal(fs.readFileSync(env.UXA_FEEDBACK, "utf8").trim().split("\n").length, 1);

  // 16 + 17: in the page, marking one finding keeps unsaved notes on the others; a refused save shows an error
  // and keeps what was typed.
  const { chromium } = playwright();
  browser = await chromium.launch().catch(() => chromium.launch({ channel: "chrome" }));
  const page = await browser.newPage();
  await page.goto(`http://127.0.0.1:${port}/`);
  await page.selectOption("#run", runId);
  const cards = page.locator("article.card");
  assert.ok((await cards.count()) >= 2, "need two findings on the names page");
  await cards.nth(1).locator("input").fill("unsaved note");
  await cards.nth(0).locator('button[data-v="wrong"]').click();
  await page.waitForFunction(() => document.querySelector("article.card")?.classList.contains("wrong"));
  assert.equal(await cards.nth(1).locator("input").inputValue(), "unsaved note");
  await page.fill("#missed-rule", "home.first-screen-says-what-you-offer");
  await page.click("#missed-add"); // empty note: the server refuses it
  await page.waitForFunction(() => /Not saved/.test(document.querySelector("#status").textContent));
  assert.equal(await page.inputValue("#missed-rule"), "home.first-screen-says-what-you-offer");
  // A damaged results file: the page says the runs did not load, and an added note is refused, not lost in an error.
  fs.appendFileSync(env.UXA_FEEDBACK, "{half a line\n");
  await page.reload();
  await page.waitForFunction(() => /Runs not loaded: failed: see the terminal/.test(document.querySelector("#status").textContent));
  await page.click("#missed-add");
  await page.waitForFunction(() => /Not saved: no run selected/.test(document.querySelector("#status").textContent));
  console.log("harness ok");
} finally {
  site?.close();
  server?.kill();
  await browser?.close().catch(() => {});
  fs.rmSync(tmp, { recursive: true, force: true });
}
