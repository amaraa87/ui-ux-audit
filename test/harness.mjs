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
const site = await startServer();
const base = `http://127.0.0.1:${site.port}`;
// Async, not spawnSync: the test server runs in this process and must keep answering.
const audit = (...urls) => new Promise((resolve) => {
  const c = spawn(process.execPath, [path.join(ROOT, "harness/audit.mjs"), ...urls], { env });
  let stderr = "";
  c.stderr.on("data", (d) => (stderr += d));
  c.stdout.resume();
  const t = setTimeout(() => c.kill(), 240000);
  c.on("exit", (status) => { clearTimeout(t); resolve({ status, stderr }); });
});

// 11 + 12: robots.txt disallows /café-private (written unencoded there); a path with a comma goes through whole.
let r = await audit(`${base}/simple.html`, `${base}/x,y`, `${base}/café-private`);
assert.match(r.stderr, /skip .*caf.*private: disallowed by robots.txt/, r.stderr);
const host = `127.0.0.1:${site.port}`;
const runDir = fs.readdirSync(path.join(env.UXA_RUNS, host)).map((d) => path.join(env.UXA_RUNS, host, d))[0];
let run = JSON.parse(fs.readFileSync(path.join(runDir, "findings.json"), "utf8"));
assert.deepEqual(run.pages.map((p) => new URL(p.url).pathname).sort(), ["/simple.html", "/x,y"]);

// 14: a second run the same day reports only its own pages.
r = await audit(`${base}/names.html`);
assert.equal(r.status, 0, r.stderr);
run = JSON.parse(fs.readFileSync(path.join(runDir, "findings.json"), "utf8"));
assert.deepEqual(run.pages.map((p) => new URL(p.url).pathname), ["/names.html"]);
assert.ok(run.findings.length > 0, "names page should give findings");
site.close();

// Review server on a free port.
const server = spawn(process.execPath, [path.join(ROOT, "harness/review.mjs"), "--no-open"], { env: { ...env, PORT: "0" } });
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
const browser = await chromium.launch().catch(() => chromium.launch({ channel: "chrome" }));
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
await browser.close();

server.kill();
fs.rmSync(tmp, { recursive: true, force: true });
console.log("harness ok");
