// npm run score: precision per rule from feedback.jsonl, the rules that fire wrongly most, and "missed" notes.
import fs from "node:fs";
import path from "node:path";
import { FEEDBACK, RUNS, readJsonl, latestVerdicts, keepCurrent, score, listRuns } from "./lib.mjs";

const idsByRun = new Map(listRuns().map((r) => [r, new Set(JSON.parse(fs.readFileSync(path.join(RUNS, r, "findings.json"), "utf8")).findings.map((f) => f.id))]));
const all = latestVerdicts(readJsonl(FEEDBACK));
const verdicts = keepCurrent(all, idsByRun);
if (!verdicts.length) {
  console.log(`No feedback yet. Run \`npm run review\` and mark some findings (runs: ${listRuns().length}).`);
  process.exit(0);
}
const s = score(verdicts);
if (all.length > verdicts.length) console.log(`(${all.length - verdicts.length} marks are on findings the runs no longer produce; left out.)\n`);
const pct = (p) => (Number.isNaN(p) ? "-" : `${Math.round(p * 100)}%`);
const table = (head, rows) => [`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`, ...rows.map((r) => `| ${r.join(" | ")} |`)].join("\n");

console.log("## Precision per rule (wrong first)\n");
console.log(table(["rule", "correct", "wrong", "precision"], s.rules.map((r) => [r.key, r.correct, r.wrong, pct(r.precision)])));
const worst = s.rules.filter((r) => r.wrong > 0).slice(0, 5);
console.log(`\n## Fires wrongly most\n\n${worst.length ? worst.map((r) => `- ${r.key}: wrong ${r.wrong} of ${r.correct + r.wrong}`).join("\n") : "- none yet"}`);
const notes = verdicts.filter((v) => v.verdict === "wrong" && v.note);
if (notes.length) console.log(`\n## Why they were wrong\n\n${notes.map((v) => `- ${v.rule} (${v.run} ${v.id}): ${v.note}`).join("\n")}`);
// Every run is listed, marked or not: precision means little while most of a run's findings are unreviewed.
console.log("\n## Precision per run\n");
console.log(table(["run", "correct", "wrong", "unreviewed", "precision"], [...idsByRun].map(([run, ids]) => {
  const r = s.runs.find((x) => x.key === run) ?? { correct: 0, wrong: 0, precision: NaN };
  return [run, r.correct, r.wrong, ids.size - r.correct - r.wrong, pct(r.precision)];
})));
console.log(`\n## Missed (findings the audit should have had)\n\n${s.missed.length ? s.missed.map((m) => `- ${m.run}${m.rule ? ` [${m.rule}]` : ""}: ${m.note}`).join("\n") : "- none yet"}`);
