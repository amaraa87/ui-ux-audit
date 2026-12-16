// A throwaway local server for the tests: serves test/fixtures on 127.0.0.1, never an outside site.
//   /missing-page -> 404, /hang.png -> never answers, /robots.txt -> disallows /café-private,
//   /away?to=<port> -> redirects to simple.html on that port of 127.0.0.1 (another host), others -> simple.html
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { execSync } from "node:child_process";

const FIX = path.join(path.dirname(fileURLToPath(import.meta.url)), "fixtures");
const TYPES = { ".css": "text/css", ".png": "image/png", ".html": "text/html; charset=utf-8" };

const ports = new Set(); // of the servers started here: /away leads to no other

export async function startServer() {
  const server = http.createServer((req, res) => {
    const p = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (p === "/hang.png") return; // never answer: holds back the load event
    if (p === "/away") {
      const to = [...ports].find((port) => String(port) === new URL(req.url, "http://x").searchParams.get("to"));
      res.writeHead(to ? 302 : 404, to ? { location: `http://127.0.0.1:${to}/simple.html` } : {});
      return res.end();
    }
    if (p === "/missing-page") { res.writeHead(404, { "content-type": "text/html" }); return res.end("<h1>Not found</h1>"); }
    if (p === "/robots.txt") { res.writeHead(200, { "content-type": "text/plain" }); return res.end("User-agent: *\nDisallow: /café-private\n"); }
    const name = fs.existsSync(path.join(FIX, path.basename(p))) && path.basename(p) ? path.basename(p) : "simple.html";
    const ext = path.extname(name);
    res.writeHead(200, { "content-type": TYPES[ext] || "text/html; charset=utf-8" });
    const body = fs.readFileSync(path.join(FIX, name));
    res.end(ext === ".png" ? body : body.toString("utf8").replaceAll("{{PORT}}", server.address().port));
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  ports.add(server.address().port);
  return { port: server.address().port, close: () => { server.closeAllConnections(); server.close(); } };
}

// Playwright the way audit-pages.mjs finds it: the project, else a global @playwright/mcp install.
export function playwright() {
  for (const from of [import.meta.url, process.cwd() + "/", path.join(execSync("npm root -g").toString().trim(), "@playwright/mcp") + "/"]) {
    try { return createRequire(from)("playwright"); } catch {}
  }
  throw new Error("Playwright not found");
}
