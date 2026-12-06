// npm run review: a local review page at http://127.0.0.1:4178. Marks go straight into feedback.jsonl.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { ROOT, RUNS, FEEDBACK, readJsonl, latestVerdicts, listRuns } from "./lib.mjs";

const PORT = Number(process.env.PORT || 4178);
const TYPES = { ".html": "text/html", ".png": "image/png", ".md": "text/plain; charset=utf-8", ".json": "application/json" };

const runsData = () => {
  const verdicts = latestVerdicts(readJsonl(FEEDBACK));
  return listRuns().map((run) => ({
    run, ...JSON.parse(fs.readFileSync(path.join(RUNS, run, "findings.json"), "utf8")),
    verdicts: Object.fromEntries(verdicts.filter((v) => v.run === run && v.verdict !== "missed").map((v) => [v.id, v])),
    missed: verdicts.filter((v) => v.run === run && v.verdict === "missed"),
  }));
};

http.createServer((req, res) => {
  const send = (code, body, type = "application/json") => { res.writeHead(code, { "content-type": type }); res.end(body); };
  const url = new URL(req.url, "http://x");
  if (req.method === "GET" && url.pathname === "/") return send(200, fs.readFileSync(path.join(ROOT, "harness/review.html")), TYPES[".html"]);
  if (req.method === "GET" && url.pathname === "/api/runs") return send(200, JSON.stringify(runsData()));
  if (req.method === "GET" && url.pathname.startsWith("/runs/")) {
    const file = path.resolve(ROOT, "." + decodeURIComponent(url.pathname));
    if (!file.startsWith(RUNS + path.sep) || !fs.existsSync(file)) return send(404, "not found", "text/plain");
    return send(200, fs.readFileSync(file), TYPES[path.extname(file)] || "application/octet-stream");
  }
  if (req.method === "POST" && url.pathname === "/api/feedback") {
    let body = "";
    req.on("data", (c) => (body += c).length > 1e5 && req.destroy());
    req.on("end", () => {
      let f;
      try { f = JSON.parse(body); } catch { return send(400, '{"error":"bad json"}'); }
      if (!["correct", "wrong", "missed"].includes(f.verdict) || !listRuns().includes(f.run)) return send(400, '{"error":"bad verdict or run"}');
      if (f.verdict === "missed" && !String(f.note || "").trim()) return send(400, '{"error":"a missed finding needs a note"}');
      const at = new Date().toISOString();
      const line = { run: f.run, id: f.verdict === "missed" ? `missed-${Date.now()}` : String(f.id), rule: String(f.rule || ""), verdict: f.verdict, note: String(f.note || "").slice(0, 2000), at };
      fs.appendFileSync(FEEDBACK, JSON.stringify(line) + "\n");
      send(200, JSON.stringify(line));
    });
    return;
  }
  send(404, "not found", "text/plain");
}).listen(PORT, "127.0.0.1", () => {
  console.log(`Review page: http://127.0.0.1:${PORT}  (Ctrl-C to stop; marks go to feedback.jsonl)`);
  if (!process.argv.includes("--no-open")) execFile("open", [`http://127.0.0.1:${PORT}`], () => {});
});
