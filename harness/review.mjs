// npm run review: a local review page at http://127.0.0.1:4178. Marks go straight into feedback.jsonl.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { ROOT, RUNS, FEEDBACK, readJsonl, latestVerdicts, listRuns } from "./lib.mjs";

const PORT = Number(process.env.PORT ?? 4178); // PORT=0 picks a free port (the tests use it)
const TYPES = { ".html": "text/html", ".png": "image/png", ".md": "text/plain; charset=utf-8", ".yml": "text/plain; charset=utf-8", ".json": "application/json" };

const runsData = () => {
  const verdicts = latestVerdicts(readJsonl(FEEDBACK));
  return listRuns().map((run) => ({
    run, ...JSON.parse(fs.readFileSync(path.join(RUNS, run, "findings.json"), "utf8")),
    verdicts: Object.fromEntries(verdicts.filter((v) => v.run === run && v.verdict !== "missed").map((v) => [v.id, v])),
    missed: verdicts.filter((v) => v.run === run && v.verdict === "missed"),
  }));
};

// Only this machine's browser, on this page, may write: the Host must be ours (no DNS rebinding), a cross-site
// Origin is refused, and a write must be JSON (a plain cross-site form cannot send that without a preflight).
const ours = (port) => [`127.0.0.1:${port}`, `localhost:${port}`];
const server = http.createServer((req, res) => {
  const send = (code, body, type = "application/json") => { if (!res.headersSent) res.writeHead(code, { "content-type": type }); res.end(body); };
  const failed = (e) => { console.error(e); send(500, '{"error":"failed: see the terminal that runs the review page"}'); };
  try {
    const port = server.address().port;
    if (!ours(port).includes(req.headers.host)) return send(403, '{"error":"wrong host"}');
    const url = new URL(req.url, "http://x");
    if (req.method === "GET" && url.pathname === "/") return send(200, fs.readFileSync(path.join(ROOT, "harness/review.html")), TYPES[".html"]);
    if (req.method === "GET" && url.pathname === "/api/runs") return send(200, JSON.stringify(runsData()));
    if (req.method === "GET" && url.pathname.startsWith("/runs/")) {
      const file = path.resolve(RUNS, "." + decodeURIComponent(url.pathname.slice("/runs".length)));
      if (!file.startsWith(RUNS + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) return send(404, "not found", "text/plain");
      return send(200, fs.readFileSync(file), TYPES[path.extname(file)] || "application/octet-stream");
    }
    if (req.method === "POST" && url.pathname === "/api/feedback") {
      if (req.headers.origin && !ours(port).some((h) => req.headers.origin === `http://${h}`)) return send(403, '{"error":"cross-site request"}');
      if (!/^application\/json\b/.test(req.headers["content-type"] || "")) return send(415, '{"error":"send application/json"}');
      let body = "";
      req.on("data", (c) => { body += c; if (body.length > 1e5) req.destroy(); });
      req.on("end", () => {
        try {
          let f;
          try { f = JSON.parse(body); } catch { return send(400, '{"error":"bad json"}'); }
          if (!f || typeof f !== "object" || Array.isArray(f)) return send(400, '{"error":"send one object"}');
          if (!["correct", "wrong", "missed"].includes(f.verdict) || !listRuns().includes(f.run)) return send(400, '{"error":"bad verdict or run"}');
          if (f.verdict === "missed" && !String(f.note ?? "").trim()) return send(400, '{"error":"a missed finding needs a note"}');
          if (f.verdict !== "missed" && !String(f.id ?? "").trim()) return send(400, '{"error":"a mark needs a finding id"}');
          const line = { run: f.run, id: f.verdict === "missed" ? `missed-${Date.now()}` : String(f.id), rule: String(f.rule ?? ""), verdict: f.verdict, note: String(f.note ?? "").slice(0, 2000), at: new Date().toISOString() };
          fs.appendFileSync(FEEDBACK, JSON.stringify(line) + "\n");
          send(200, JSON.stringify(line));
        } catch (e) {
          failed(e);
        }
      });
      return;
    }
    send(404, "not found", "text/plain");
  } catch (e) {
    failed(e);
  }
});
server.listen(PORT, "127.0.0.1", () => {
  const port = server.address().port;
  console.log(`Review page: http://127.0.0.1:${port}  (Ctrl-C to stop; marks go to ${FEEDBACK})`);
  if (!process.argv.includes("--no-open")) execFile("open", [`http://127.0.0.1:${port}`], () => {});
});
